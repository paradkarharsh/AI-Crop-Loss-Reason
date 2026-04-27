import { Router, type IRouter } from "express";
import multer from "multer";
import { openai } from "@workspace/integrations-openai-ai-server";
import { db, detectionsTable } from "@workspace/db";
import { desc, eq } from "drizzle-orm";
import { DetectDiseaseResponse, GetDiseaseHistoryResponse } from "@workspace/api-zod";

const router: IRouter = Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("Only image files are allowed"));
    }
  },
});

const DISEASE_DETECTION_PROMPT = `You are an expert plant pathologist with decades of field experience diagnosing crop diseases from leaf imagery. Carefully analyze the provided image step by step before reaching a conclusion.

ANALYSIS PROCEDURE (do this internally, then output only the final JSON):
1. First, determine whether the image actually shows a plant leaf or plant tissue. If it does NOT (e.g. a person, animal, object, landscape, blurry photo, or non-plant subject), you MUST set:
     - cropType: "Unknown"
     - diseaseName: "Not a plant leaf"
     - isHealthy: false
     - confidence: a low value (<= 0.3)
   and explain in the description that the image is not a plant leaf so a diagnosis cannot be made.
2. If it IS a plant leaf, identify the crop species from leaf shape, venation, margin, and color. If you cannot tell, use "Unknown".
3. Look closely at the leaf for visual signs of disease: spots (color, shape, size, halo), lesions, blights, rusts/pustules, powdery/downy coatings, mosaic/mottling, curling, yellowing/chlorosis, necrosis, wilting, holes, insect damage. Note their distribution (margin, interveinal, scattered).
4. Match the observed signs to the most likely disease from the supported list below. Only choose a specific disease if the visual evidence clearly supports it. If signs are ambiguous, prefer "Unknown disease" over guessing.
5. Calibrate confidence honestly:
   - 0.85-0.98: classic textbook symptoms clearly visible and image is sharp.
   - 0.6-0.84: probable diagnosis but some ambiguity.
   - 0.3-0.59: weak evidence, several possibilities.
   - < 0.3: cannot reliably diagnose, image quality poor, or not a leaf.
   Never output 1.0.
6. If the leaf looks fully healthy (uniform color, no lesions, no deformation), set diseaseName to "Healthy", isHealthy to true, and explain what indicators support that.

SUPPORTED PLANTS / DISEASES (PlantVillage classes):
- Apple: Scab, Black Rot, Cedar Apple Rust, Healthy
- Blueberry: Healthy
- Cherry: Powdery Mildew, Healthy
- Corn (Maize): Cercospora / Gray Leaf Spot, Common Rust, Northern Leaf Blight, Healthy
- Grape: Black Rot, Esca (Black Measles), Leaf Blight (Isariopsis), Healthy
- Orange: Haunglongbing (Citrus Greening)
- Peach: Bacterial Spot, Healthy
- Pepper Bell: Bacterial Spot, Healthy
- Potato: Early Blight, Late Blight, Healthy
- Raspberry: Healthy
- Soybean: Healthy
- Squash: Powdery Mildew
- Strawberry: Leaf Scorch, Healthy
- Tomato: Bacterial Spot, Early Blight, Late Blight, Leaf Mold, Septoria Leaf Spot, Spider Mites (Two-Spotted), Target Spot, Yellow Leaf Curl Virus, Mosaic Virus, Healthy

OUTPUT FORMAT — return ONLY a single JSON object, no markdown fences, no extra prose:
{
  "diseaseName": "string — exact disease name from the list above, or 'Healthy', or 'Unknown disease', or 'Not a plant leaf'",
  "cropType": "string — e.g. 'Tomato', 'Apple', 'Corn', or 'Unknown'",
  "isHealthy": boolean,
  "confidence": number between 0 and 1,
  "description": "2-3 sentences describing the visual evidence you actually see in THIS image and how it supports your diagnosis. Reference specific features (spot color, pattern, location). Do not invent details that are not visible.",
  "symptoms": ["3-5 specific visual symptoms you can see in this image"],
  "remedies": [
    {"title": "Treatment", "description": "Concrete treatment step a farmer can take"},
    {"title": "Cultural control", "description": "Field/management practice to reduce spread"},
    {"title": "Prevention", "description": "How to prevent recurrence next season"}
  ]
}

If the image is not a plant leaf or you cannot diagnose, still return the JSON with the fields populated as instructed above (low confidence, empty-ish symptoms array is OK, and remedies should advise re-uploading a clear, close-up leaf photo in good lighting).`;

