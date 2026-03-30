import { Link } from "react-router";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Cross, Flame, Heart, Users, Church, Sparkles, ArrowRight, CalendarDays, HandMetal } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../components/ui/accordion";
import { Badge } from "../components/ui/badge";
import { PageHero, ContentSection, SectionHeader } from "../components/shared";
import { COLORS, FONTS, ICON, CARD, BADGE, TYPOGRAPHY } from "../components/shared";
import { useConfig } from "../lib/ConfigContext";
import type { TraditionConfig } from "../lib/config";

// Tradition Card Component
function TraditionCard({
  tradition,
  index,
}: {
  tradition: TraditionConfig;
  index: number;
}) {
  const iconMap = [Cross, Flame, Heart, Users, Sparkles, HandMetal, CalendarDays, Church];
  const IconComponent = iconMap[index % iconMap.length];

  return (
    <Card className={`${CARD.shadow.lg} ${CARD.hover} border-none group`}>
      <CardContent className={CARD.padding.lg}>
        <div
          className="rounded-xl flex items-center justify-center mb-4 duration-300 group-hover:scale-110"
          style={{ backgroundColor: COLORS.gold, width: "3.5rem", height: "3.5rem", transition: "transform 0.3s ease" }}
        >
          <IconComponent className={ICON.xl} style={{ color: COLORS.white }} />
        </div>
        <h3 className="mb-3" style={{ fontFamily: FONTS.serif, fontSize: TYPOGRAPHY.h3.fontSize, color: COLORS.dark }}>
          {tradition.title}
        </h3>
        <p className="mb-4 text-sm leading-relaxed" style={{ fontFamily: FONTS.sans, color: COLORS.muted }}>
          {tradition.shortDescription}
        </p>
        <div className="flex flex-wrap gap-2">
          {tradition.highlights.map((highlight, idx) => (
            <Badge
              key={idx}
              variant="outline"
              style={{ borderColor: `${COLORS.gold}30`, color: COLORS.gold, fontFamily: FONTS.sans }}
            >
              {highlight}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

// ========================================
// MAIN PAGE COMPONENT
// ========================================
export function Tradisyon() {
  const { config } = useConfig();

  const iconMap = [Cross, Flame, Heart, Users, Sparkles, HandMetal, CalendarDays, Church];

  const getIconForTradition = (index: number) => iconMap[index % iconMap.length];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <PageHero
        title="Mga Tradisyon at Pagpapahalaga"
        subtitle="Mga paggunita na ipinasa mula henerasyon sa henerasyon"
        backgroundImage={config.pageImages.tradisyonHero}
        icon="axe"
        height="lg"
      />

      {/* Introduction */}
      <ContentSection backgroundColor="white" spacing="standard">
        <SectionHeader
          icon="sparkles"
          title="Ang ating mga Tradisyon"
          description="Mga gawi at pagpapahalaga na ipinasa mula sa mga ninuno patungo sa mga susunod na henerasyon"
          align="center"
          badge="Pamana"
        />

        {/* Traditions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {config.traditions.map((tradition, index) => (
            <TraditionCard key={tradition.id} tradition={tradition} index={index} />
          ))}
        </div>
      </ContentSection>

      {/* Detailed Traditions Accordion */}
      <ContentSection backgroundColor="cream" spacing="spacious">
        <SectionHeader
          icon="flame"
          title="Mga Detalye ng Tradisyon"
          description="Malalaman pa ang ibang detalye tungkol sa bawat tradisyon"
          align="center"
        />

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {config.traditions.map((tradition, index) => {
              const IconComponent = getIconForTradition(index);
              return (
                <AccordionItem
                  key={tradition.id}
                  value={tradition.id}
                  className="border rounded-xl overflow-hidden"
                  style={{ borderColor: `${COLORS.gold}20`, backgroundColor: COLORS.white }}
                >
                  <AccordionTrigger className="py-4 px-6 hover:no-underline duration-200" style={{ transition: "all 0.2s ease" }}>
                    <div className="flex items-center gap-4">
                      <div
                        className="flex-shrink-0 rounded-lg flex items-center justify-center"
                        style={{ backgroundColor: `${COLORS.gold}20`, width: "2.5rem", height: "2.5rem" }}
                      >
                        <IconComponent className={ICON.lg} style={{ color: COLORS.gold }} />
                      </div>
                      <span className="text-left" style={{ fontFamily: FONTS.serif, color: COLORS.dark }}>
                        {tradition.title}
                      </span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-6 pt-0">
                    <div className="pt-4 space-y-4">
                      <p className="leading-relaxed" style={{ fontFamily: FONTS.sans, color: COLORS.muted }}>
                        {tradition.content}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {tradition.highlights.map((highlight, idx) => (
                          <Badge
                            key={idx}
                            style={{ backgroundColor: `${COLORS.gold}20`, color: COLORS.gold, fontFamily: FONTS.sans }}
                          >
                            {highlight}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>
        </div>
      </ContentSection>

      {/* Photo Gallery Strip */}
      <ContentSection backgroundColor="white" spacing="standard">
        <SectionHeader title="Mga Sandali mula sa Aming Tradisyon" align="center" />

        {/* Horizontal Scroll Gallery */}
        <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory -mx-4 px-4 md:mx-0 md:px-0 scrollbar-hide">
          {[
            { name: "Prusisyon", img: config.pageImages.tradisyonGallery1 },
            { name: "Nobena", img: config.pageImages.tradisyonGallery2 },
            { name: "Pagpapalot", img: config.pageImages.tradisyonGallery3 },
            { name: "Paghahanda", img: config.pageImages.tradisyonGallery4 },
            { name: "Misa Mayor", img: config.pageImages.tradisyonGallery5 },
          ].map((item, idx) => (
            <div
              key={idx}
              className="flex-shrink-0 rounded-xl shadow-lg snap-center overflow-hidden relative"
              style={{ width: "18rem", height: "14rem" }}
            >
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url('${item.img}')`, backgroundColor: "#2c2c2e" }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              <div className="absolute inset-0 flex items-end p-4">
                <span className="text-white text-base font-semibold" style={{ fontFamily: FONTS.sans }}>
                  {item.name}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Gallery Link */}
        <div className="text-center mt-8">
          <Link to="/gallery">
            <Button
              size="lg"
              className="text-white shadow-md hover:shadow-lg"
              style={{ backgroundColor: COLORS.gold, fontFamily: FONTS.sans, transition: "all 0.3s ease" }}
            >
              Tingnan ang Buong Gallery
              <ArrowRight className={ICON.sm} style={{ marginLeft: "0.5rem" }} />
            </Button>
          </Link>
        </div>
      </ContentSection>

      {/* Heritage Stats */}
      <ContentSection backgroundColor="cream" spacing="relaxed">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 text-center">
          <div className="space-y-2">
            <div className="text-3xl md:text-4xl font-bold" style={{ fontFamily: FONTS.serif, color: COLORS.gold }}>
              6
            </div>
            <div className="text-sm" style={{ fontFamily: FONTS.sans, color: COLORS.muted }}>
              Mga Tradisyon
            </div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl md:text-4xl font-bold" style={{ fontFamily: FONTS.serif, color: COLORS.gold }}>
              70+
            </div>
            <div className="text-sm" style={{ fontFamily: FONTS.sans, color: COLORS.muted }}>
              Mga Taon
            </div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl md:text-4xl font-bold" style={{ fontFamily: FONTS.serif, color: COLORS.gold }}>
              4
            </div>
            <div className="text-sm" style={{ fontFamily: FONTS.sans, color: COLORS.muted }}>
              Henerasyon
            </div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl md:text-4xl font-bold" style={{ fontFamily: FONTS.serif, color: COLORS.gold }}>
              100+
            </div>
            <div className="text-sm" style={{ fontFamily: FONTS.sans, color: COLORS.muted }}>
              Deboto
            </div>
          </div>
        </div>
      </ContentSection>

      {/* Call to Action */}
      <ContentSection backgroundColor="gold-light" spacing="spacious">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center justify-center rounded-full mb-8 relative" style={{ width: "5rem", height: "5rem" }}>
            <div className="absolute inset-0 rounded-full animate-pulse" style={{ backgroundColor: COLORS.gold, filter: "blur(30px)", opacity: 0.2 }} />
            <div className="relative rounded-full flex items-center justify-center" style={{ width: "5rem", height: "5rem", backgroundColor: `${COLORS.gold}10` }}>
              <Flame className={ICON["3xl"]} style={{ color: COLORS.gold }} />
            </div>
          </div>

          <h2
            className="mb-6"
            style={{
              fontFamily: FONTS.serif,
              fontSize: TYPOGRAPHY.h1.fontSize,
              color: COLORS.dark,
              fontWeight: TYPOGRAPHY.h1.fontWeight,
            }}
          >
            Maging Bahagi ng Tradisyon
          </h2>

          <p
            className="mb-10 text-lg max-w-2xl mx-auto leading-relaxed"
            style={{ fontFamily: FONTS.sans, color: COLORS.muted }}
          >
            Halika at sumali sa amin sa pagdiriwang ng aming pananampalataya at kultura. Maging bahagi ng
            aming komunidad at ipagpatuloy ang mga tradisyon.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/fiesta">
              <Button
                size="lg"
                className="text-white shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                style={{ backgroundColor: COLORS.gold, fontFamily: FONTS.sans, transition: "all 0.2s ease" }}
              >
                Tingnan ang Susunod na Fiesta
              </Button>
            </Link>
            <Link to="/community">
              <Button
                variant="ghost"
                size="lg"
                className="border-2 shadow-sm bg-transparent hover:bg-[#C9A84C] hover:!text-white hover:!border-[#C9A84C] hover:shadow-md"
                style={{
                  borderColor: COLORS.gold,
                  color: COLORS.gold,
                  fontFamily: FONTS.sans,
                  transition: "all 0.2s ease",
                }}
              >
                Sumali sa Komunidad
              </Button>
            </Link>
          </div>
        </div>
      </ContentSection>
    </div>
  );
}
