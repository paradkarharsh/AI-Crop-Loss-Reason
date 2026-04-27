import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, X, RotateCcw, Check, AlertCircle, SwitchCamera } from "lucide-react";

interface CameraCaptureProps {
  open: boolean;
  onClose: () => void;
  onCapture: (file: File) => void;
}

export function CameraCapture({ open, onClose, onCapture }: CameraCaptureProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [snapshot, setSnapshot] = useState<string | null>(null);
  const [facingMode, setFacingMode] = useState<"environment" | "user">("environment");
  const [starting, setStarting] = useState(false);

  useEffect(() => {
    if (!open) {
      stopStream();
      setSnapshot(null);
      setError(null);
      return;
    }
    void startStream(facingMode);
    return () => stopStream();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, facingMode]);

  const stopStream = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  };

  const startStream = async (mode: "environment" | "user") => {
    setError(null);
    setStarting(true);
    try {
      stopStream();
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: mode }, width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "Unable to access camera.";
      setError(msg);
    } finally {
      setStarting(false);
    }
  };

  const takeSnapshot = () => {
    if (!videoRef.current || !canvasRef.current) return;
    const video = videoRef.current;
    const canvas = canvasRef.current;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    setSnapshot(canvas.toDataURL("image/jpeg", 0.92));
  };

  const handleConfirm = () => {
    if (!canvasRef.current) return;
    canvasRef.current.toBlob(
      (blob) => {
        if (!blob) return;
        const file = new File(
          [blob],
          `camera-capture-${Date.now()}.jpg`,
          { type: "image/jpeg" },
        );
        onCapture(file);
        onClose();
      },
      "image/jpeg",
      0.92,
    );
  };

  const handleRetake = () => {
    setSnapshot(null);
  };

  const handleSwitch = () => {
    setSnapshot(null);
    setFacingMode((m) => (m === "environment" ? "user" : "environment"));
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="relative w-full max-w-3xl bg-black rounded-3xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-4 bg-black/60 backdrop-blur-md border-b border-white/10">
              <div className="flex items-center gap-2 text-white">
                <Camera className="w-5 h-5" />
                <span className="font-bold">Take a photo</span>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-full text-white hover:bg-white/10 transition-colors"
                aria-label="Close camera"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative aspect-[4/3] bg-black flex items-center justify-center">
              {error ? (
                <div className="text-center px-6">
                  <div className="inline-flex w-16 h-16 rounded-full bg-destructive/20 items-center justify-center mb-4">
                    <AlertCircle className="w-8 h-8 text-destructive" />
                  </div>
                  <h3 className="text-white text-lg font-bold mb-2">
                    Camera unavailable
                  </h3>
                  <p className="text-white/70 text-sm max-w-sm mx-auto mb-5">
                    {error} Please allow camera access in your browser, or upload a photo instead.
                  </p>
                  <button
                    onClick={onClose}
                    className="px-5 py-2.5 rounded-full bg-white text-black font-semibold hover:bg-white/90 transition-colors"
                  >
                    Close
                  </button>
                </div>
              ) : snapshot ? (
                <img
                  src={snapshot}
                  alt="Captured plant"
                  className="w-full h-full object-contain"
                />
              ) : (
                <>
                  <video
                    ref={videoRef}
                    playsInline
                    muted
                    className="w-full h-full object-cover"
                  />
                  {starting && (
                    <div className="absolute inset-0 flex items-center justify-center text-white/80 text-sm">
                      Starting camera...
                    </div>
                  )}
                  <div className="pointer-events-none absolute inset-6 border-2 border-white/40 rounded-2xl" />
                </>
              )}
              <canvas ref={canvasRef} className="hidden" />
            </div>

            {!error && (
              <div className="flex items-center justify-between px-6 py-5 bg-black/60 backdrop-blur-md border-t border-white/10">
                {snapshot ? (
                  <>
                    <button
                      onClick={handleRetake}
                      className="flex items-center gap-2 px-5 py-3 rounded-full bg-white/10 text-white font-medium hover:bg-white/20 transition-colors"
                    >
                      <RotateCcw className="w-4 h-4" />
                      Retake
                    </button>
                    <button
                      onClick={handleConfirm}
                      className="flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground font-bold shadow-lg hover:-translate-y-0.5 transition-all"
                    >
                      <Check className="w-4 h-4" />
                      Use this photo
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={handleSwitch}
                      className="flex items-center gap-2 px-4 py-3 rounded-full bg-white/10 text-white font-medium hover:bg-white/20 transition-colors"
                      aria-label="Switch camera"
                    >
                      <SwitchCamera className="w-4 h-4" />
                      <span className="hidden sm:inline">Switch</span>
                    </button>
                    <button
                      onClick={takeSnapshot}
                      disabled={starting}
                      className="w-16 h-16 rounded-full bg-white border-4 border-white/40 hover:scale-105 active:scale-95 transition-transform disabled:opacity-50"
                      aria-label="Capture photo"
                    />
                    <div className="w-[88px]" />
                  </>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
