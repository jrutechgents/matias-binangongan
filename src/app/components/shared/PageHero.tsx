import { ReactElement } from "react";
import { Flame, Users, Calendar, Camera, Heart, Church, Sparkles } from "lucide-react";
import { GiCrossedAxes } from "react-icons/gi";
import { cn } from "../ui/utils";

// ========================================
// DESIGN CONSTANTS
// ========================================
const COLORS = {
  gold: "#C9A84C",
  cream: "#F5ECD7",
  offWhite: "#FAFAF8",
  dark: "#1C1C1E",
  muted: "#717182",
};

const FONTS = {
  serif: "var(--font-serif)",
  sans: "var(--font-sans)",
};

// Icon mapping for type-safe icon selection
const ICONS = {
  axe: GiCrossedAxes,
  flame: Flame,
  users: Users,
  calendar: Calendar,
  camera: Camera,
  heart: Heart,
  church: Church,
  sparkles: Sparkles,
} as const;

type IconName = keyof typeof ICONS;

export { GiCrossedAxes as Axe };

// ========================================
// PAGE HERO COMPONENT
// ========================================
interface PageHeroProps {
  title: string;
  subtitle: string;
  backgroundImage?: string;
  icon?: IconName | ReactElement;
  overlayOpacity?: "light" | "medium" | "dark";
  height?: "sm" | "md" | "lg" | "full";
  className?: string;
}

export function PageHero({
  title,
  subtitle,
  backgroundImage,
  icon,
  overlayOpacity = "medium",
  height = "md",
  className,
}: PageHeroProps) {
  // Height mappings
  const heightClasses = {
    sm: "h-[40vh]",
    md: "h-[50vh]",
    lg: "h-[60vh]",
    full: "h-[calc(100vh-80px)] min-h-[600px]",
  };

  // Overlay opacity mappings
  const overlayClasses = {
    light: "from-black/40 to-black/30",
    medium: "from-black/60 to-black/40",
    dark: "from-black/80 to-black/60",
  };

  const IconComponent = typeof icon === "string" ? ICONS[icon] : icon;

  return (
    <section
      className={cn(
        "relative flex items-center justify-center",
        heightClasses[height],
        className
      )}
      style={
        backgroundImage
          ? {
              backgroundImage: `url('${backgroundImage}')`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }
          : undefined
      }
    >
      {/* Overlay Gradient */}
      {backgroundImage && (
        <div className={cn("absolute inset-0 bg-gradient-to-b", overlayClasses[overlayOpacity])} />
      )}

      {/* Decorative pattern overlay */}
      {backgroundImage && (
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_2px_2px,rgba(255,255,255,0.15)_1px,transparent_0)] bg-[size:40px_40px]" />
        </div>
      )}

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        {IconComponent && (
          <div className="relative inline-block mb-6">
            <div className="absolute inset-0 bg-[#C9A84C] blur-2xl opacity-40 rounded-full scale-150" />
            <div className="relative p-3 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 inline-flex">
              <IconComponent className="w-12 h-12" style={{ color: COLORS.gold }} />
            </div>
          </div>
        )}

        <h1
          className="tracking-wide"
          style={{
            fontFamily: FONTS.serif,
            fontSize: "clamp(2.5rem, 5vw, 4rem)",
            fontWeight: "600",
            textShadow: "0 2px 20px rgba(0,0,0,0.3)",
          }}
        >
          {title}
        </h1>

        <p
          className="mt-4 text-lg md:text-xl leading-relaxed"
          style={{
            fontFamily: FONTS.sans,
            color: "#F5ECD7",
            textShadow: "0 1px 10px rgba(0,0,0,0.3)",
          }}
        >
          {subtitle}
        </p>
      </div>

      {/* Scroll indicator for full height hero */}
      {height === "full" && (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-white/50 rounded-full animate-pulse" />
          </div>
        </div>
      )}
    </section>
  );
}

// ========================================
// SECTION HEADER COMPONENT
// ========================================
interface SectionHeaderProps {
  icon?: IconName | ReactElement;
  title: string;
  description?: string;
  badge?: string;
  align?: "left" | "center" | "right";
  separator?: boolean;
  className?: string;
}

export function SectionHeader({
  icon,
  title,
  description,
  badge,
  align = "center",
  separator = true,
  className,
}: SectionHeaderProps) {
  const IconComponent = typeof icon === "string" ? ICONS[icon] : icon;

  const alignClasses = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
  };

  return (
    <div className={cn("space-y-4 mb-10 md:mb-12", alignClasses[align], className)}>
      {/* Icon with Separator */}
      {separator && IconComponent && (
        <div className="flex items-center justify-center gap-4">
          <div className="flex-1 max-w-[120px] h-px bg-gradient-to-r from-transparent via-[#C9A84C]/30 to-transparent" />
          <div className="inline-flex items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-full bg-[#C9A84C]/10 relative">
            <div className="absolute inset-0 bg-[#C9A84C] blur-xl opacity-20 rounded-full" />
            <IconComponent className="w-7 h-7 md:w-8 md:h-8 relative" style={{ color: COLORS.gold }} />
          </div>
          <div className="flex-1 max-w-[120px] h-px bg-gradient-to-r from-transparent via-[#C9A84C]/30 to-transparent" />
        </div>
      )}

      {/* Badge */}
      {badge && (
        <div
          className="inline-flex items-center px-3 py-1 rounded-full border text-sm font-medium"
          style={{
            borderColor: `${COLORS.gold}30`,
            backgroundColor: `${COLORS.gold}10`,
            color: COLORS.gold,
            fontFamily: FONTS.sans,
          }}
        >
          {badge}
        </div>
      )}

      {/* Title */}
      <h2
        className="tracking-tight"
        style={{
          fontFamily: FONTS.serif,
          fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
          color: COLORS.dark,
          fontWeight: 600,
        }}
      >
        {title}
      </h2>

      {/* Description */}
      {description && (
        <p
          className="text-base md:text-lg max-w-2xl mx-auto leading-relaxed"
          style={{
            fontFamily: FONTS.sans,
            color: COLORS.muted,
          }}
        >
          {description}
        </p>
      )}
    </div>
  );
}

// ========================================
// CONTENT SECTION WRAPPER
// ========================================
interface ContentSectionProps {
  children: React.ReactNode;
  backgroundColor?: "white" | "cream" | "off-white" | "gold-light";
  spacing?: "compact" | "relaxed" | "standard" | "spacious";
  className?: string;
}

export function ContentSection({
  children,
  backgroundColor = "white",
  spacing = "standard",
  className,
}: ContentSectionProps) {
  const bgClasses: Record<typeof backgroundColor, string> = {
    white: "bg-white",
    cream: "bg-[#F5ECD7]",
    "off-white": "bg-[#FAFAF8]",
    "gold-light": "bg-[#C9A84C]/5",
  };

  const spacingClasses: Record<typeof spacing, string> = {
    compact: "py-12 md:py-16",
    relaxed: "py-14 md:py-20",
    standard: "py-16 md:py-20 lg:py-24",
    spacious: "py-20 md:py-28 lg:py-32",
  };

  return (
    <section
      className={cn(
        "px-4 md:px-6 lg:px-8",
        bgClasses[backgroundColor],
        spacingClasses[spacing],
        className
      )}
    >
      <div className="max-w-7xl mx-auto">{children}</div>
    </section>
  );
}
