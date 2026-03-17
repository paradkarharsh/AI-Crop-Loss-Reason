import { useHistory } from "@/hooks/use-disease";
import { format } from "date-fns";
import { Link } from "wouter";
import { Calendar, Sprout, ArrowRight, ShieldCheck, AlertTriangle } from "lucide-react";
import { clsx } from "clsx";
import { motion } from "framer-motion";

export function History() {
  const { data: history, isLoading, error } = useHistory();

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-12">
      
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-10 gap-4">
        <div>
          <h1 className="text-4xl font-display font-bold text-foreground">Detection History</h1>
          <p className="mt-2 text-muted-foreground">Review your previous plant analyses and track health over time.</p>
        </div>
        <Link 
          href="/detect"
          className="px-6 py-3 bg-primary text-primary-foreground rounded-xl font-bold shadow-md hover:-translate-y-0.5 transition-transform"
        >
          New Detection
        </Link>
      </div>

      {isLoading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <div key={i} className="bg-white rounded-3xl p-4 border border-border h-[320px] animate-pulse flex flex-col">
              <div className="w-full h-48 bg-muted rounded-2xl mb-4"></div>
              <div className="h-6 bg-muted rounded w-2/3 mb-2"></div>
              <div className="h-4 bg-muted rounded w-1/3 mt-auto"></div>
            </div>
          ))}
        </div>
      )}

      {error && (
        <div className="bg-destructive/5 border border-destructive/20 p-8 rounded-3xl text-center">
          <AlertTriangle className="w-12 h-12 text-destructive mx-auto mb-4" />
          <h3 className="text-xl font-bold text-foreground">Failed to load history</h3>
          <p className="text-muted-foreground mt-2">There was a problem connecting to the server.</p>
        </div>
      )}

      {!isLoading && !error && history?.length === 0 && (
        <div className="bg-secondary/30 border border-border/50 py-20 rounded-3xl text-center flex flex-col items-center">
          <Sprout className="w-16 h-16 text-muted-foreground/30 mb-4" />
          <h3 className="text-2xl font-bold text-foreground">No history yet</h3>
          <p className="text-muted-foreground mt-2 max-w-md text-balance mb-8">
            You haven't analyzed any plants yet. Upload your first image to start tracking.
          </p>
          <Link 
            href="/detect"
            className="inline-flex items-center gap-2 px-6 py-3 bg-white border-2 border-border rounded-xl font-bold hover:border-primary transition-colors"
          >
            Start Analyzing <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}

      {!isLoading && history && history.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {history.map((item, index) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              key={item.id}
              className="bg-white rounded-3xl p-3 border border-border shadow-sm hover:shadow-xl hover:border-primary/30 transition-all duration-300 group flex flex-col cursor-default"
            >
              <div className="relative w-full h-52 rounded-2xl overflow-hidden mb-4 bg-muted">
                {item.imageUrl ? (
                  <img 
                    src={item.imageUrl} 
                    alt={item.diseaseName}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                     <Sprout className="w-10 h-10 text-muted-foreground/20" />
                  </div>
                )}
                
                {/* Status Badge */}
                <div className="absolute top-3 left-3 flex gap-2">
                  <div className={clsx(
                    "px-3 py-1.5 rounded-lg text-xs font-bold shadow-sm backdrop-blur-md flex items-center gap-1.5",
                    item.isHealthy ? "bg-primary/90 text-white" : "bg-destructive/90 text-white"
                  )}>
                    {item.isHealthy ? <ShieldCheck className="w-3.5 h-3.5" /> : <AlertTriangle className="w-3.5 h-3.5" />}
                    {item.isHealthy ? "Healthy" : "Infected"}
                  </div>
                </div>
              </div>

              <div className="px-2 pb-2 flex-grow flex flex-col">
                <div className="flex justify-between items-start mb-1">
                  <span className="text-xs font-semibold text-primary uppercase tracking-wider">{item.cropType}</span>
                  <span className="text-xs font-medium text-muted-foreground flex items-center gap-1">
                    {Math.round(item.confidence * 100)}% Match
                  </span>
                </div>
                
                <h3 className="text-xl font-bold text-foreground leading-tight mb-4">
                  {item.diseaseName}
                </h3>
                
                <div className="mt-auto pt-4 border-t border-border flex items-center text-sm text-muted-foreground">
                  <Calendar className="w-4 h-4 mr-2" />
                  {format(new Date(item.detectedAt), "MMM d, yyyy • h:mm a")}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
