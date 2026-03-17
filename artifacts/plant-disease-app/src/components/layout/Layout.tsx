import { ReactNode } from "react";
import { Navbar } from "./Navbar";

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col selection:bg-primary/20 selection:text-primary">
      <Navbar />
      <main className="flex-grow pt-20 flex flex-col">
        {children}
      </main>
      
      <footer className="py-8 border-t border-border/50 bg-white/50 mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} FarmerFriend AI. Protecting crops with intelligence.</p>
        </div>
      </footer>
    </div>
  );
}
