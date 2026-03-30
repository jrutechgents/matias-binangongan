import { Link } from "react-router";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Calendar, Heart, ArrowDown, CalendarClock, Sparkles, Clock, MapPin, Quote, BookOpen, ArrowRight, X } from "lucide-react";
import { Badge } from "../components/ui/badge";
import { Separator } from "../components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { ContentSection, getIconContainerStyles, Axe } from "../components/shared";
import { COLORS, FONTS, ICON, CARD, BADGE, BUTTON, FORM, TYPOGRAPHY, TRANSITION, SPACING } from "../components/shared";
import { useConfig } from "../lib/ConfigContext";

// ========================================
// SUB-COMPONENTS
// ========================================

// Section Header Component
function SectionHeader({
  icon: Icon,
  title,
  description,
  badge,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
  badge?: string;
}) {
  const iconContainer = getIconContainerStyles("lg");

  return (
    <div className={`text-center space-y-4 ${SPACING.sectionHeader.bottom}`}>
      <div className="flex items-center justify-center gap-4">
        <Separator className="flex-1 max-w-[120px]" style={{ background: "linear-gradient(to right, transparent, rgba(201, 168, 76, 0.3), transparent)" }} />
        <div className={`inline-flex items-center justify-center ${CARD.borderRadius.lg} relative`}
             style={{ backgroundColor: "rgba(201, 168, 76, 0.1)" }}>
          <div className="absolute inset-0 rounded-full opacity-20" style={{ backgroundColor: COLORS.gold, filter: "blur(40px)" }} />
          <Icon className={iconContainer.icon} style={{ color: COLORS.gold }} />
        </div>
        <Separator className="flex-1 max-w-[120px]" style={{ background: "linear-gradient(to right, transparent, rgba(201, 168, 76, 0.3), transparent)" }} />
      </div>
      <div className="space-y-3">
        {badge && (
          <Badge
            variant="outline"
            className="mb-2"
            style={{ borderColor: "rgba(201, 168, 76, 0.3)", color: COLORS.gold, backgroundColor: "rgba(201, 168, 76, 0.1)", fontFamily: FONTS.sans }}
          >
            {badge}
          </Badge>
        )}
        <h2 style={{ fontFamily: FONTS.serif, fontSize: TYPOGRAPHY.h2.fontSize, fontWeight: TYPOGRAPHY.h2.fontWeight, color: COLORS.dark }}>
          {title}
        </h2>
        <p className="text-base md:text-lg max-w-2xl mx-auto px-4" style={{ fontFamily: FONTS.sans, color: COLORS.muted, lineHeight: TYPOGRAPHY.body.lineHeight }}>
          {description}
        </p>
      </div>
    </div>
  );
}

