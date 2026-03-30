import { ReactElement } from "react";
import { Card, CardContent } from "../ui/card";
import { cn } from "../ui/utils";

// ========================================
// DESIGN CONSTANTS
// ========================================
const COLORS = {
  gold: "#C9A84C",
  dark: "#1C1C1E",
  muted: "#717182",
};

const FONTS = {
  serif: "var(--font-serif)",
  sans: "var(--font-sans)",
};

// ========================================
// TIMELINE ITEM TYPES
// ========================================
export interface TimelineItem {
  year: string;
  event: string;
  description?: string;
  icon?: ReactElement;
}

// ========================================
// TIMELINE COMPONENTS
// ========================================
interface TimelineProps {
  items: TimelineItem[];
  variant?: "center" | "left" | "right";
  className?: string;
}

export function Timeline({ items, variant = "center", className }: TimelineProps) {
  if (variant === "center") {
    return <CenterTimeline items={items} className={className} />;
  }
  if (variant === "right") {
    return <SideTimeline items={items} align="right" className={className} />;
  }
  return <SideTimeline items={items} align="left" className={className} />;
}

// Center Timeline (Alternating)
function CenterTimeline({ items, className }: { items: TimelineItem[]; className?: string }) {
  return (
    <div className={cn("relative", className)}>
      {/* Vertical Line */}
      <div className="absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2 bg-gradient-to-b from-[#C9A84C]/50 via-[#C9A84C] to-[#C9A84C]/50" />

      {/* Timeline Items */}
      <div className="space-y-8 md:space-y-10">
        {items.map((item, index) => (
          <div
            key={index}
            className={cn(
              "flex items-center gap-4 md:gap-8",
              index % 2 === 0 ? "flex-row" : "flex-row-reverse"
            )}
          >
            {/* Content Card */}
            <div className={cn("flex-1", index % 2 === 0 ? "text-right" : "text-left")}>
              <Card className="inline-block shadow-md hover:shadow-lg transition-shadow border-l-4 group">
                <CardContent className="p-5 md:p-6">
                  {item.icon && (
                    <div className="mb-3 opacity-60 group-hover:opacity-100 transition-opacity">
                      {item.icon}
                    </div>
                  )}
                  <div
                    className="font-semibold mb-2 text-sm md:text-base"
                    style={{ fontFamily: FONTS.serif, color: COLORS.gold }}
                  >
                    {item.year}
                  </div>
                  <p
                    className="text-sm md:text-base"
                    style={{ fontFamily: FONTS.sans, color: COLORS.dark }}
                  >
                    {item.event}
                  </p>
                  {item.description && (
                    <p
                      className="text-sm mt-2 leading-relaxed"
                      style={{ fontFamily: FONTS.sans, color: COLORS.muted }}
                    >
                      {item.description}
                    </p>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Center Dot */}
            <div className="relative z-10 flex-shrink-0">
              <div
                className="w-4 h-4 rounded-full border-4 border-white shadow-md"
                style={{ backgroundColor: COLORS.gold }}
              />
              {/* Pulse effect */}
              <div className="absolute inset-0 rounded-full animate-ping opacity-20" style={{ backgroundColor: COLORS.gold }} />
            </div>

            {/* Empty Space for alternating layout */}
            <div className="flex-1 hidden md:block" />
          </div>
        ))}
      </div>
    </div>
  );
}

// Side Timeline (Left or Right aligned)
function SideTimeline({
  items,
  align,
  className,
}: {
  items: TimelineItem[];
  align: "left" | "right";
  className?: string;
}) {
  return (
    <div className={cn("relative", className)}>
      {/* Vertical Line */}
      <div
        className={cn(
          "absolute top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#C9A84C]/50 via-[#C9A84C] to-[#C9A84C]/50",
          align === "left" ? "left-8 md:left-12" : "right-8 md:right-12"
        )}
      />

      {/* Timeline Items */}
      <div className={cn("space-y-6 md:space-y-8", align === "left" ? "pl-16 md:pl-20" : "pr-16 md:pr-20")}>
        {items.map((item, index) => (
          <div key={index} className="relative group">
            {/* Dot */}
            <div
              className={cn(
                "absolute top-4 w-4 h-4 rounded-full border-4 border-white shadow-md z-10",
                align === "left" ? "-left-[3.25rem] md:-left-[4.25rem]" : "-right-[3.25rem] md:-right-[4.25rem]"
              )}
              style={{ backgroundColor: COLORS.gold }}
            />

            {/* Content */}
            <Card className="shadow-md hover:shadow-lg transition-shadow border-l-4 ml-4">
              <CardContent className="p-5 md:p-6">
                <div className="flex items-start gap-4">
                  <div className="flex-1">
                    <div
                      className="font-semibold mb-2 text-sm md:text-base"
                      style={{ fontFamily: FONTS.serif, color: COLORS.gold }}
                    >
                      {item.year}
                    </div>
                    <p
                      className="text-base md:text-lg mb-1"
                      style={{ fontFamily: FONTS.serif, color: COLORS.dark }}
                    >
                      {item.event}
                    </p>
                    {item.description && (
                      <p
                        className="text-sm leading-relaxed mt-2"
                        style={{ fontFamily: FONTS.sans, color: COLORS.muted }}
                      >
                        {item.description}
                      </p>
                    )}
                  </div>
                  {item.icon && (
                    <div className="flex-shrink-0 opacity-60 group-hover:opacity-100 transition-opacity">
                      {item.icon}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
}

// ========================================
// HORIZONTAL TIMELINE
// ========================================
interface HorizontalTimelineProps {
  items: TimelineItem[];
  activeIndex?: number;
  onItemClick?: (index: number) => void;
  className?: string;
}

export function HorizontalTimeline({
  items,
  activeIndex = 0,
  onItemClick,
  className,
}: HorizontalTimelineProps) {
  return (
    <div className={cn("relative", className)}>
      {/* Progress Line */}
      <div className="absolute top-1/2 left-0 right-0 h-0.5 -translate-y-1/2 bg-gray-200 rounded-full">
        <div
          className="h-full bg-gradient-to-r from-[#C9A84C] to-[#C9A84C] rounded-full transition-all duration-500"
          style={{ width: `${((activeIndex + 1) / items.length) * 100}%` }}
        />
      </div>

      {/* Timeline Items */}
      <div className="flex justify-between items-center relative">
        {items.map((item, index) => (
          <button
            key={index}
            onClick={() => onItemClick?.(index)}
            className="group relative flex flex-col items-center gap-3"
            aria-label={`View ${item.event}`}
          >
            {/* Dot */}
            <div
              className={cn(
                "w-10 h-10 md:w-12 md:h-12 rounded-full border-4 border-white shadow-md transition-all duration-300 flex items-center justify-center",
                index <= activeIndex ? "bg-[#C9A84C]" : "bg-white"
              )}
            >
              {index <= activeIndex && (
                <span
                  className="text-white font-semibold text-sm"
                  style={{ fontFamily: FONTS.sans }}
                >
                  {index + 1}
                </span>
              )}
            </div>

            {/* Label */}
            <div
              className={cn(
                "absolute top-full mt-2 text-center transition-all duration-300",
                index === activeIndex ? "opacity-100" : "opacity-60 group-hover:opacity-100"
              )}
            >
              <div
                className="text-xs md:text-sm font-medium"
                style={{ fontFamily: FONTS.sans, color: COLORS.dark }}
              >
                {item.year}
              </div>
              <div
                className="hidden md:block text-xs mt-1 max-w-[100px] truncate"
                style={{ fontFamily: FONTS.sans, color: COLORS.muted }}
              >
                {item.event}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

// ========================================
// VERTICAL EVENT TIMELINE (for Fiesta page)
// ========================================
interface EventTimelineItem {
  day: string;
  time: string;
  event: string;
  description: string;
  location: string;
  completed?: boolean;
}

interface EventTimelineProps {
  events: EventTimelineItem[];
  className?: string;
}

export function EventTimeline({ events, className }: EventTimelineProps) {
  return (
    <div className={cn("space-y-4 md:space-y-6", className)}>
      {events.map((event, index) => (
        <Card
          key={index}
          className={cn(
            "shadow-md hover:shadow-lg transition-all duration-300 border-l-4",
            event.completed ? "opacity-75" : ""
          )}
          style={{ borderLeftColor: event.completed ? "#22c55e" : COLORS.gold }}
        >
          <div className="p-4 md:p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-3">
              {/* Day Badge */}
              <div
                className={cn(
                  "inline-flex px-3 py-1 rounded-full text-sm font-medium w-fit",
                  event.completed
                    ? "bg-green-100 text-green-700"
                    : "text-white"
                )}
                style={
                  !event.completed
                    ? { backgroundColor: COLORS.gold, fontFamily: FONTS.sans }
                    : { fontFamily: FONTS.sans }
                }
              >
                {event.completed && <span className="mr-1">✓</span>}
                {event.day}
              </div>

              {/* Time and Location */}
              <div className="flex items-center gap-4 text-sm" style={{ color: COLORS.muted, fontFamily: FONTS.sans }}>
                <div className="flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>{event.time}</span>
                </div>
                <div className="flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>{event.location}</span>
                </div>
              </div>
            </div>

            {/* Event Title and Description */}
            <h3
              className="text-lg md:text-xl font-semibold mb-2"
              style={{ fontFamily: FONTS.serif, color: COLORS.dark }}
            >
              {event.event}
            </h3>
            <p
              className="text-sm leading-relaxed"
              style={{ fontFamily: FONTS.sans, color: COLORS.muted }}
            >
              {event.description}
            </p>
          </div>
        </Card>
      ))}
    </div>
  );
}
