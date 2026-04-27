import { motion } from "framer-motion";
import { Leaf, ShieldCheck, Sparkles, ArrowRight, Loader2 } from "lucide-react";
import { useAuth } from "@workspace/replit-auth-web";

export function Login() {
  const { login, isLoading } = useAuth();

  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row overflow-hidden bg-background">
      {/* Left: Visual / Marketing Panel */}
      <div className="relative hidden lg:flex lg:w-1/2 items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={`${import.meta.env.BASE_URL}images/hero-bg.png`}
            alt="Lush green crops"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/80 via-primary/60 to-emerald-900/80" />
        </div>

        <div className="relative z-10 max-w-md px-12 text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-sm font-medium mb-8"
          >
            <Sparkles className="w-4 h-4" />
            <span>AI-Powered Plant Diagnostics</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl xl:text-5xl font-display font-extrabold leading-tight mb-6"
          >
            Diagnose plant diseases in seconds.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-white/90 leading-relaxed mb-10"
          >
            Upload or snap a photo of any leaf and get instant AI analysis with
            symptoms, confidence score, and step-by-step remedies.
          </motion.p>

          <motion.ul
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-4"
          >
            {[
              "Detects 38+ plant diseases with high accuracy",
              "Works with photo uploads or your camera",
              "Personalized history secured to your account",
            ].map((feat) => (
              <li key={feat} className="flex items-start gap-3 text-white/95">
                <div className="mt-1 flex-shrink-0 w-5 h-5 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center">
                  <ShieldCheck className="w-3 h-3" />
                </div>
                <span className="font-medium">{feat}</span>
              </li>
            ))}
          </motion.ul>
        </div>
      </div>

      {/* Right: Login Form Panel */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12 relative">
        <div className="absolute top-6 left-6 lg:hidden">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center">
              <Leaf className="w-5 h-5 text-primary" />
            </div>
            <span className="font-display font-bold text-lg">
              FarmerFriend<span className="text-primary">.ai</span>
            </span>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md"
        >
          <div className="hidden lg:flex items-center gap-3 mb-12">
            <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center">
              <Leaf className="w-6 h-6 text-primary" />
            </div>
            <span className="font-display font-bold text-xl text-foreground">
              FarmerFriend<span className="text-primary">.ai</span>
            </span>
          </div>

          <h1 className="text-4xl font-display font-extrabold text-foreground mb-3">
            Welcome back
          </h1>
          <p className="text-muted-foreground text-lg mb-10">
            Sign in to start protecting your harvest with AI.
          </p>

          <button
            onClick={login}
            disabled={isLoading}
            className="group w-full flex items-center justify-center gap-3 px-6 py-4 rounded-2xl bg-primary text-primary-foreground font-bold text-lg shadow-xl shadow-primary/25 hover:shadow-2xl hover:shadow-primary/30 hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Loading...
              </>
            ) : (
              <>
                Continue to Sign In
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </button>

          <div className="mt-8 flex items-center gap-3">
            <div className="h-px flex-1 bg-border" />
            <span className="text-xs text-muted-foreground uppercase tracking-wider font-medium">
              Secure login
            </span>
            <div className="h-px flex-1 bg-border" />
          </div>

          <div className="mt-8 grid grid-cols-3 gap-3">
            {[
              { label: "Diseases", value: "38+" },
              { label: "Avg. analysis", value: "<5s" },
              { label: "Accuracy", value: "High" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="text-center p-3 rounded-xl bg-secondary/40 border border-border/50"
              >
                <div className="text-2xl font-display font-bold text-foreground">
                  {stat.value}
                </div>
                <div className="text-xs text-muted-foreground font-medium mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          <p className="mt-10 text-xs text-muted-foreground text-center leading-relaxed">
            By continuing you agree to use AI-generated diagnostics as guidance,
            not a substitute for professional agronomic advice.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
