import { Cross, Facebook, Instagram, Mail, MapPin, Flame } from "lucide-react";
import { Link } from "react-router";
import { useConfig } from "../lib/ConfigContext";

export function Footer() {
  const { config } = useConfig();

  return (
    <footer className="bg-[#1C1C1E] text-white">
      {/* Decorative top border */}
      <div className="h-1 bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Logo and Description */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="relative">
                <div className="absolute inset-0 bg-[#C9A84C] blur-md opacity-30 rounded-full" />
                <Cross className="w-8 h-8 relative" style={{ color: "#C9A84C" }} />
              </div>
              <span
                className="text-xl font-medium tracking-wide"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                {config.siteName}
              </span>
            </div>
            <p
              className="text-gray-400 leading-relaxed"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              {config.tagline}
            </p>
            <div className="flex items-center gap-2 mt-6 text-[#C9A84C]">
              <Flame className="w-5 h-5" />
              <span className="text-sm font-medium" style={{ fontFamily: "var(--font-sans)" }}>
                Pag-asa at Pagmamahal
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4
              className="font-semibold mb-6 text-lg"
              style={{ fontFamily: "var(--font-serif)", color: "#C9A84C" }}
            >
              Quick Access
            </h4>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/kwento"
                  className="text-gray-400 hover:text-white transition-colors inline-flex items-center gap-2 group"
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C9A84C] opacity-0 group-hover:opacity-100 transition-opacity" />
                  Ang Kwento
                </Link>
              </li>
              <li>
                <Link
                  to="/tradisyon"
                  className="text-gray-400 hover:text-white transition-colors inline-flex items-center gap-2 group"
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C9A84C] opacity-0 group-hover:opacity-100 transition-opacity" />
                  Tradisyon
                </Link>
              </li>
              <li>
                <Link
                  to="/fiesta"
                  className="text-gray-400 hover:text-white transition-colors inline-flex items-center gap-2 group"
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C9A84C] opacity-0 group-hover:opacity-100 transition-opacity" />
                  Fiesta & Events
                </Link>
              </li>
              <li>
                <Link
                  to="/panalangin"
                  className="text-gray-400 hover:text-white transition-colors inline-flex items-center gap-2 group"
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C9A84C] opacity-0 group-hover:opacity-100 transition-opacity" />
                  Panalangin
                </Link>
              </li>
              <li>
                <Link
                  to="/community"
                  className="text-gray-400 hover:text-white transition-colors inline-flex items-center gap-2 group"
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C9A84C] opacity-0 group-hover:opacity-100 transition-opacity" />
                  Komunidad
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4
              className="font-semibold mb-6 text-lg"
              style={{ fontFamily: "var(--font-serif)", color: "#C9A84C" }}
            >
              Contacts
            </h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3 text-gray-400">
                <div className="w-10 h-10 rounded-lg bg-[#C9A84C]/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5" style={{ color: "#C9A84C" }} />
                </div>
                <span
                  className="leading-relaxed"
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  {config.contact.location}
                  <br />
                  {config.contact.parish}
                </span>
              </div>
              {config.contact.email && (
                <div className="flex items-center gap-3 text-gray-400">
                  <div className="w-10 h-10 rounded-lg bg-[#C9A84C]/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5" style={{ color: "#C9A84C" }} />
                  </div>
                  <span style={{ fontFamily: "var(--font-sans)" }}>
                    {config.contact.email}
                  </span>
                </div>
              )}
              <div className="flex gap-3 mt-6">
                {config.socialMedia.facebook && (
                  <a
                    href={config.socialMedia.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-lg bg-[#C9A84C]/10 flex items-center justify-center text-gray-400 hover:bg-[#C9A84C] hover:text-white transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <Facebook className="w-5 h-5" />
                  </a>
                )}
                {config.socialMedia.instagram && (
                  <a
                    href={config.socialMedia.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-lg bg-[#C9A84C]/10 flex items-center justify-center text-gray-400 hover:bg-[#C9A84C] hover:text-white transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <Instagram className="w-5 h-5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm" style={{ fontFamily: "var(--font-sans)" }}>
            © 2026 {config.siteName}. Lahat ng karapatan ay nakalaan.
          </p>
          <p className="text-gray-600 text-sm flex items-center gap-2" style={{ fontFamily: "var(--font-sans)" }}>
            <Flame className="w-4 h-4" style={{ color: "#C9A84C" }} />
            Ginawa with pagmamahal
          </p>
        </div>
      </div>
    </footer>
  );
}
