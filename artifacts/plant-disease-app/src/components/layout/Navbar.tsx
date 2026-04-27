import { Link, useRoute } from "wouter";
import { Leaf, History, ScanLine, Home, LogOut, User as UserIcon } from "lucide-react";
import { clsx } from "clsx";
import { useState, useRef, useEffect } from "react";
import { useAuth } from "@workspace/replit-auth-web";

export function Navbar() {
  const [isHome] = useRoute("/");
  const [isDetect] = useRoute("/detect");
  const [isHistory] = useRoute("/history");
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const navItems = [
    { name: "Home", href: "/", icon: Home, active: isHome },
    { name: "Detect", href: "/detect", icon: ScanLine, active: isDetect },
    { name: "History", href: "/history", icon: History, active: isHistory },
  ];

  const displayName =
    user?.firstName ||
    (user?.email ? user.email.split("@")[0] : "Account");
  const initials =
    (user?.firstName?.[0] ?? user?.email?.[0] ?? "U").toUpperCase();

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
                  e.currentTarget.style.display = "none";
                  e.currentTarget.parentElement?.classList.add("fallback-icon");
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
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground",
                )}
              >
                <item.icon className="w-4 h-4" />
                {item.name}
              </Link>
            ))}
          </div>

          {/* User Menu */}
          <div className="flex items-center gap-2">
            {/* Mobile Detect quick button */}
            <Link
              href="/detect"
              className="md:hidden flex items-center justify-center w-10 h-10 rounded-full bg-primary text-primary-foreground shadow-lg"
            >
              <ScanLine className="w-5 h-5" />
            </Link>

            <div className="relative" ref={menuRef}>
              <button
                onClick={() => setMenuOpen((o) => !o)}
                className="flex items-center gap-2 pl-1 pr-3 py-1 rounded-full bg-white border border-border hover:border-primary/30 hover:shadow-md transition-all"
              >
                {user?.profileImageUrl ? (
                  <img
                    src={user.profileImageUrl}
                    alt={displayName}
                    className="w-8 h-8 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">
                    {initials}
                  </div>
                )}
                <span className="hidden sm:inline text-sm font-medium text-foreground max-w-[120px] truncate">
                  {displayName}
                </span>
              </button>

              {menuOpen && (
                <div className="absolute right-0 mt-2 w-60 rounded-2xl bg-white border border-border shadow-xl overflow-hidden">
                  <div className="px-4 py-3 border-b border-border">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
                      <UserIcon className="w-3 h-3" />
                      Signed in as
                    </div>
                    <div className="font-semibold text-sm text-foreground truncate">
                      {user?.email ?? displayName}
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      logout();
                    }}
                    className="w-full px-4 py-3 flex items-center gap-3 text-sm font-medium text-foreground hover:bg-secondary transition-colors"
                  >
                    <LogOut className="w-4 h-4 text-destructive" />
                    Log out
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
