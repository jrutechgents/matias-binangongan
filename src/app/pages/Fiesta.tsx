import { useState, useEffect } from "react";
import { PageHero, ContentSection, EventTimeline } from "../components/shared";
import { Card, CardContent } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Calendar, Clock, CalendarDays } from "lucide-react";
import { COLORS, FONTS, ICON, CARD, BADGE, TYPOGRAPHY } from "../components/shared";
import { useConfig } from "../lib/ConfigContext";

interface UpcomingEvent {
  date: string;
  title: string;
  time: string;
  type: string;
}

// ========================================
// COUNTDOWN TIMER COMPONENT
// ========================================
interface CountdownTimerProps {
  targetDate: Date;
}

function CountdownTimer({ targetDate }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = targetDate.getTime() - new Date().getTime();

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  const timeUnits = [
    { label: "Araw", value: timeLeft.days },
    { label: "Oras", value: timeLeft.hours },
    { label: "Minuto", value: timeLeft.minutes },
    { label: "Segundo", value: timeLeft.seconds },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {timeUnits.map((unit) => (
        <Card key={unit.label} className={`${CARD.shadow.lg} border-none duration-300`} style={{ transition: "box-shadow 0.3s ease" }}>
          <CardContent className={CARD.padding.md}>
            <div
              className="mb-2"
              style={{
                fontFamily: FONTS.serif,
                fontSize: TYPOGRAPHY.h1.fontSize,
                fontWeight: "600",
                color: COLORS.gold,
              }}
            >
              {String(unit.value).padStart(2, "0")}
            </div>
            <div style={{ fontFamily: FONTS.sans, color: COLORS.dark }}>
              {unit.label}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

// ========================================
// UPCOMING EVENT CARD COMPONENT
// ========================================
interface EventCardProps {
  event: UpcomingEvent;
}

function EventCard({ event }: EventCardProps) {
  const [month, day] = event.date.split(" ");

  return (
    <div className={`flex items-center gap-4 md:gap-6 ${CARD.padding.md} ${CARD.borderRadius.md} ${CARD.shadow.md} duration-300`}
         style={{ backgroundColor: COLORS.white, transition: "all 0.3s ease" }}>
      <div
        className="flex-shrink-0 rounded-xl flex flex-col items-center justify-center"
        style={{ width: "4rem", height: "4rem", backgroundColor: COLORS.gold }}
      >
        <div className="text-xs md:text-sm font-medium" style={{ fontFamily: FONTS.sans, color: COLORS.white }}>
          {month}
        </div>
        <div className="text-lg md:text-xl font-semibold leading-none" style={{ fontFamily: FONTS.serif, color: COLORS.white }}>
          {day}
        </div>
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="font-medium mb-1 truncate" style={{ fontFamily: FONTS.serif, color: COLORS.dark }}>
          {event.title}
        </h3>
        <div className="flex items-center gap-3 text-sm" style={{ color: COLORS.muted }}>
          <div className="flex items-center gap-1">
            <Clock className={ICON.sm} />
            <span style={{ fontFamily: FONTS.sans }}>{event.time}</span>
          </div>
          <Badge
            variant="outline"
            style={{ borderColor: `${COLORS.gold}50`, color: COLORS.gold, fontFamily: FONTS.sans }}
          >
            {event.type}
          </Badge>
        </div>
      </div>
      <Button
        variant="ghost"
        className="flex-shrink-0 border-2 shadow-sm bg-transparent hover:bg-[#C9A84C] hover:!text-white hover:!border-[#C9A84C] hover:shadow-md"
        style={{
          borderColor: COLORS.gold,
          color: COLORS.gold,
          fontFamily: FONTS.sans,
          borderRadius: "0.75rem",
          transition: "all 0.2s ease",
        }}
      >
        <CalendarDays className={ICON.sm} style={{ marginRight: "0.5rem" }} />
        <span className="hidden sm:inline">I-save</span>
        <span className="sm:hidden">Save</span>
      </Button>
    </div>
  );
}

// ========================================
// MAIN FIESTA PAGE COMPONENT
// ========================================
export function Fiesta() {
  const { config } = useConfig();
  const feastDay = new Date(config.fiesta.date + "T00:00:00");

  // Create upcoming events from config
  const upcomingEvents: UpcomingEvent[] = config.fiesta.events.map(event => ({
    date: event.date,
    title: event.title,
    time: event.time,
    type: event.type,
  }));

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <PageHero
        title="Fiesta at Mga Kaganapan"
        subtitle="Ipagdiwang ang pananampalataya kasama ang komunidad"
        backgroundImage={config.pageImages.fiestaHero}
        icon="axe"
        height="lg"
        overlayOpacity="medium"
      />

      {/* Countdown Timer */}
      {config.fiesta.showCountdown && (
        <ContentSection backgroundColor="cream" spacing="standard">
          <div className="max-w-4xl mx-auto text-center">
            <h2
              className="mb-3"
              style={{
                fontFamily: FONTS.serif,
                fontSize: TYPOGRAPHY.h2.fontSize,
                color: COLORS.dark,
              }}
            >
              {config.fiesta.countdownTitle}
            </h2>
            <p className="mb-8 text-lg" style={{ fontFamily: FONTS.sans, color: COLORS.dark }}>
              {config.fiesta.date} - Araw ni San Matias Apostol
            </p>
            <CountdownTimer targetDate={feastDay} />
          </div>
        </ContentSection>
      )}

      {/* Full Program Timeline */}
      <ContentSection backgroundColor="white" spacing="standard">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8 md:mb-10">
            <h2
              className="mb-3"
              style={{
                fontFamily: FONTS.serif,
                fontSize: TYPOGRAPHY.h1.fontSize,
                color: COLORS.dark,
              }}
            >
              Programa ng Fiesta {config.fiesta.year}
            </h2>
            <p style={{ fontFamily: FONTS.sans, color: COLORS.muted }}>
              Mga gawain sa buwan ng Pebrero
            </p>
          </div>
          <EventTimeline events={config.fiesta.events.map(e => ({
            day: `${e.date} - ${e.time}`,
            time: e.time,
            event: e.title,
            location: e.location,
            description: e.description,
            completed: false,
          }))} />
        </div>
      </ContentSection>

      {/* Upcoming Events */}
      <ContentSection backgroundColor="cream" spacing="standard">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8 md:mb-10">
            <h2
              className="mb-3"
              style={{
                fontFamily: FONTS.serif,
                fontSize: TYPOGRAPHY.h1.fontSize,
                color: COLORS.dark,
              }}
            >
              Paparating na Mga Kaganapan
            </h2>
            <p style={{ fontFamily: FONTS.sans, color: COLORS.muted }}>
              I-save ang mga mahalagang petsa
            </p>
          </div>
          <div className="space-y-4">
            {upcomingEvents.map((event, index) => (
              <EventCard key={index} event={event} />
            ))}
          </div>
        </div>
      </ContentSection>

      {/* Call to Action */}
      <ContentSection backgroundColor="gold-light" spacing="standard">
        <div className="max-w-3xl mx-auto text-center">
          <div className="flex justify-center mb-6">
            <Calendar className={ICON["4xl"]} style={{ color: COLORS.gold }} />
          </div>
          <h2
            className="mb-4"
            style={{
              fontFamily: FONTS.serif,
              fontSize: TYPOGRAPHY.h2.fontSize,
              color: COLORS.dark,
            }}
          >
            Makisama sa Aming Paghahanda
          </h2>
          <p className="mb-8 text-lg" style={{ fontFamily: FONTS.sans, color: COLORS.muted }}>
            Kung nais mong maging bahagi ng paghahanda para sa kapistahan, makipag-ugnayan sa amin.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              className="text-white shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              style={{ backgroundColor: COLORS.gold, fontFamily: FONTS.sans, transition: "all 0.2s ease" }}
            >
              Makipag-ugnayan
            </Button>
            <Button
              variant="ghost"
              className="border-2 shadow-sm bg-transparent hover:bg-[#C9A84C] hover:!text-white hover:!border-[#C9A84C] hover:shadow-md"
              style={{
                borderColor: COLORS.gold,
                color: COLORS.gold,
                fontFamily: FONTS.sans,
                transition: "all 0.2s ease",
              }}
            >
              Tingnan ang Detalye
            </Button>
          </div>
        </div>
      </ContentSection>
    </div>
  );
}
