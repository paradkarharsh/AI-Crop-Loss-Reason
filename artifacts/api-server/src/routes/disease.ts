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

const DISEASE_DETECTION_PROMPT = `You are an expert plant pathologist AI. Analyze the provided plant leaf image and detect any diseases.

Return a JSON object with exactly these fields:
{
  "diseaseName": "Name of the disease (or 'Healthy' if no disease)",
  "cropType": "Type of crop (e.g., Tomato, Potato, Apple, Corn, Grape, etc.)",
  "isHealthy": true/false,
  "confidence": 0.0-1.0 (your confidence level),
  "description": "2-3 sentence description of the disease or health status",
  "symptoms": ["symptom 1", "symptom 2", "symptom 3"],
  "remedies": [
    {"title": "Remedy title", "description": "Detailed remedy description"},
    {"title": "Prevention tip", "description": "How to prevent this disease"}
  ]
}

The supported plant diseases include:
- Apple: Scab, Black Rot, Cedar Rust
- Blueberry, Cherry, Raspberry, Soybean, Strawberry (healthy or diseased)
- Corn/Maize: Cercospora/Gray Leaf Spot, Common Rust, Northern Leaf Blight
- Grape: Black Rot, Esca/Black Measles, Leaf Blight
- Orange: Haunglongbing/Citrus Greening
- Peach: Bacterial Spot
- Pepper Bell: Bacterial Spot
- Potato: Early Blight, Late Blight
- Squash: Powdery Mildew
- Tomato: Bacterial Spot, Early Blight, Late Blight, Leaf Mold, Septoria Leaf Spot, Spider Mites, Target Spot, Yellow Leaf Curl Virus, Mosaic Virus

If the image is not a plant leaf or the crop type cannot be determined, set cropType to "Unknown" and provide your best analysis.

Respond with ONLY the JSON object, no markdown or additional text.`;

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
    model: "gpt-5-mini",
    max_completion_tokens: 8192,
    messages: [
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
    detectedAt: saved.detectedAt.toISOString(),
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
      detectedAt: d.detectedAt.toISOString(),
    }))
  );

  res.json(result);
});

export default router;
