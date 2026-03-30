// ========================================
// DESIGN SYSTEM CONSTANTS
// ========================================
// Centralized design tokens for consistent UI across the San Matias Catholic website

// ========================================
// COLORS
// ========================================
export const COLORS = {
  gold: "#C9A84C",
  goldHover: "#A68635",
  cream: "#F5ECD7",
  offWhite: "#FAFAF8",
  dark: "#1C1C1E",
  muted: "#717182",
  white: "#FFFFFF",
} as const;

// ========================================
// FONTS
// ========================================
export const FONTS = {
  serif: "var(--font-serif)",
  sans: "var(--font-sans)",
} as const;

// ========================================
// TYPOGRAPHY SIZES
// ========================================
export const TYPOGRAPHY = {
  hero: {
    fontSize: "clamp(2.5rem, 5vw, 4rem)",
    fontWeight: 600,
    lineHeight: 1.1,
  },
  h1: {
    fontSize: "clamp(2rem, 4vw, 3rem)",
    fontWeight: 600,
    lineHeight: 1.2,
  },
  h2: {
    fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
    fontWeight: 600,
    lineHeight: 1.3,
  },
  h3: {
    fontSize: "1.5rem",
    fontWeight: 600,
    lineHeight: 1.4,
  },
  body: {
    fontSize: "1rem",
    lineHeight: 1.7,
  },
  bodyLarge: {
    fontSize: "1.125rem",
    lineHeight: 1.7,
  },
  small: {
    fontSize: "0.875rem",
    lineHeight: 1.5,
  },
  caption: {
    fontSize: "0.75rem",
    lineHeight: 1.4,
  },
} as const;

// ========================================
// SPACING
// ========================================
export const SPACING = {
  section: {
    compact: "py-12 md:py-16",
    relaxed: "py-14 md:py-20",
    standard: "py-16 md:py-20 lg:py-24",
    spacious: "py-20 md:py-28 lg:py-32",
  },
  sectionHeader: {
    bottom: "mb-10 md:mb-12",
    internal: "space-y-4",
  },
  grid: {
    gap2: "gap-2",
    gap3: "gap-3",
    gap4: "gap-4",
    gap6: "gap-6",
    gap8: "gap-8",
    gap12: "gap-12",
  },
  content: "space-y-4 md:space-y-6",
} as const;

// ========================================
// CARD STYLES
// ========================================
export const CARD = {
  borderRadius: {
    sm: "rounded-lg",
    md: "rounded-xl",
    lg: "rounded-2xl",
  },
  padding: {
    sm: "p-4",
    md: "p-6",
    lg: "p-6 md:p-8",
    xl: "p-8 md:p-12",
  },
  shadow: {
    none: "shadow-none",
    sm: "shadow-sm",
    md: "shadow-md",
    lg: "shadow-lg",
    xl: "shadow-xl",
  },
  hover: "hover:shadow-xl hover:-translate-y-1 transition-all duration-300",
} as const;

// ========================================
// BUTTON STYLES
// ========================================
export const BUTTON = {
  size: {
    sm: "px-3 py-1.5 text-sm",
    md: "px-5 py-2.5 text-base",
    lg: "px-6 py-3 text-lg",
  },
  borderRadius: "rounded-xl",
  primary: {
    backgroundColor: COLORS.gold,
    color: COLORS.white,
    hover: `hover:bg-[${COLORS.goldHover}]`,
  },
  outline: {
    borderColor: COLORS.gold,
    color: COLORS.gold,
  },
  transition: "transition-all duration-200",
  hoverEffect: "hover:shadow-lg hover:-translate-y-0.5",
} as const;

// ========================================
// ICON SIZES
// ========================================
export const ICON = {
  xs: "w-3 h-3",
  sm: "w-4 h-4",
  md: "w-5 h-5",
  lg: "w-6 h-6",
  xl: "w-7 h-7",
  "2xl": "w-8 h-8",
  "3xl": "w-10 h-10",
  "4xl": "w-12 h-12",
  "5xl": "w-14 h-14",
  "6xl": "w-16 h-16",
} as const;

// ========================================
// BADGE STYLES
// ========================================
export const BADGE = {
  size: {
    sm: "px-2 py-0.5 text-xs",
    md: "px-3 py-1 text-sm",
    lg: "px-4 py-1.5 text-base",
  },
  borderRadius: "rounded-full",
  variant: {
    primary: {
      backgroundColor: COLORS.gold,
      color: COLORS.white,
    },
    outline: {
      borderColor: `${COLORS.gold}30`,
      color: COLORS.gold,
      backgroundColor: `${COLORS.gold}10`,
    },
    ghost: {
      backgroundColor: `${COLORS.gold}15`,
      color: COLORS.gold,
    },
  },
} as const;

// ========================================
// FORM STYLES
// ========================================
export const FORM = {
  input: {
    padding: "px-4 py-3",
    borderRadius: "rounded-xl",
    fontSize: "text-base",
    border: "border-2",
    borderColor: COLORS.gold,
    focusRing: "focus:ring-2 focus:ring-[#C9A84C]/20 focus:border-[#C9A84C]",
    transition: "transition-all duration-200",
  },
  label: {
    fontSize: "text-sm",
    fontWeight: "font-medium",
    marginBottom: "mb-2",
    color: COLORS.dark,
  },
  textarea: {
    padding: "px-4 py-3",
    borderRadius: "rounded-xl",
    fontSize: "text-base",
    border: "border-2",
    resize: "resize-none",
  },
} as const;

// ========================================
// TRANSITION STYLES
// ========================================
export const TRANSITION = {
  fast: "transition-all duration-150",
  normal: "transition-all duration-200",
  slow: "transition-all duration-300",
  colors: "transition-colors duration-200",
  transform: "transition-transform duration-200",
} as const;

// ========================================
// UTILITY FUNCTIONS
// ========================================
// Get consistent icon container styles
export function getIconContainerStyles(size: keyof typeof ICON = "lg") {
  const sizeMap = {
    xs: "w-8 h-8",
    sm: "w-10 h-10",
    md: "w-12 h-12",
    lg: "w-14 h-14",
    xl: "w-16 h-16",
    "2xl": "w-20 h-20",
  };

  const iconSizeMap = {
    xs: "w-4 h-4",
    sm: "w-5 h-5",
    md: "w-6 h-6",
    lg: "w-7 h-7",
    xl: "w-8 h-8",
    "2xl": "w-10 h-10",
  };

  return {
    container: `${sizeMap[size]} rounded-xl flex items-center justify-center`,
    icon: iconSizeMap[size],
  };
}

// Get consistent stats display styles
export function getStatsStyles() {
  return {
    number: `text-3xl md:text-4xl font-bold`,
    label: `text-sm`,
  };
}

// ========================================
// EXPORT ALL AS NAMED EXPORTS
// ========================================
export const DESIGN_TOKENS = {
  COLORS,
  FONTS,
  TYPOGRAPHY,
  SPACING,
  CARD,
  BUTTON,
  ICON,
  BADGE,
  FORM,
  TRANSITION,
} as const;
