import { ReactNode } from "react";
import { Button } from "../ui/button";
import { cn } from "../ui/utils";

// ========================================
// DESIGN CONSTANTS
// ========================================
const COLORS = {
  gold: "#C9A84C",
};

const FONTS = {
  sans: "var(--font-sans)",
};

// ========================================
// FILTER TAB ITEM TYPE
// ========================================
export interface FilterTab {
  value: string;
  label: string;
  icon?: ReactNode;
  count?: number;
}

// ========================================
// FILTER TABS COMPONENT
// ========================================
interface FilterTabsProps {
  tabs: FilterTab[];
  activeValue: string;
  onChange: (value: string) => void;
  variant?: "buttons" | "pills" | "underline";
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function FilterTabs({
  tabs,
  activeValue,
  onChange,
  variant = "buttons",
  size = "md",
  className,
}: FilterTabsProps) {
  const sizeClasses = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2 text-base",
    lg: "px-6 py-3 text-lg",
  };

  const isButtonVariant = variant === "buttons";

  return (
    <div
      className={cn(
        "flex flex-wrap gap-2 md:gap-3",
        variant === "underline" && "border-b border-gray-200",
        className
      )}
    >
      {tabs.map((tab) => {
        const isActive = activeValue === tab.value;

        if (variant === "underline") {
          return (
            <button
              key={tab.value}
              onClick={() => onChange(tab.value)}
              className={cn(
                "flex items-center gap-2 px-1 pb-3 transition-colors relative",
                isActive ? "text-[#C9A84C]" : "text-[#717182] hover:text-[#1C1C1E]"
              )}
              style={{ fontFamily: FONTS.sans }}
            >
              {tab.icon && <span className="w-4 h-4">{tab.icon}</span>}
              <span className={sizeClasses[size]}>{tab.label}</span>
              {tab.count !== undefined && (
                <span className="text-xs opacity-60">({tab.count})</span>
              )}
              {isActive && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#C9A84C] rounded-full" />
              )}
            </button>
          );
        }

        return (
          <Button
            key={tab.value}
            onClick={() => onChange(tab.value)}
            className={cn(
              "flex items-center gap-2 transition-all duration-200",
              sizeClasses[size],
              isActive && "shadow-md",
              !isActive && "hover:bg-[#C9A84C] hover:text-white hover:border-[#C9A84C]"
            )}
            style={
              isActive
                ? {
                    backgroundColor: COLORS.gold,
                    color: "white",
                    borderColor: COLORS.gold,
                    fontFamily: FONTS.sans,
                  }
                : {
                    backgroundColor: "transparent",
                    borderColor: COLORS.gold,
                    color: COLORS.gold,
                    fontFamily: FONTS.sans,
                  }
            }
            variant={isActive ? "default" : "outline"}
          >
            {tab.icon && <span className="w-4 h-4">{tab.icon}</span>}
            <span>{tab.label}</span>
            {tab.count !== undefined && (
              <span className={cn("text-xs", isActive ? "opacity-80" : "opacity-60")}>
                {tab.count}
              </span>
            )}
          </Button>
        );
      })}
    </div>
  );
}

// ========================================
// CATEGORY PILLS (for Gallery, Community)
// ========================================
interface CategoryPillsProps {
  categories: FilterTab[];
  activeCategory: string;
  onCategoryChange: (category: string) => void;
  colorVariant?: "gold" | "multicolor";
  className?: string;
}

// Category color mapping for multicolor variant
const CATEGORY_COLORS: Record<string, string> = {
  testimony: "#C9A84C",
  thanks: "#4CAF50",
  intention: "#2196F3",
  prayer: "#9C27B0",
  general: "#607D8B",
};

export function CategoryPills({
  categories,
  activeCategory,
  onCategoryChange,
  colorVariant = "gold",
  className,
}: CategoryPillsProps) {
  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {categories.map((category) => {
        const isActive = activeCategory === category.value;
        const bgColor = colorVariant === "multicolor" ? CATEGORY_COLORS[category.value] || COLORS.gold : COLORS.gold;

        return (
          <button
            key={category.value}
            onClick={() => onCategoryChange(category.value)}
            className={cn(
              "inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200",
              isActive ? "text-white shadow-md" : "bg-white text-[#C9A84C] border border-[#C9A84C]/30 hover:border-[#C9A84C]"
            )}
            style={
              isActive
                ? { backgroundColor: bgColor, fontFamily: FONTS.sans }
                : { fontFamily: FONTS.sans }
            }
          >
            {category.icon && <span className="w-4 h-4">{category.icon}</span>}
            <span>{category.label}</span>
            {category.count !== undefined && (
              <span
                className={cn(
                  "px-2 py-0.5 rounded-full text-xs",
                  isActive ? "bg-white/20" : "bg-[#C9A84C]/10"
                )}
              >
                {category.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