router.post("/disease/detect", upload.single("image"), async (req, res): Promise<void> => {
  if (!req.file) {
    res.status(400).json({ error: "Bad Request", message: "No image file provided" });
    return;
  }

  const imageBase64 = req.file.buffer.toString("base64");
  const mimeType = req.file.mimetype;

  let analysisResult: {
    diseaseName: string;
    cropType: string;
    isHealthy: boolean;
    confidence: number;
    description: string;
    symptoms: string[];
    remedies: Array<{ title: string; description: string }>;
  };

  const response = await openai.chat.completions.create({
    model: "gpt-5",
    max_completion_tokens: 4096,
    response_format: { type: "json_object" },
    messages: [
      {
        role: "system",
        content:
          "You are an expert plant pathologist. You only diagnose what you can clearly see. You always respond with a single valid JSON object matching the requested schema and never include markdown fences or commentary.",
      },
      {
        role: "user",
        content: [
          {
            type: "text",
            text: DISEASE_DETECTION_PROMPT,
          },
          {
            type: "image_url",
            image_url: {
              url: `data:${mimeType};base64,${imageBase64}`,
              detail: "high",
            },
          },
        ],
      },
    ],
  });

  const content = response.choices[0]?.message?.content;
  if (!content) {
    res.status(500).json({ error: "Internal Server Error", message: "No response from AI model" });
    return;
  }

  try {
    const cleanContent = content.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
    analysisResult = JSON.parse(cleanContent);
  } catch {
    res.status(500).json({ error: "Internal Server Error", message: "Failed to parse AI response" });
    return;
  }

  const [saved] = await db
    .insert(detectionsTable)
    .values({
      diseaseName: analysisResult.diseaseName,
      cropType: analysisResult.cropType,
      isHealthy: analysisResult.isHealthy,
      confidence: analysisResult.confidence,
      description: analysisResult.description,
      symptoms: analysisResult.symptoms,
      remedyTitles: analysisResult.remedies.map((r) => r.title),
      remedyDescriptions: analysisResult.remedies.map((r) => r.description),
      imageData: `data:${mimeType};base64,${imageBase64}`,
    })
    .returning();

  const result = DetectDiseaseResponse.parse({
    id: String(saved.id),
    diseaseName: saved.diseaseName,
    cropType: saved.cropType,
    isHealthy: saved.isHealthy,
    confidence: saved.confidence,
    description: saved.description,
    symptoms: saved.symptoms,
    remedies: saved.remedyTitles.map((title, i) => ({
      title,
      description: saved.remedyDescriptions[i] ?? "",
    })),
    imageUrl: `/api/disease/image/${saved.id}`,
    detectedAt: saved.detectedAt,
  });

  res.json(result);
});

router.get("/disease/image/:id", async (req, res): Promise<void> => {
  const rawId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const id = parseInt(rawId, 10);

  const [detection] = await db
    .select({ imageData: detectionsTable.imageData })
    .from(detectionsTable)
    .where(eq(detectionsTable.id, id));

  if (!detection?.imageData) {
    res.status(404).json({ error: "Not Found", message: "Image not found" });
    return;
  }

  const base64Data = detection.imageData.split(",")[1];
  const mimeType = detection.imageData.split(";")[0].replace("data:", "");
  const buffer = Buffer.from(base64Data ?? "", "base64");

  res.setHeader("Content-Type", mimeType);
  res.setHeader("Cache-Control", "public, max-age=86400");
  res.send(buffer);
});

router.get("/disease/history", async (_req, res): Promise<void> => {
  const detections = await db
    .select()
    .from(detectionsTable)
    .orderBy(desc(detectionsTable.detectedAt))
    .limit(50);

  const result = GetDiseaseHistoryResponse.parse(
    detections.map((d) => ({
      id: String(d.id),
      diseaseName: d.diseaseName,
      cropType: d.cropType,
      isHealthy: d.isHealthy,
      confidence: d.confidence,
      imageUrl: `/api/disease/image/${d.id}`,
      detectedAt: d.detectedAt,
    }))
  );

  res.json(result);
});

export default router;
