import { Link } from "wouter";
import {
  ArrowRight,
  ShieldCheck,
  Zap,
  Activity,
  Camera,
  ScanLine,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { motion } from "framer-motion";

const CROPS = [
  { name: "Tomato", file: "tomato.png", diseases: "10 diseases" },
  { name: "Apple", file: "apple.png", diseases: "4 diseases" },
  { name: "Corn / Maize", file: "corn.png", diseases: "4 diseases" },
  { name: "Grape", file: "grape.png", diseases: "4 diseases" },
  { name: "Potato", file: "potato.png", diseases: "3 diseases" },
  { name: "Peach", file: "peach.png", diseases: "2 diseases" },
];

const STEPS = [
  {
    icon: Camera,
    title: "Capture or Upload",
    text: "Use your camera to snap a leaf or upload an existing photo from your device.",
  },
  {
    icon: ScanLine,
    title: "AI Analyzes Instantly",
    text: "Our vision model studies textures, colors and patterns across 38 disease classes.",
  },
  {
    icon: ShieldCheck,
    title: "Get Actionable Remedies",
    text: "Receive a clear diagnosis with confidence score and step-by-step treatment.",
  },
];

export function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative pt-24 pb-32 overflow-hidden">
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
            <Sparkles className="w-4 h-4 text-accent" />
            <span>AI-Powered Plant Diagnostics</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-7xl font-display font-extrabold text-foreground tracking-tight text-balance mx-auto max-w-4xl"
          >
            Protect your harvest with{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              instant AI analysis
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-xl text-muted-foreground max-w-2xl mx-auto text-balance"
          >
            Upload a photo of a plant leaf and instantly identify over 38
            diseases. Get confidence scores, detailed symptoms, and actionable
            remedies to save your crops.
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
              <ScanLine className="w-5 h-5" />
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

      {/* How it works Section with Image */}
      <section className="py-24 bg-white relative z-10 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="relative rounded-[2rem] overflow-hidden shadow-2xl shadow-primary/10 aspect-[4/3]">
                <img
                  src={`${import.meta.env.BASE_URL}images/scan-illustration.png`}
                  alt="AI scanning a plant leaf"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 ring-1 ring-inset ring-black/5 rounded-[2rem]" />
              </div>

              {/* Floating chip */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="absolute -bottom-6 -left-4 sm:-left-10 bg-white px-5 py-3 rounded-2xl shadow-xl border border-border flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground font-medium">
                    Diagnosis
                  </div>
                  <div className="font-bold text-foreground text-sm">
                    Healthy Tomato Leaf
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="absolute -top-4 -right-2 sm:-right-6 bg-white px-4 py-2.5 rounded-2xl shadow-xl border border-border flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-accent" />
                <span className="text-sm font-bold">96% confidence</span>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="text-sm font-bold text-primary uppercase tracking-wider mb-3">
                How it works
              </div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
                From photo to remedy in under five seconds.
              </h2>
              <p className="text-muted-foreground text-lg mb-10 leading-relaxed">
                Our AI vision model is trained on tens of thousands of leaf
                samples and detects subtle patterns that the naked eye misses.
              </p>

              <div className="space-y-5">
                {STEPS.map((step, i) => (
                  <motion.div
                    key={step.title}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex gap-4 items-start p-4 rounded-2xl hover:bg-secondary/30 transition-colors"
                  >
                    <div className="shrink-0 w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
                      <step.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground mb-1">
                        {i + 1}. {step.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {step.text}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-secondary/20 relative z-10 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">
              Why choose FarmerFriend?
            </h2>
            <p className="mt-4 text-muted-foreground">
              Built for modern agriculture, powered by cutting-edge computer
              vision.
            </p>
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

      {/* Crops Showcase with Images */}
      <section className="py-24 bg-white border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="text-sm font-bold text-primary uppercase tracking-wider mb-3">
              Supported Crops
            </div>
            <h3 className="text-3xl md:text-4xl font-display font-bold text-foreground">
              We diagnose the crops that matter most
            </h3>
            <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">
              Coverage spans staple food crops with detailed disease libraries.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {CROPS.map((crop, i) => (
              <motion.div
                key={crop.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.4 }}
                className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer shadow-md hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1"
              >
                <img
                  src={`${import.meta.env.BASE_URL}images/crops/${crop.file}`}
                  alt={crop.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                  <div className="font-bold text-base leading-tight">
                    {crop.name}
                  </div>
                  <div className="text-xs text-white/80 mt-0.5">
                    {crop.diseases}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA with farmer scene */}
      <section className="relative py-24 overflow-hidden border-t border-border">
        <div className="absolute inset-0 z-0">
          <img
            src={`${import.meta.env.BASE_URL}images/farmer-scene.png`}
            alt="Farmer in green crop field"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-emerald-900/80" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-display font-extrabold mb-6 text-balance"
          >
            Ready to safeguard your next harvest?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg text-white/90 max-w-2xl mx-auto mb-10"
          >
            Join farmers using AI to catch plant disease early and save crops
            before it's too late.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Link
              href="/detect"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-white text-primary font-bold text-lg shadow-2xl hover:-translate-y-1 transition-all"
            >
              Start Your First Scan
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
  delay,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay: number;
}) {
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
