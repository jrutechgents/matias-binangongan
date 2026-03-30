import { Card, CardContent } from "../components/ui/card";
import { Cross, Heart, Users, BookOpen, ScrollText, Calendar, Sparkles } from "lucide-react";
import { PageHero, ContentSection, SectionHeader, Timeline, type TimelineItem } from "../components/shared";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../components/ui/accordion";
import { COLORS, FONTS, ICON, CARD, TYPOGRAPHY } from "../components/shared";
import { useConfig } from "../lib/ConfigContext";

// ========================================
// TIMELINE DATA - Life of San Matias
// ========================================
const lifeTimeline: TimelineItem[] = [
  {
    year: "30 AD",
    event: "Pinili bilang ika-12 apostol",
    description: "Pagkamatay ni Judas Iscariot, pinili si San Matias upang mapunan ang puwesto sa labindalawang apostol.",
  },
  {
    year: "34 AD",
    event: "Nagsimulang magturo ng Ebanghelyo",
    description: "Siya ay nagsimulang mangaral at magturo ng mabuting balita sa Judea at mga kalapit na lugar.",
  },
  {
    year: "50 AD",
    event: "Misyon sa Ethiopia",
    description: "Naglakbay siya sa Ethiopia at iba pang lugar upang ikampanalig ang mga tao.",
  },
  {
    year: "80 AD",
    event: "Martirio para sa pananampalataya",
    description: "Namatay siya bilang martir, nagbuwis ng buhay para sa kanyang pananampalataya kay Hesus.",
  },
];

// ========================================
// PAMILYA CEÑIDOZA STORY DATA
// ========================================
const familyStory = [
  {
    id: "story-1",
    year: "2023",
    title: "Ang Simula ng Pagtanggap",
    icon: "book-open",
    content: "Noong taong 2023, ang imahen ni San Matias ay opisyal na ipinagkatiwala sa Pamilya Ceñidoza. Hindi ito isang simpleng pagtatago ng isang relihiyosong bagay — ito ay isang buong pusong pagtanggap ng isang misyon. Ang pamilya Ceñidoza ay yumakap sa responsibilidad na ito nang buong pagmamahal at debosyon, na kinikilala ang kahulugan ng pagiging tagapag-alaga ng imahen ng isang apostol ni Kristo.",
  },
  {
    id: "story-2",
    year: "2023",
    title: "Ang Dahilan ng Puso",
    icon: "heart",
    content: "Ang pagpapanatili ng imahen ni San Matias sa kanilang tahanan ay hindi nagmula sa pagkakataon lamang, kundi sa isang malalim na layunin ng puso. Nais ng pamilya Ceñidoza na: (1) Mapigilan ang patuloy na pagkawala ng buhay sa loob ng pamilya — isang panahon ng pighati at pagsubok na humamon sa kanilang lakas at tiwala sa Diyos; (2) Mapalakas ang pananampalataya ng bawat miyembro ng sambahayan, lalo na sa mga sandali ng pagdududa at kalungkutan; at (3) Mapanatili at mapalalim ang pagkakaisa ng pamilya, na ang debosyon kay San Matias ay magsilbing tali na nagbubuklod sa kanilang mga puso sa iisa at banal na layunin.",
  },
  {
    id: "story-3",
    year: "2024",
    title: "Ang Unang Paglahok sa Prusisyon",
    icon: "users",
    content: "Isang makasaysayang sandali para sa pamilya Ceñidoza ang taong 2024, nang una nilang isama ang imahen ni San Matias sa taunang prusisyon ng Sta. Ursula Parish sa Binangonan, Rizal. Para sa pamilya, ito ay higit pa sa isang relihiyosong pagdiriwang — ito ay isang pampublikong pagpapahayag ng kanilang pasasalamat, pananampalataya, at dedikasyon. Dala-dala nila si San Matias hindi lamang sa prusisyon, kundi sa kanilang mga puso.",
  },
  {
    id: "story-4",
    year: "2026",
    title: "Ang Ikatlong Paglahok",
    icon: "sparkles",
    content: "Ngayong taon, 2026, ipinagdiriwang ng pamilya Ceñidoza ang ikatlong paglahok ng imahen ni San Matias sa taunang prusisyon ng Sta. Ursula Parish. Bawat taon na lumilipas ay patunay ng kanilang walang sawang pagmamahal at debosyon. Sa pamamagitan ng mga dasal, nobena, at pagpupugay sa imahen sa loob ng kanilang tahanan, unti-unting nararamdaman ng pamilya ang kapayapaang ipinagkakaloob ng pananampalataya.",
  },
];

