import { useEffect } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { useAppStore } from "@/lib/store";
import { 
  ArrowLeft, 
  CheckCircle2, 
  AlertTriangle, 
  Droplets, 
  ThermometerSun, 
  Wind,
  ShieldAlert,
  Sprout
} from "lucide-react";
import { clsx } from "clsx";
import { Link } from "wouter";

export function Result() {
  const [, setLocation] = useLocation();
  const currentDetection = useAppStore(s => s.currentDetection);

  // Redirect if no result in store
  useEffect(() => {
    if (!currentDetection) {
      setLocation("/detect");
    }
  }, [currentDetection, setLocation]);

  if (!currentDetection) return null;

  const {
    diseaseName,
    cropType,
    isHealthy,
    confidence,
    description,
    symptoms,
    remedies,
    imageUrl
  } = currentDetection;

  const confidencePercent = Math.round(confidence * 100);
  const isHighConfidence = confidence >= 0.85;

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-8">
      
      {/* Back navigation */}
      <Link 
        href="/detect"
        className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8 font-medium"
      >
        <ArrowLeft className="w-4 h-4" />
        Analyze another plant
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Column: Image & Quick Stats */}
        <div className="lg:col-span-5 space-y-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-black/5 rounded-3xl overflow-hidden border border-border shadow-inner relative aspect-square sm:aspect-auto sm:h-[500px]"
          >
            {/* Using a stock image placeholder ONLY IF API doesn't return an image, though we set it locally in Detect page */}
            {imageUrl ? (
              <img 
                src={imageUrl} 
                alt="Analyzed plant" 
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-muted">
                <Sprout className="w-16 h-16 text-muted-foreground/30" />
              </div>
            )}
            
            {/* Status Overlay Badge */}
            <div className="absolute top-4 left-4">
              <div className={clsx(
                "px-4 py-2 rounded-full font-bold text-sm shadow-lg flex items-center gap-2 backdrop-blur-md",
                isHealthy 
                  ? "bg-primary/90 text-white" 
                  : "bg-destructive/90 text-white"
              )}>
                {isHealthy ? <CheckCircle2 className="w-4 h-4" /> : <AlertTriangle className="w-4 h-4" />}
                {isHealthy ? "Healthy" : "Disease Detected"}
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white p-6 rounded-3xl border border-border shadow-sm"
          >
            <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
              AI Confidence Score
            </h3>
            <div className="flex items-end justify-between mb-2">
              <span className={clsx(
                "text-3xl font-display font-extrabold",
                isHighConfidence ? "text-primary" : "text-accent"
              )}>
                {confidencePercent}%
              </span>
              <span className="text-sm text-muted-foreground pb-1">Accuracy</span>
            </div>
            {/* Progress Bar */}
            <div className="h-3 w-full bg-secondary rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${confidencePercent}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
                className={clsx(
                  "h-full rounded-full",
                  isHealthy ? "bg-primary" : (isHighConfidence ? "bg-destructive" : "bg-accent")
                )}
              />
            </div>
          </motion.div>
        </div>

        {/* Right Column: Details & Remedies */}
        <div className="lg:col-span-7 space-y-8">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary text-primary font-medium text-sm">
              <Sprout className="w-4 h-4" />
              Crop: {cropType}
            </div>
            
            <h1 className="text-4xl sm:text-5xl font-display font-extrabold text-foreground">
              {diseaseName}
            </h1>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              {description}
            </p>
          </motion.div>

          {/* Symptoms List */}
          {!isHealthy && symptoms && symptoms.length > 0 && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-accent" />
                Observed Symptoms
              </h3>
              <div className="flex flex-wrap gap-2">
                {symptoms.map((symptom, idx) => (
                  <span 
                    key={idx} 
                    className="px-4 py-2 bg-red-50 text-destructive border border-red-100 rounded-xl text-sm font-medium"
                  >
                    {symptom}
                  </span>
                ))}
              </div>
            </motion.div>
          )}

          {/* Remedies Section */}
          {!isHealthy && remedies && remedies.length > 0 && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="space-y-4 pt-4 border-t border-border"
            >
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <ShieldAlert className="w-6 h-6 text-primary" />
                Recommended Treatments
              </h3>
              
              <div className="grid gap-4">
                {remedies.map((remedy, idx) => (
                  <div 
                    key={idx}
                    className="bg-white p-6 rounded-2xl border border-border shadow-sm hover:shadow-md transition-shadow"
                  >
                    <h4 className="font-bold text-lg text-foreground mb-2 flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm">
                        {idx + 1}
                      </div>
                      {remedy.title}
                    </h4>
                    <p className="text-muted-foreground pl-8">
                      {remedy.description}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Healthy State Message */}
          {isHealthy && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-primary/5 border border-primary/20 rounded-3xl p-8 text-center"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-2">Your plant is thriving!</h3>
              <p className="text-muted-foreground max-w-md mx-auto">
                No signs of major diseases detected. Continue your current care routine to keep it healthy.
              </p>
              
              <div className="mt-8 grid grid-cols-3 gap-4 max-w-md mx-auto">
                <div className="flex flex-col items-center gap-2">
                  <Droplets className="w-5 h-5 text-blue-500" />
                  <span className="text-xs font-medium">Watering</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <ThermometerSun className="w-5 h-5 text-orange-500" />
                  <span className="text-xs font-medium">Sunlight</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <Wind className="w-5 h-5 text-teal-500" />
                  <span className="text-xs font-medium">Ventilation</span>
                </div>
              </div>
            </motion.div>
          )}

        </div>
      </div>
    </div>
  );
}
