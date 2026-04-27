import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Leaf,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Loader2,
  Camera,
  Stethoscope,
  History as HistoryIcon,
  Lock,
  Check,
  Star,
} from "lucide-react";
import { useAuth } from "@workspace/replit-auth-web";

type Mode = "signin" | "signup";

export function Login() {
  const { login, isLoading } = useAuth();
  const [mode, setMode] = useState<Mode>("signin");

  const isSignUp = mode === "signup";

  const copy = isSignUp
    ? {
        eyebrow: "Get started — it's free",
        title: "Create your account",
        subtitle:
          "Join thousands of farmers and growers using AI to spot plant diseases the moment they appear.",
        cta: "Create free account",
        helper: "Already have an account?",
        helperAction: "Sign in",
        helperTo: "signin" as Mode,
        bullets: [
          "Free forever — no credit card needed",
          "Unlimited scans for personal use",
          "Your scan history is private to you",
        ],
      }
    : {
        eyebrow: "Welcome back",
        title: "Sign in to FarmerFriend",
        subtitle:
          "Pick up right where you left off. Your scan history and saved crops are waiting for you.",
        cta: "Sign in to continue",
        helper: "New here?",
        helperAction: "Create an account",
        helperTo: "signup" as Mode,
        bullets: [
          "Continue your scan history",
          "Re-open past diagnoses anytime",
          "Secure — only you can see your data",
        ],
      };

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
          <div className="absolute inset-0 bg-gradient-to-br from-primary/85 via-primary/65 to-emerald-900/85" />
          {/* subtle decorative blobs */}
          <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-emerald-300/20 blur-3xl" />
          <div className="absolute -bottom-24 -right-24 w-[28rem] h-[28rem] rounded-full bg-lime-300/20 blur-3xl" />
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
            Snap a photo of any leaf. Our AI returns the likely disease,
            confidence score, and step-by-step remedies in under 5 seconds.
          </motion.p>

          {/* Feature cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid grid-cols-3 gap-3 mb-10"
          >
            {[
              { icon: Camera, label: "Snap" },
              { icon: Stethoscope, label: "Diagnose" },
              { icon: HistoryIcon, label: "Track" },
            ].map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex flex-col items-center gap-2 p-3 rounded-xl bg-white/10 backdrop-blur-md border border-white/15"
              >
                <div className="w-10 h-10 rounded-lg bg-white/15 flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-xs font-semibold text-white/95">
                  {label}
                </span>
              </div>
            ))}
          </motion.div>

          {/* Testimonial */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="p-5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15"
          >
            <div className="flex items-center gap-1 mb-2 text-amber-300">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <p className="text-sm text-white/95 leading-relaxed mb-3">
              “Spotted late blight on my tomatoes a week before I would have
              caught it myself. Saved my whole row.”
            </p>
            <div className="flex items-center gap-2 text-xs text-white/80">
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-amber-200 to-amber-400 flex items-center justify-center text-emerald-900 font-bold">
                M
              </div>
              <div>
                <div className="font-semibold text-white/95">Maya R.</div>
                <div>Backyard grower</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Right: Auth Panel */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12 relative bg-gradient-to-br from-background via-background to-emerald-50/40 dark:to-emerald-950/20">
        {/* Mobile logo */}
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
          {/* Desktop logo */}
          <div className="hidden lg:flex items-center gap-3 mb-10">
            <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center">
              <Leaf className="w-6 h-6 text-primary" />
            </div>
            <span className="font-display font-bold text-xl text-foreground">
              FarmerFriend<span className="text-primary">.ai</span>
            </span>
          </div>

          {/* Sign in / Sign up tabs */}
          <div className="relative inline-flex w-full p-1 rounded-2xl bg-secondary/70 border border-border/60 mb-8">
            {(["signin", "signup"] as Mode[]).map((m) => {
              const active = mode === m;
              return (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMode(m)}
                  className={`relative flex-1 px-4 py-2.5 text-sm font-semibold rounded-xl transition-colors duration-200 ${
                    active
                      ? "text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {active && (
                    <motion.div
                      layoutId="auth-tab-pill"
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-xl bg-primary shadow-md shadow-primary/30"
                    />
                  )}
                  <span className="relative z-10">
                    {m === "signin" ? "Sign in" : "Create account"}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Animated copy */}
          <AnimatePresence mode="wait">
            <motion.div
              key={mode}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary uppercase tracking-wider mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                {copy.eyebrow}
              </div>
              <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-foreground mb-3 leading-tight">
                {copy.title}
              </h1>
              <p className="text-muted-foreground text-base sm:text-lg mb-8 leading-relaxed">
                {copy.subtitle}
              </p>

              {/* Bullets */}
              <ul className="space-y-2.5 mb-8">
                {copy.bullets.map((b) => (
                  <li
                    key={b}
                    className="flex items-start gap-2.5 text-sm text-foreground/90"
                  >
                    <div className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                      <Check className="w-3 h-3" strokeWidth={3} />
                    </div>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={login}
                disabled={isLoading}
                className="group w-full flex items-center justify-center gap-3 px-6 py-4 rounded-2xl bg-primary text-primary-foreground font-bold text-base sm:text-lg shadow-xl shadow-primary/25 hover:shadow-2xl hover:shadow-primary/30 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Loading...
                  </>
                ) : (
                  <>
                    {copy.cta}
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>

              <p className="mt-4 text-center text-sm text-muted-foreground">
                {copy.helper}{" "}
                <button
                  type="button"
                  onClick={() => setMode(copy.helperTo)}
                  className="font-semibold text-primary hover:underline underline-offset-4"
                >
                  {copy.helperAction}
                </button>
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Trust row */}
          <div className="mt-8 flex items-center gap-3">
            <div className="h-px flex-1 bg-border" />
            <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground uppercase tracking-wider font-medium">
              <Lock className="w-3 h-3" />
              Secure single sign-on
            </span>
            <div className="h-px flex-1 bg-border" />
          </div>

          {/* Stats */}
          <div className="mt-6 grid grid-cols-3 gap-3">
            {[
              { label: "Diseases", value: "38+" },
              { label: "Avg. scan", value: "<5s" },
              { label: "Crops", value: "14" },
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

          <div className="mt-6 flex items-start gap-2 text-xs text-muted-foreground leading-relaxed">
            <ShieldCheck className="w-4 h-4 mt-0.5 flex-shrink-0 text-primary/70" />
            <p>
              By continuing you agree to use AI-generated diagnostics as
              guidance, not a substitute for professional agronomic advice.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
