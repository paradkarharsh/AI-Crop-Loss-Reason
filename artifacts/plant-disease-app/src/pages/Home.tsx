import { Link } from "wouter";
import { ArrowRight, ShieldCheck, Zap, Activity, LeafyGreen } from "lucide-react";
import { motion } from "framer-motion";

export function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative pt-24 pb-32 overflow-hidden">
        {/* Background Image & Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src={`${import.meta.env.BASE_URL}images/hero-bg.png`} 
            alt="Lush green crops" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/95 to-background" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-secondary-foreground text-sm font-semibold mb-8 shadow-sm border border-secondary/50"
          >
            <SparklesIcon className="w-4 h-4 text-accent" />
            <span>AI-Powered Plant Diagnostics</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-7xl font-display font-extrabold text-foreground tracking-tight text-balance mx-auto max-w-4xl"
          >
            Protect your harvest with <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">instant AI analysis</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-xl text-muted-foreground max-w-2xl mx-auto text-balance"
          >
            Upload a photo of a plant leaf and instantly identify over 38 diseases. Get confidence scores, detailed symptoms, and actionable remedies to save your crops.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link 
              href="/detect" 
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-lg font-bold rounded-2xl bg-primary text-primary-foreground shadow-xl shadow-primary/25 hover:shadow-2xl hover:shadow-primary/30 hover:-translate-y-1 transition-all duration-300"
            >
              <ScanIcon className="w-5 h-5" />
              Start Detection
            </Link>
            <Link 
              href="/history" 
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-lg font-bold rounded-2xl bg-white text-foreground border-2 border-border hover:border-primary/50 hover:bg-secondary/50 transition-all duration-300"
            >
              View History
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">Why choose FarmerFriend?</h2>
            <p className="mt-4 text-muted-foreground">Built for modern agriculture, powered by cutting-edge computer vision.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<ShieldCheck className="w-8 h-8 text-primary" />}
              title="38+ Diseases Supported"
              description="From Apple Scab to Tomato Mosaic Virus, our model is trained on a vast dataset covering major crops and diseases."
              delay={0.1}
            />
            <FeatureCard 
              icon={<Zap className="w-8 h-8 text-accent" />}
              title="Instant Results"
              description="Get analysis in seconds. No waiting for lab results when your crops are at risk."
              delay={0.2}
            />
            <FeatureCard 
              icon={<Activity className="w-8 h-8 text-primary" />}
              title="Actionable Remedies"
              description="Don't just get a diagnosis. Receive step-by-step treatment and prevention strategies to secure your yield."
              delay={0.3}
            />
          </div>
        </div>
      </section>
      
      {/* Examples Marquee/Grid */}
      <section className="py-24 bg-secondary/30 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <h3 className="text-2xl font-display font-bold text-center mb-12">We detect conditions across vital crops</h3>
           <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
             {["Apple Scab", "Corn Common Rust", "Grape Black Rot", "Potato Early Blight", "Tomato Mosaic Virus", "Peach Bacterial Spot", "Healthy Leaves"].map((crop, i) => (
                <div key={i} className="bg-white px-5 py-3 rounded-full shadow-sm border border-border flex items-center gap-2">
                  <LeafyGreen className="w-4 h-4 text-primary" />
                  <span className="font-medium text-sm">{crop}</span>
                </div>
             ))}
           </div>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, description, delay }: { icon: React.ReactNode, title: string, description: string, delay: number }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="bg-white rounded-3xl p-8 shadow-lg shadow-black/5 border border-border/60 hover:shadow-xl hover:border-primary/20 transition-all duration-300"
    >
      <div className="w-16 h-16 rounded-2xl bg-secondary/50 flex items-center justify-center mb-6">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-foreground mb-3">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">{description}</p>
    </motion.div>
  );
}

// Simple icons for buttons
function SparklesIcon(props: React.SVGProps<SVGSVGElement>) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>
}

function ScanIcon(props: React.SVGProps<SVGSVGElement>) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 12h10"/></svg>
}
