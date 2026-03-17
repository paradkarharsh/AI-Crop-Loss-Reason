import { Link, useRoute } from "wouter";
import { Leaf, History, ScanLine, Home } from "lucide-react";
import { clsx } from "clsx";

export function Navbar() {
  const [isHome] = useRoute("/");
  const [isDetect] = useRoute("/detect");
  const [isHistory] = useRoute("/history");

  const navItems = [
    { name: "Home", href: "/", icon: Home, active: isHome },
    { name: "Detect", href: "/detect", icon: ScanLine, active: isDetect },
    { name: "History", href: "/history", icon: History, active: isHistory },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 glass">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
              <img 
                src={`${import.meta.env.BASE_URL}images/logo-icon.png`} 
                alt="Logo" 
                className="w-6 h-6 object-contain"
                onError={(e) => {
                  // Fallback if image generation is pending
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.parentElement?.classList.add('fallback-icon');
                }}
              />
              <Leaf className="w-6 h-6 text-primary absolute hidden group-[.fallback-icon]:block" />
            </div>
            <span className="font-display font-bold text-xl text-foreground tracking-tight">
              FarmerFriend<span className="text-primary">.ai</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={clsx(
                  "flex items-center gap-2 px-4 py-2 rounded-full font-medium transition-all duration-200",
                  item.active 
                    ? "bg-primary text-primary-foreground shadow-md shadow-primary/20" 
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                )}
              >
                <item.icon className="w-4 h-4" />
                {item.name}
              </Link>
            ))}
          </div>

          {/* Mobile Nav (Bottom Bar simulation for simplicity or just icons) */}
          <div className="flex md:hidden items-center space-x-2">
            <Link 
              href="/detect" 
              className="flex items-center justify-center w-10 h-10 rounded-full bg-primary text-primary-foreground shadow-lg"
            >
              <ScanLine className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
