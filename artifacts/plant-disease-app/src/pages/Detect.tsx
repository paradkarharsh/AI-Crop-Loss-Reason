import { useState, useCallback, useEffect, useRef } from "react";
import { useLocation } from "wouter";
import { useDropzone } from "react-dropzone";
import { motion, AnimatePresence } from "framer-motion";
import {
  UploadCloud,
  Image as ImageIcon,
  X,
  AlertCircle,
  Loader2,
  Camera,
  ImagePlus,
} from "lucide-react";
import { useDetectDiseaseUpload } from "@/hooks/use-disease";
import { useAppStore } from "@/lib/store";
import { useToast } from "@/hooks/use-toast";
import { CameraCapture } from "@/components/CameraCapture";
import { clsx } from "clsx";

export function Detect() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [cameraOpen, setCameraOpen] = useState(false);
  const mobileCaptureRef = useRef<HTMLInputElement | null>(null);

  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const { mutate: analyzeImage, isPending } = useDetectDiseaseUpload();
  const setCurrentDetection = useAppStore((s) => s.setCurrentDetection);

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const acceptFile = useCallback((selected: File) => {
    setFile(selected);
    setPreview((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return URL.createObjectURL(selected);
    });
  }, []);

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      const selected = acceptedFiles[0];
      if (selected) acceptFile(selected);
    },
    [acceptFile],
  );

  const { getRootProps, getInputProps, isDragActive, isDragReject, open: openFilePicker } =
    useDropzone({
      onDrop,
      accept: {
        "image/jpeg": [".jpeg", ".jpg"],
        "image/png": [".png"],
        "image/webp": [".webp"],
      },
      maxFiles: 1,
      disabled: isPending,
      noClick: true,
      noKeyboard: true,
    });

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    setFile(null);
    if (preview) {
      URL.revokeObjectURL(preview);
      setPreview(null);
    }
  };

  const handleAnalyze = () => {
    if (!file) return;
    analyzeImage(file, {
      onSuccess: (data) => {
        const resultWithLocalImage = {
          ...data,
          imageUrl: data.imageUrl || preview || undefined,
        };
        setCurrentDetection(resultWithLocalImage);
        toast({
          title: "Analysis Complete",
          description: "Successfully analyzed the plant image.",
        });
        setLocation("/result");
      },
      onError: (error) => {
        toast({
          variant: "destructive",
          title: "Detection Failed",
          description:
            error.message || "An error occurred while analyzing the image.",
        });
      },
    });
  };

  const handleOpenCamera = () => {
    const hasGetUserMedia =
      typeof navigator !== "undefined" &&
      navigator.mediaDevices &&
      typeof navigator.mediaDevices.getUserMedia === "function";

    if (hasGetUserMedia) {
      setCameraOpen(true);
    } else {
      mobileCaptureRef.current?.click();
    }
  };

  const handleMobileCapture = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) acceptFile(f);
    e.target.value = "";
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-12 flex flex-col items-center justify-center min-h-[calc(100vh-80px)]">
      <div className="text-center mb-10 w-full animate-fade-in-up">
        <h1 className="text-4xl font-display font-bold text-foreground">
          Disease Detection
        </h1>
        <p className="mt-3 text-lg text-muted-foreground">
          Take a photo with your camera or upload a clear leaf image.
        </p>
      </div>

      <div className="w-full bg-white rounded-3xl p-6 sm:p-10 shadow-xl shadow-black/5 border border-border/50 animate-fade-in-up stagger-1">
        {/* Action toggles */}
        {!file && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
            <button
              onClick={handleOpenCamera}
              disabled={isPending}
              className="flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-primary text-primary-foreground font-semibold shadow-lg shadow-primary/20 hover:-translate-y-0.5 transition-all disabled:opacity-60"
            >
              <Camera className="w-5 h-5" />
              Use Camera
            </button>
            <button
              onClick={openFilePicker}
              disabled={isPending}
              className="flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-white border-2 border-border text-foreground font-semibold hover:border-primary/40 hover:bg-secondary/40 transition-all disabled:opacity-60"
            >
              <ImagePlus className="w-5 h-5 text-primary" />
              Upload Image
            </button>
            <input
              ref={mobileCaptureRef}
              type="file"
              accept="image/*"
              capture="environment"
              hidden
              onChange={handleMobileCapture}
            />
          </div>
        )}

        {/* Dropzone Area */}
        <div
          {...getRootProps()}
          className={clsx(
            "relative w-full overflow-hidden rounded-2xl border-3 border-dashed transition-all duration-300 ease-out group flex flex-col items-center justify-center min-h-[400px]",
            isDragActive
              ? "border-primary bg-primary/5 scale-[1.01]"
              : "border-border hover:border-primary/50 hover:bg-secondary/30",
            isDragReject ? "border-destructive bg-destructive/5" : "",
            file
              ? "border-solid border-transparent bg-black/95 p-0"
              : "p-8 cursor-pointer",
          )}
          onClick={!file ? openFilePicker : undefined}
        >
          <input {...getInputProps()} />

          <AnimatePresence mode="wait">
            {!file ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="flex flex-col items-center text-center pointer-events-none"
              >
                <div className="w-20 h-20 rounded-full bg-secondary text-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <UploadCloud className="w-10 h-10" />
                </div>
                <h3 className="text-xl font-bold text-foreground">
                  Drag & drop your image here
                </h3>
                <p className="mt-2 text-muted-foreground">
                  or use the buttons above to capture or browse
                </p>
                <div className="mt-6 flex gap-4 text-xs text-muted-foreground/70 font-medium uppercase tracking-wider">
                  <span>JPEG</span>
                  <span>PNG</span>
                  <span>WEBP</span>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="preview"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="relative w-full h-full min-h-[400px] flex items-center justify-center"
              >
                <img
                  src={preview!}
                  alt="Plant preview"
                  className={clsx(
                    "max-w-full max-h-[600px] object-contain rounded-2xl transition-opacity duration-500",
                    isPending ? "opacity-40" : "opacity-100",
                  )}
                />

                {isPending && (
                  <>
                    <div className="absolute inset-0 border-4 border-primary rounded-2xl z-10" />
                    <div className="absolute left-0 right-0 h-1 bg-primary shadow-[0_0_15px_rgba(var(--primary),0.8)] z-20 animate-[scan_2s_ease-in-out_infinite]" />
                    <div className="absolute inset-0 bg-primary/10 z-0 animate-pulse" />

                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-black/70 text-white px-6 py-3 rounded-full backdrop-blur-md flex items-center gap-3 z-30 font-medium shadow-2xl">
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Analyzing by AI...
                    </div>
                  </>
                )}

                {!isPending && (
                  <button
                    onClick={handleClear}
                    className="absolute top-4 right-4 p-2 bg-black/50 hover:bg-destructive text-white rounded-full backdrop-blur-md transition-colors z-30"
                  >
                    <X className="w-5 h-5" />
                  </button>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Action Button */}
        <div className="mt-8 flex justify-center">
          <button
            onClick={handleAnalyze}
            disabled={!file || isPending}
            className={clsx(
              "w-full sm:w-auto px-10 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-3 transition-all duration-300",
              !file
                ? "bg-muted text-muted-foreground cursor-not-allowed"
                : isPending
                  ? "bg-primary/70 text-white cursor-wait"
                  : "bg-primary text-primary-foreground hover:-translate-y-1 shadow-xl shadow-primary/25 hover:shadow-2xl hover:shadow-primary/30",
            )}
          >
            {isPending ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Processing...
              </>
            ) : (
              <>
                <ImageIcon className="w-5 h-5" />
                Analyze Plant
              </>
            )}
          </button>
        </div>

        <div className="mt-6 flex items-start gap-3 p-4 bg-secondary/30 rounded-xl text-sm text-foreground/80 border border-border/50">
          <AlertCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
          <p>
            Make sure the leaf is clearly visible, well-lit, and in focus. The AI
            model is trained to recognize 38 distinct diseases with high
            accuracy.
          </p>
        </div>
      </div>

      <CameraCapture
        open={cameraOpen}
        onClose={() => setCameraOpen(false)}
        onCapture={acceptFile}
      />
    </div>
  );
}