// Feature Card Component
function FeatureCard({
  image,
  icon: Icon,
  title,
  description,
  linkText,
  to,
  badge,
}: {
  image: string;
  icon: React.ElementType;
  title: string;
  description: string;
  linkText: string;
  to: string;
  badge?: string;
}) {
  const iconContainer = getIconContainerStyles("md");

  return (
    <Card className={`group border-none ${CARD.shadow.lg} ${CARD.hover} overflow-hidden transition-all duration-300`}>
      <div className="relative">
        <div className={`aspect-[16/9] bg-cover bg-center transition-transform duration-200 group-hover:scale-105`}>
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
        {badge && (
          <Badge
            className="absolute top-3 right-3 border-0 text-xs"
            style={{ backgroundColor: COLORS.gold, color: COLORS.white, fontFamily: FONTS.sans }}
          >
            {badge}
          </Badge>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-semibold" style={{ fontFamily: FONTS.serif, fontSize: TYPOGRAPHY.h3.fontSize, color: COLORS.dark }}>
          {title}
        </h3>
        <p className="mt-1 text-sm" style={{ fontFamily: FONTS.sans, color: COLORS.muted, lineHeight: 1.5 }}>
          {description}
        </p>
      </div>
      <div className="px-4 pb-4" style={{ paddingTop: 0 }}>
        <Link to={to}>
          <Button
            variant="link"
            className="gap-1 px-0 h-auto"
            style={{ color: COLORS.gold, fontFamily: FONTS.sans, fontSize: TYPOGRAPHY.small.fontSize, fontWeight: 500 }}
          >
            {linkText}
            <ArrowRight className={ICON.xs} />
          </Button>
        </Link>
      </div>
    </Card>
  );
}

// Stat Item Component
// Event Card Component
function EventCard({
  date,
  dateRange,
  month,
  title,
  subtitle,
  time,
  location,
  badge,
  image,
}: {
  date: string;
  dateRange?: string;
  month: string;
  title: string;
  subtitle?: string;
  time: string;
  location: string;
  badge?: string;
  image?: string;
}) {
  return (
    <Card className={`group relative overflow-hidden ${CARD.shadow.lg} ${CARD.hover} border`} style={{ minHeight: "220px" }}>
      {/* Background Image with Dark Overlay */}
      {image && (
        <div className="absolute inset-0 z-0">
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
            style={{ backgroundImage: `url('${image}')` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/30" />
        </div>
      )}

      {/* Content */}
      <div className="relative z-10 p-5 md:p-6 flex flex-col h-full">
        {/* Date Badge - Top */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <div
              className={`flex-shrink-0 ${CARD.borderRadius.md} flex flex-col items-center justify-center shadow-lg`}
              style={{
                width: "4.5rem",
                height: "4.5rem",
                backgroundColor: COLORS.gold,
                background: "linear-gradient(135deg, #C9A84C 0%, #a08838 100%)"
              }}
            >
              <span className="text-xs font-bold uppercase tracking-wide" style={{ fontFamily: FONTS.sans, color: COLORS.white, opacity: 0.9 }}>
                {month}
              </span>
              <span className="text-xl md:text-2xl font-black leading-none" style={{ color: COLORS.white }}>
                {date}
              </span>
            </div>
            {dateRange && (
              <div className="px-2 py-1 rounded-lg" style={{ backgroundColor: "rgba(201, 168, 76, 0.2)" }}>
                <span className="text-xs font-medium" style={{ color: COLORS.gold, fontFamily: FONTS.sans }}>
                  {dateRange}
                </span>
              </div>
            )}
          </div>
          {badge && (
            <Badge variant="outline" className="shrink-0 text-xs px-2 py-1" style={{
              color: image ? COLORS.gold : COLORS.gold,
              borderColor: "rgba(201, 168, 76, 0.4)",
              backgroundColor: "rgba(201, 168, 76, 0.15)",
              fontFamily: FONTS.sans
            }}>
              {badge}
            </Badge>
          )}
        </div>

        {/* Title and Description */}
        <div className="mb-3">
          <h4 className="font-bold text-lg mb-1" style={{ fontFamily: FONTS.serif, color: image ? COLORS.white : COLORS.dark }}>
            {title}
          </h4>
          {subtitle && (
            <p className="text-sm leading-relaxed" style={{ fontFamily: FONTS.sans, color: image ? "rgba(255,255,255,0.85)" : COLORS.muted }}>
              {subtitle}
            </p>
          )}
        </div>

        {/* Time and Location */}
        <div className="mt-auto space-y-2">
          <div className="flex items-center gap-2 text-sm" style={{ color: image ? "rgba(255,255,255,0.8)" : COLORS.muted }}>
            <Clock className={ICON.sm} style={{ color: COLORS.gold }} />
            <span className="font-medium">{time}</span>
          </div>
          <div className="flex items-center gap-2 text-sm" style={{ color: image ? "rgba(255,255,255,0.8)" : COLORS.muted }}>
            <MapPin className={ICON.sm} style={{ color: COLORS.gold }} />
            <span className="truncate">{location}</span>
          </div>
        </div>
      </div>
    </Card>
  );
}

// Testimonial Card Component
function TestimonialCard({
  name,
  role,
  content,
  avatar,
}: {
  name: string;
  role: string;
  content: string;
  avatar?: string;
}) {
  return (
    <Card className={`border-none ${CARD.shadow.md} ${CARD.hover}`}
          style={{ backgroundColor: COLORS.offWhite }}>
      <CardContent className={CARD.padding.lg}>
        <div className="mb-4 opacity-20">
          <Quote className={ICON.xl} style={{ color: COLORS.gold }} />
        </div>
        <p className="leading-relaxed italic" style={{ fontFamily: FONTS.serif, color: COLORS.dark }}>
          "{content}"
        </p>
        <Separator className="mb-4" style={{ backgroundColor: "rgba(201, 168, 76, 0.1)" }} />
        <div className="flex items-center gap-3">
          <Avatar className="w-12 h-12 border-2" style={{ borderColor: COLORS.gold }}>
            {avatar ? (
              <AvatarImage src={avatar} alt={name} />
            ) : (
              <AvatarFallback
                className="font-semibold"
                style={{ backgroundColor: COLORS.gold, color: COLORS.white, fontFamily: FONTS.sans }}
              >
                {name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")
                  .toUpperCase()
                  .slice(0, 2)}
              </AvatarFallback>
            )}
          </Avatar>
          <div>
            <p className="font-semibold" style={{ fontFamily: FONTS.sans, color: COLORS.dark }}>
              {name}
            </p>
            <p className="text-sm" style={{ fontFamily: FONTS.sans, color: COLORS.muted }}>
              {role}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// ========================================
// MAIN HOME COMPONENT
// ========================================

export function Home() {
  const { config } = useConfig();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[calc(100vh-80px)] min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <div
            className="absolute inset-0 bg-cover bg-center scale-105"
            style={{
              backgroundImage: `url('${config.pageImages.heroBackground}')`,
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/85 via-black/65 to-black/75" />
        </div>

        {/* Overlay pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_2px_2px,rgba(255,255,255,0.15)_1px,transparent_0)] bg-[size:40px_40px]" />
        </div>

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center justify-center text-center text-white px-4 max-w-4xl mx-auto w-full">
          {config.hero.showIcon && (
            <div className="relative inline-block mb-4">
              <div className={`absolute inset-0 ${CARD.borderRadius.lg} scale-150`} style={{ backgroundColor: COLORS.gold, filter: "blur(60px)", opacity: 0.3 }} />
              <div className={`relative p-4 ${CARD.borderRadius.lg} bg-white/5 backdrop-blur-sm border border-white/10`}>
                <Axe className={ICON["2xl"]} style={{ color: COLORS.gold }} />
              </div>
            </div>
          )}

          <h1
            className="tracking-wide mb-4 text-center w-full"
            style={{
              fontFamily: FONTS.serif,
              fontSize: TYPOGRAPHY.hero.fontSize,
              fontWeight: TYPOGRAPHY.hero.fontWeight,
              lineHeight: TYPOGRAPHY.hero.lineHeight,
              textShadow: "0 2px 20px rgba(0,0,0,0.3)",
            }}
          >
            {config.hero.title}
          </h1>

          <p
            className="text-lg md:text-xl max-w-2xl leading-relaxed mb-12 text-center"
            style={{
              fontFamily: FONTS.sans,
              color: "rgba(250, 250, 248, 0.9)",
              textShadow: "0 1px 10px rgba(0,0,0,0.3)",
            }}
          >
            {config.hero.subtitle}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full">
            <Link to={config.about.buttonLink || "/kwento"} className="flex justify-center">
              <Button
                className="text-white shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                style={{
                  backgroundColor: COLORS.gold,
                  fontFamily: FONTS.sans,
                  padding: "0.875rem 2rem",
                  borderRadius: "0.75rem",
                  fontSize: TYPOGRAPHY.body.fontSize,
                  transition: "all 0.2s ease",
                }}
              >
                {config.about.buttonText || "Alamin ang Kwento"}
              </Button>
            </Link>
            <Link to="/community" className="flex justify-center">
              <Button
                variant="ghost"
                className="border-2 shadow-sm bg-transparent hover:bg-[#C9A84C] hover:!text-white hover:!border-[#C9A84C] hover:shadow-md"
                style={{
                  borderColor: COLORS.gold,
                  color: COLORS.gold,
                  fontFamily: FONTS.sans,
                  padding: "0.875rem 2rem",
                  borderRadius: "0.75rem",
                  fontSize: TYPOGRAPHY.body.fontSize,
                  transition: "all 0.2s ease",
                }}
              >
                Samahan ang Komunidad
              </Button>
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ArrowDown className={ICON.lg} style={{ color: "rgba(255,255,255,0.5)" }} />
        </div>
      </section>

      {/* Feature Cards Section */}
      <ContentSection backgroundColor="off-white" spacing="standard">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            icon="axe"
            title="Mga Pagkakataon na Alamin"
            description="Tuklasin ang buhay, tradisyon, at mga pagdiriwang ni San Matias Apostol"
            badge="Susi sa Kaalaman"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <FeatureCard
              image={config.pageImages.homeFeature1}
              icon={BookOpen}
              title="Ang Santo"
              description="Tuklasin ang buhay at kahalagahan ni San Matias Apostol sa ating pananampalataya"
              linkText="Basahin ang kwento"
              to="/kwento"
              badge="Sikat"
            />
            <FeatureCard
              image={config.pageImages.homeFeature2}
              icon={Sparkles}
              title="Ang Tradisyon"
              description="Mga tradisyon at pagpapahalaga na ipinasa mula henerasyon sa henerasyon"
              linkText="Tuklasin ang tradisyon"
              to="/tradisyon"
            />
            <FeatureCard
              image={config.pageImages.homeFeature3}
              icon={Calendar}
              title="Ang Fiesta"
              description="Ipagdiwang ang aming taunang pista at mga espesyal na okasyon"
              linkText="Tingnan ang schedule"
              to="/fiesta"
              badge="May 14"
            />
          </div>
        </div>
      </ContentSection>

      {/* Upcoming Events Section */}
      <ContentSection backgroundColor="white" spacing="standard">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            icon={CalendarClock}
            title="Mga Darating na Pagdiriwang"
            description="Markahan ang iyong kalendaryo at sali sa aming mga pagdiriwang"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {config.fiesta.events.slice().reverse().slice(0, 7).map((event, index) => {
              const dateMatch = event.date.match(/(\w+)\s+(\d+)/);
              const month = dateMatch ? dateMatch[1] : "Feb";
              const dateNum = dateMatch ? dateMatch[2] : event.date;
              const eventImages = [
                config.pageImages.homeEvent1,
                config.pageImages.homeEvent2,
                config.pageImages.homeEvent3,
                config.pageImages.homeEvent4,
                config.pageImages.homeEvent5,
                config.pageImages.homeEvent6,
                config.pageImages.homeEvent7,
              ];

              return (
                <EventCard
                  key={event.id}
                  date={dateNum}
                  month={month}
                  dateRange={event.time}
                  title={event.title}
                  subtitle={event.description}
                  time={event.time}
                  location={event.location}
                  badge={event.type}
                  image={eventImages[index] || config.pageImages.homeEvent1}
                />
              );
            })}
          </div>

          <div className="text-center mt-8 md:mt-10">
            <Link to="/fiesta">
              <Button
                variant="ghost"
                className="border-2 gap-2 shadow-sm bg-transparent hover:bg-[#C9A84C] hover:!text-white hover:!border-[#C9A84C] hover:shadow-md"
                style={{
                  borderColor: COLORS.gold,
                  color: COLORS.gold,
                  fontFamily: FONTS.sans,
                  padding: "0.875rem 2rem",
                  borderRadius: "0.75rem",
                  fontSize: TYPOGRAPHY.body.fontSize,
                  transition: "all 0.2s ease",
                }}
              >
                Tingnan ang buong schedule
                <ArrowRight className={ICON.sm} />
              </Button>
            </Link>
          </div>
        </div>
      </ContentSection>

      {/* Testimonials Section */}
      <ContentSection backgroundColor="cream" spacing="standard" className="relative overflow-hidden">
        {/* Decorative background */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_2px_2px,rgba(201,168,76,0.3)_1px,transparent_0)] bg-[size:40px_40px]" />
        </div>
        <div className="relative z-10">
          <SectionHeader
            icon={Heart}
            title="Mga Kwento ng Pag-asa"
            description="Mga pagsasalo ng mga kapatid sa pananampalataya"
            badge="Mga Testimonio"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <TestimonialCard
              name="Maria Santos"
              role="Miembro ng Korales"
              content="Dito sa komunidad ni San Matias, nakahanap ako ng ikalawang pamilya. Ang bawat Misa aming pinagsasaluhan ay di lamang pagdiriwang kundi pagbabago ng buhay."
            />
            <TestimonialCard
              name="Jose Reyes"
              role="Ministro ng Komunidad"
              content="Ang paglilingkod kay San Matias ay nagbigay sa akin ng mas malalim na kahulugan ng pananampalataya. Ang bawat araw ay pagkakataon na magmahal at maglingkod."
            />
            <TestimonialCard
              name="Ana Cruz"
              role="Katutubong Binangonan"
              content="Mula pagkabata, dako ako sa paa ni San Matias. Ang aming mga tradisyon ay nagpapatibay ng ating pagka-Filipino at Katoliko."
            />
          </div>
        </div>
      </ContentSection>

      {/* Call to Action Section */}
      <ContentSection backgroundColor="white" spacing="spacious">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center mb-6">
            <Badge
              style={{ backgroundColor: "rgba(201, 168, 76, 0.1)", color: COLORS.gold, borderColor: "rgba(201, 168, 76, 0.3)", fontFamily: FONTS.sans }}
            >
              Handa kang Makilala?
            </Badge>
          </div>

          <h2 className="mb-6" style={{ fontFamily: FONTS.serif, fontSize: TYPOGRAPHY.h1.fontSize, color: COLORS.dark, fontWeight: TYPOGRAPHY.h1.fontWeight }}>
            Sumali sa Aming Komunidad
          </h2>

          <p className="text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed" style={{ fontFamily: FONTS.sans, color: COLORS.muted }}>
            Maging bahagi ng isang pamilya na nakatuon sa pananampalataya at paglilingkod kay San Matias Apostol
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/community">
              <Button
                className={`text-white shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200`}
                style={{
                  backgroundColor: COLORS.gold,
                  fontFamily: FONTS.sans,
                  padding: "1rem 2.5rem",
                  borderRadius: "0.75rem",
                  fontSize: TYPOGRAPHY.body.fontSize,
                }}
              >
                Makipag-ugnayan
              </Button>
            </Link>
            <Link to="/panalangin">
              <Button
                variant="ghost"
                className="border-2 shadow-sm bg-transparent hover:bg-[#C9A84C] hover:!text-white hover:!border-[#C9A84C] hover:shadow-md"
                style={{
                  borderColor: COLORS.gold,
                  color: COLORS.gold,
                  fontFamily: FONTS.sans,
                  padding: "1rem 2.5rem",
                  borderRadius: "0.75rem",
                  fontSize: TYPOGRAPHY.body.fontSize,
                  transition: "all 0.2s ease",
                }}
              >
                Mag-donate
              </Button>
            </Link>
          </div>
        </div>
      </ContentSection>

      {/* Newsletter Section */}
      <ContentSection backgroundColor="off-white" spacing="relaxed" className="border-t" style={{ borderColor: "rgba(201, 168, 76, 0.1)" }}>
        <div className="max-w-3xl mx-auto text-center">
          <h3 className="mb-3" style={{ fontFamily: FONTS.serif, fontSize: TYPOGRAPHY.h3.fontSize, color: COLORS.dark, fontWeight: TYPOGRAPHY.h3.fontWeight }}>
            Makakuha ng Mga Update
          </h3>
          <p className="text-sm mb-6" style={{ fontFamily: FONTS.sans, color: COLORS.muted }}>
            Sumali sa aming newsletter para sa mga update sa mga actividades ng komunidad
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Iyong email"
              className={`flex-1 ${FORM.input.padding} ${FORM.input.borderRadius} ${FORM.input.border} focus:outline-none ${FORM.input.focusRing} ${FORM.input.transition}`}
              style={{ fontFamily: FONTS.sans, borderColor: "rgba(201, 168, 76, 0.2)" }}
            />
            <Button className="transition-all duration-200" style={{ backgroundColor: COLORS.gold, fontFamily: FONTS.sans, borderRadius: "0.75rem" }}>
              Sumali
            </Button>
          </div>
        </div>
      </ContentSection>
    </div>
  );
}
