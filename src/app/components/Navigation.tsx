import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";
import { Cross, Menu, X } from "lucide-react";
import { Button } from "./ui/button";
import { useConfig } from "../lib/ConfigContext";

export function Navigation() {
  const { config } = useConfig();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Matias", path: "/" },
    { name: "Ang Kwento", path: "/kwento" },
    { name: "Tradisyon", path: "/tradisyon" },
    { name: "Fiesta", path: "/fiesta" },
    { name: "Panalangin", path: "/panalangin" },
    { name: "Komunidad", path: "/community" },
    { name: "Gallery", path: "/gallery" },
  ];

  const navBg = scrolled || !isHome
    ? "bg-white/95 backdrop-blur-md shadow-lg"
    : "bg-transparent";

  const textColor = scrolled || !isHome ? "#1C1C1E" : "#FAFAF8";

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBg}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 md:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <div className="relative">
                <div className="absolute inset-0 bg-[#C9A84C] blur-md opacity-20 group-hover:opacity-40 transition-opacity rounded-full" />
                <Cross className="w-6 h-6 relative" style={{ color: scrolled || !isHome ? "#C9A84C" : "#C9A84C" }} />
              </div>
              <span
                className="font-medium tracking-wide transition-colors"
                style={{
                  fontFamily: "var(--font-serif)",
                  color: textColor,
                }}
              >
                {config.siteName}
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="relative px-3 py-2 rounded-lg transition-all duration-200 hover:bg-black/5"
                  style={{
                    fontFamily: "var(--font-sans)",
                    color: textColor,
                    fontWeight: location.pathname === link.path ? "600" : "400",
                  }}
                >
                  {link.name}
                  {location.pathname === link.path && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-0.5 rounded-full" style={{ backgroundColor: "#C9A84C" }} />
                  )}
                </Link>
              ))}
              <Link to="/panalangin">
                <Button
                  variant="ghost"
                  className="ml-2 border-2 bg-transparent hover:bg-[#C9A84C] hover:!text-white hover:!border-[#C9A84C] hover:shadow-md transition-all duration-200"
                  style={{
                    borderColor: scrolled || !isHome ? "#C9A84C" : "#C9A84C",
                    color: scrolled || !isHome ? "#C9A84C" : "#C9A84C",
                    fontFamily: "var(--font-sans)",
                    padding: "0.5rem 1rem",
                    borderRadius: "0.5rem",
                  }}
                >
                  Mag-alay ng Panalangin
                </Button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 rounded-lg hover:bg-black/5 transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              style={{ color: textColor }}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white/98 backdrop-blur-md border-t border-gray-100 shadow-xl">
            <div className="px-4 py-6 space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-lg transition-all hover:bg-[#F5ECD7]/50"
                  style={{
                    fontFamily: "var(--font-sans)",
                    color: location.pathname === link.path ? "#C9A84C" : "#1C1C1E",
                    fontWeight: location.pathname === link.path ? "600" : "400",
                    backgroundColor: location.pathname === link.path ? "#F5ECD7" : "transparent",
                  }}
                >
                  {location.pathname === link.path && (
                    <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: "#C9A84C" }} />
                  )}
                  {link.name}
                </Link>
              ))}
              <Link to="/panalangin" onClick={() => setMobileMenuOpen(false)} className="pt-2">
                <Button
                  className="w-full shadow-md"
                  style={{
                    backgroundColor: "#C9A84C",
                    color: "white",
                    fontFamily: "var(--font-sans)",
                    padding: "0.75rem",
                    borderRadius: "0.5rem",
                  }}
                >
                  Mag-alay ng Panalangin
                </Button>
              </Link>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