// ========================================
// MAIN PAGE COMPONENT
// ========================================
export function AngKwento() {
  const { config } = useConfig();

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <PageHero
        title={config.story.mainTitle}
        subtitle={config.story.subtitle}
        backgroundImage={config.pageImages.angKwentoHero}
        icon="axe"
        height="lg"
      />

      {/* Introduction Section */}
      <ContentSection backgroundColor="white" spacing="standard">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Image */}
          <div className="relative group">
            <div className="absolute inset-0 rounded-2xl transform rotate-3 group-hover:rotate-6 duration-500" style={{ background: `linear-gradient(135deg, ${COLORS.gold}20, transparent)`, transition: "transform 0.5s ease" }} />
            <div
              className="relative h-96 md:h-[500px] rounded-2xl bg-cover bg-center shadow-xl overflow-hidden"
              style={{
                backgroundImage: `url('${config.pageImages.angKwentoHero}')`,
              }}
            />
          </div>

          {/* Content */}
          <div className="space-y-6">
            <SectionHeader icon={BookOpen} title="Sino si San Matias?" align="left" separator={false} className="mb-10" />

            <div className="space-y-4" style={{ fontFamily: FONTS.sans, color: COLORS.dark }}>
              <p className="leading-relaxed text-lg">
                Si San Matias ay ang apostol na hinirang upang palitan si Judas Iscariot pagkatapos ng
                pagkakanulo ni Hesus. Siya ay isang tapat na tagasunod mula pa noong simula ng ministeryo ni Kristo.
              </p>
              <p className="leading-relaxed">
                Ayon sa Mga Gawa ng mga Apostol 1:15-26, si San Pedro ay nagtayo at nagsalita sa mga kapatid
                tungkol sa pangangailangan na palitan ang puwesto ni Judas. Dalawang lalaki ang inirerekomenda:
                si Jose na tinatawag na Barsabas (na kilala rin bilang Justus) at si Matias.
              </p>
              <p className="leading-relaxed">
                Pagkatapos ng panalangin at pagbubunyog ng palabunutuan, napili si Matias, at siya ay naging
                kasama ng labing-isang apostol. Siya ay nangaral sa Judea at pagkatapos ay nagmisyon sa
                ibang bansa, partikular sa Ethiopia.
              </p>
            </div>

            {/* Quick Facts */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="rounded-xl" style={{ backgroundColor: `${COLORS.gold}15`, padding: "1rem" }}>
                <div className="text-2xl font-bold mb-1" style={{ fontFamily: FONTS.serif, color: COLORS.gold }}>
                  12
                </div>
                <div className="text-sm" style={{ fontFamily: FONTS.sans, color: COLORS.muted }}>
                  Apostol
                </div>
              </div>
              <div className="rounded-xl" style={{ backgroundColor: `${COLORS.gold}15`, padding: "1rem" }}>
                <div className="text-2xl font-bold mb-1" style={{ fontFamily: FONTS.serif, color: COLORS.gold }}>
                  Mayo 14
                </div>
                <div className="text-sm" style={{ fontFamily: FONTS.sans, color: COLORS.muted }}>
                  Kapistahan
                </div>
              </div>
            </div>
          </div>
        </div>
      </ContentSection>

      {/* Timeline Section */}
      <ContentSection backgroundColor="off-white" spacing="standard">
        <SectionHeader
          icon="axe"
          title="Linya ng Panahon"
          description="Ang mahalagang mga sandali sa buhay ni San Matias Apostol"
          align="center"
          badge="Mga Kaganapan"
        />

        <div className="max-w-4xl mx-auto">
          <Timeline items={lifeTimeline} variant="center" />
        </div>
      </ContentSection>

      {/* Family Story Section */}
      <ContentSection backgroundColor="cream" spacing="standard">
        <SectionHeader
          icon="heart"
          title="Ang Kwento"
          description="Sa gitna ng isang simpleng tahanan sa Barangay Calumpang, Binangonan, Rizal, tahimik na namamalagi ang banal na imahen ni San Matias Apostol — isang patotoo ng taimtim na pananampalataya"
          align="center"
          badge="Ang Aming Kwento"
        />

        {/* Story Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {config.story.sections.map((section, index) => {
            const icons = [BookOpen, Heart, Users, Sparkles];
            const IconComponent = icons[index % icons.length];
            return (
              <Card
                key={index}
                className={`${CARD.shadow.lg} border-none group`}
                style={{ backgroundColor: COLORS.white }}
              >
                <CardContent className={CARD.padding.lg}>
                  <div className="flex items-start gap-4 mb-4">
                    <div className="flex-shrink-0 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${COLORS.gold}20`, width: "3rem", height: "3rem" }}>
                      <IconComponent className={ICON.lg} style={{ color: COLORS.gold }} />
                    </div>
                    <div className="flex-1">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full mb-2" style={{ backgroundColor: `${COLORS.gold}15` }}>
                        <Calendar className={ICON.sm} style={{ color: COLORS.gold }} />
                        <span className="text-sm font-medium" style={{ fontFamily: FONTS.sans, color: COLORS.gold }}>
                          {section.year}
                        </span>
                      </div>
                      <h3 className="font-semibold" style={{ fontFamily: FONTS.serif, fontSize: "1.125rem", color: COLORS.dark }}>
                        {section.title}
                      </h3>
                    </div>
                  </div>
                  <p className="leading-relaxed" style={{ fontFamily: FONTS.sans, color: COLORS.muted, fontSize: "0.9375rem" }}>
                    {section.content}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Stats */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold mb-2" style={{ fontFamily: FONTS.serif, color: COLORS.gold }}>
              2023
            </div>
            <div className="text-sm" style={{ fontFamily: FONTS.sans, color: COLORS.muted }}>
              Simula ng Pag-aalaga
            </div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold mb-2" style={{ fontFamily: FONTS.serif, color: COLORS.gold }}>
              2024
            </div>
            <div className="text-sm" style={{ fontFamily: FONTS.sans, color: COLORS.muted }}>
              Unang Prusisyon
            </div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold mb-2" style={{ fontFamily: FONTS.serif, color: COLORS.gold }}>
              2026
            </div>
            <div className="text-sm" style={{ fontFamily: FONTS.sans, color: COLORS.muted }}>
              Ikatlong Paglahok
            </div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold mb-2" style={{ fontFamily: FONTS.serif, color: COLORS.gold }}>
              3+
            </div>
            <div className="text-sm" style={{ fontFamily: FONTS.sans, color: COLORS.muted }}>
              Taon ng Debosyon
            </div>
          </div>
        </div>
      </ContentSection>

      {/* Purpose Section */}
      <ContentSection backgroundColor="white" spacing="standard">
        <div className="max-w-4xl mx-auto">
          <SectionHeader
            icon="sparkles"
            title="Ang Dahilan ng Puso"
            description="Bakit pinapanatili ng Pamilya Ceñidoza ang banal na imahen"
            align="center"
          />

          <div className="mt-10 space-y-6">
            {[
              {
                number: "1",
                title: "Mapigilan ang Pagkawala ng Buhay",
                description: "Isang panahon ng pighati at pagsubok na humamon sa lakas at tiwala ng pamilya sa Diyos.",
              },
              {
                number: "2",
                title: "Mapalakas ang Pananampalataya",
                description: "Lalo na sa mga sandali ng pagdududa at kalungkutan, ang bawat miyembro ng sambahayan ay naghahanap ng lakas at pag-asa.",
              },
              {
                number: "3",
                title: "Mapanatili ang Pagkakaisa ng Pamilya",
                description: "Ang debosyon kay San Matias ay magsilbing tali na nagbubuklod sa mga puso sa iisa at banal na layunin.",
              },
            ].map((item) => (
              <Card key={item.number} className={`${CARD.shadow.md} border-none`} style={{ backgroundColor: COLORS.cream }}>
                <CardContent className={`${CARD.padding.lg} flex items-start gap-6`}>
                  <div className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold" style={{ backgroundColor: COLORS.gold, color: COLORS.white, fontFamily: FONTS.serif }}>
                    {item.number}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold mb-2" style={{ fontFamily: FONTS.serif, fontSize: "1.125rem", color: COLORS.dark }}>
                      {item.title}
                    </h3>
                    <p style={{ fontFamily: FONTS.sans, color: COLORS.muted }}>
                      {item.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </ContentSection>

      {/* Quote Section */}
      <ContentSection backgroundColor="gold-light" spacing="spacious">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full mb-8" style={{ backgroundColor: `${COLORS.gold}20` }}>
            <Heart className={ICON["3xl"]} style={{ color: COLORS.gold }} />
          </div>

          <blockquote className="mb-8">
            <p
              className="text-xl md:text-2xl leading-relaxed mb-6"
              style={{ fontFamily: FONTS.serif, color: COLORS.dark }}
            >
              "Sa pamamagitan ng mga dasal, nobena, at pagpupugay sa imahen sa loob ng kanilang tahanan,
              unti-unting nararamdaman ng pamilya ang kapayapaang ipinagkakaloob ng pananampalataya."
            </p>
            <footer>
              <cite className="not-italic" style={{ fontFamily: FONTS.sans, color: COLORS.muted }}>
                — Pamilya Ceñidoza • Barangay Calumpang, Binangonan, Rizal
              </cite>
            </footer>
          </blockquote>
        </div>
      </ContentSection>

      {/* Significance Section */}
      <ContentSection backgroundColor="white" spacing="spacious">
        <SectionHeader icon="heart" title="Bakit Siya Mahalaga" align="center" className="mb-10" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-5xl mx-auto">
          <Card className={`${CARD.shadow.lg} border-none duration-300`} style={{ transition: "box-shadow 0.3s ease" }}>
            <CardContent className={CARD.padding.lg}>
              <div className="rounded-xl flex items-center justify-center mb-6" style={{ backgroundColor: `${COLORS.gold}20`, width: "3.5rem", height: "3.5rem" }}>
                <Heart className={ICON.xl} style={{ color: COLORS.gold }} />
              </div>
              <h3 className="mb-4" style={{ fontFamily: FONTS.serif, fontSize: TYPOGRAPHY.h3.fontSize, color: COLORS.dark }}>
                Simbolo ng Katapatan
              </h3>
              <p style={{ fontFamily: FONTS.sans, color: COLORS.muted, lineHeight: TYPOGRAPHY.body.lineHeight }}>
                Si San Matias ay sumasalamin sa kahalagahan ng katapatan at dedikasyon. Kahit hindi siya
                isa sa orihinal na labindalawang apostol, tinanggap niya ang kanyang tungkulin nang may
                buong puso at kahandaang maglingkod.
              </p>
            </CardContent>
          </Card>

          <Card className={`${CARD.shadow.lg} border-none duration-300`} style={{ transition: "box-shadow 0.3s ease" }}>
            <CardContent className={CARD.padding.lg}>
              <div className="rounded-xl flex items-center justify-center mb-6" style={{ backgroundColor: `${COLORS.gold}20`, width: "3.5rem", height: "3.5rem" }}>
                <Cross className={ICON.xl} style={{ color: COLORS.gold }} />
              </div>
              <h3 className="mb-4" style={{ fontFamily: FONTS.serif, fontSize: TYPOGRAPHY.h3.fontSize, color: COLORS.dark }}>
                Patron ng Pag-asa
              </h3>
              <p style={{ fontFamily: FONTS.sans, color: COLORS.muted, lineHeight: TYPOGRAPHY.body.lineHeight }}>
                Ang kanyang pagkapili ay nagpapakita na ang Diyos ay may plano para sa bawat isa sa atin,
                at kahit sa mga sandaling tila tayo ay hindi kasama, may lugar tayo sa Kanyang kaharian.
                Siya ang patron ng mga taong nag-aalangan at naghahanap ng direksyon.
              </p>
            </CardContent>
          </Card>
        </div>
      </ContentSection>
    </div>
  );
}
