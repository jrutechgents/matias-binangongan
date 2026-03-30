import { useState, useEffect } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Label } from "../components/ui/label";
import { Flame, Cross, Play, Sparkles, ChevronLeft, ChevronRight } from "lucide-react";
import { PageHero, ContentSection, SectionHeader } from "../components/shared";
import { COLORS, FONTS, ICON, CARD, FORM, BUTTON, TYPOGRAPHY, BADGE } from "../components/shared";
import { useConfig } from "../lib/ConfigContext";

export function Panalangin() {
  const { config } = useConfig();
  const [selectedDay, setSelectedDay] = useState("day1");

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const dayNumber = parseInt(selectedDay.replace("day", ""));
      if (e.key === "ArrowLeft" && dayNumber > 1) {
        setSelectedDay(`day${dayNumber - 1}`);
      } else if (e.key === "ArrowRight" && dayNumber < 9) {
        setSelectedDay(`day${dayNumber + 1}`);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedDay]);

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <PageHero
        title="Panalangin"
        subtitle="Makipag-ugnayan sa Diyos sa pamamagitan ni San Matias"
        backgroundImage={config.pageImages.panalanginHero}
        icon="flame"
        height="lg"
        overlayOpacity="dark"
      />

      {/* Novena Prayer Section */}
      <ContentSection backgroundColor="off-white" spacing="spacious">
        <div className="max-w-4xl mx-auto">
          <SectionHeader
            icon="flame"
            title="Nobena kay San Matias"
            description="Siyam na araw ng panalangin at pag-unawa sa banal na apostol"
            align="center"
            badge="Mga Panalangin"
          />

          <Tabs defaultValue="day1" className="w-full" onValueChange={setSelectedDay}>
            {config.prayers.dailyPrayers.map((dayPrayer) => {
              const key = `day${dayPrayer.day}`;
              const dayNumber = dayPrayer.day;
              const previousDay = dayNumber > 1 ? `day${dayNumber - 1}` : null;
              const nextDay = dayNumber < 9 ? `day${dayNumber + 1}` : null;

              return (
              <TabsContent
                key={key}
                value={key}
                className="focus-visible:outline-none focus-visible:ring-2 rounded-2xl"
                style={{ focusRingColor: COLORS.gold }}
              >
                <Card
                  className="shadow-xl border-0 overflow-hidden"
                  style={{ backgroundColor: COLORS.cream }}
                >
                  {/* Decorative top border */}
                  <div className="h-2" style={{ background: `linear-gradient(to right, ${COLORS.gold}50, ${COLORS.gold}, ${COLORS.gold}50)` }} />

                  <CardHeader className="text-center pb-8 pt-12 px-8 md:px-12">
                    <div className="flex justify-center mb-6">
                      <Flame className={ICON["4xl"]} style={{ color: COLORS.gold }} />
                    </div>
                    <CardTitle
                      className="leading-tight"
                      style={{
                        fontFamily: FONTS.serif,
                        fontSize: TYPOGRAPHY.h3.fontSize,
                        color: COLORS.dark,
                      }}
                    >
                      {dayPrayer.title}
                    </CardTitle>
                  </CardHeader>

                  <CardContent className="px-8 md:px-12 pb-12">
                    <div className="text-center mb-10 relative">
                      <span className="text-6xl float-left mr-4 -mt-4 opacity-30" style={{ color: COLORS.gold, fontFamily: FONTS.serif }}>
                        &ldquo;
                      </span>
                      <p
                        className="text-lg md:text-xl leading-loose tracking-wide"
                        style={{
                          fontFamily: FONTS.serif,
                          color: COLORS.dark,
                          whiteSpace: "pre-line",
                        }}
                      >
                        {dayPrayer.prayer}
                      </p>
                      <span className="text-6xl float-right ml-4 -mt-4 opacity-30" style={{ color: COLORS.gold, fontFamily: FONTS.serif }}>
                        &rdquo;
                      </span>
                    </div>

                    <div className="text-center mb-12 pt-8" style={{ borderTop: `1px solid ${COLORS.gold}20` }}>
                      <p
                        className="text-lg md:text-xl italic mb-2"
                        style={{ fontFamily: FONTS.serif, color: COLORS.muted }}
                      >
                        Sa ngalan ng Ama, at ng Anak, at ng Espiritu Santo.
                      </p>
                      <span
                        className="text-2xl md:text-3xl font-semibold"
                        style={{ fontFamily: FONTS.serif, color: COLORS.dark }}
                      >
                        Amen.
                      </span>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                      <Button
                        variant="ghost"
                        className="gap-2 group border-2 shadow-sm bg-transparent hover:bg-[#C9A84C] hover:!text-white hover:!border-[#C9A84C] hover:shadow-md"
                        style={{
                          borderColor: COLORS.gold,
                          color: COLORS.gold,
                          fontFamily: FONTS.sans,
                          padding: "0.875rem 1.75rem",
                          borderRadius: "0.75rem",
                          transition: "all 0.2s ease",
                        }}
                      >
                        <Play className={ICON.lg} style={{ transition: "transform 0.2s ease" }} />
                        Makinig sa Audio
                      </Button>
                      <Button
                        className="gap-2 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                        style={{
                          backgroundColor: COLORS.gold,
                          fontFamily: FONTS.sans,
                          padding: "0.875rem 1.75rem",
                          borderRadius: "0.75rem",
                          transition: "all 0.2s ease",
                        }}
                      >
                        <Flame className={ICON.lg} />
                        Mark as Read
                      </Button>
                    </div>

                    {/* Enhanced Navigation Buttons */}
                    <div className="pt-10 mt-10" style={{ borderTop: `1px solid ${COLORS.gold}15` }}>
                      {/* Progress Indicator */}
                      <div className="mb-8">
                        <div className="flex justify-between items-center mb-3">
                          <span className="text-sm font-medium" style={{ fontFamily: FONTS.sans, color: COLORS.muted }}>
                            Progreso ng Nobena
                          </span>
                          <span className="text-sm font-semibold" style={{ fontFamily: FONTS.sans, color: COLORS.gold }}>
                            {dayNumber}/9 na Araw
                          </span>
                        </div>
                        <div className="h-2 rounded-full overflow-hidden" style={{ backgroundColor: `${COLORS.gold}15` }}>
                          <div
                            className="h-full rounded-full transition-all duration-500 ease-out"
                            style={{
                              width: `${(dayNumber / 9) * 100}%`,
                              backgroundColor: COLORS.gold,
                            }}
                          />
                        </div>
                      </div>

                      {/* Day Indicators */}
                      <div className="flex justify-center gap-2 mb-8 flex-wrap">
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((day) => {
                          const isCompleted = day < dayNumber;
                          const isCurrent = day === dayNumber;
                          const isUpcoming = day > dayNumber;

                          return (
                            <button
                              key={day}
                              onClick={() => setSelectedDay(`day${day}`)}
                              className="relative transition-all duration-300"
                              style={{
                                width: isCurrent ? "2.75rem" : "2.25rem",
                                height: isCurrent ? "2.75rem" : "2.25rem",
                                borderRadius: "50%",
                                fontFamily: FONTS.sans,
                                fontSize: isCurrent ? "0.875rem" : "0.75rem",
                                fontWeight: isCurrent ? "600" : "500",
                                backgroundColor: isCurrent
                                  ? COLORS.gold
                                  : isCompleted
                                  ? `${COLORS.gold}20`
                                  : "transparent",
                                color: isCurrent
                                  ? "white"
                                  : isCompleted
                                  ? COLORS.gold
                                  : COLORS.muted,
                                border: `1.5px solid ${isCurrent ? COLORS.gold : isCompleted ? COLORS.gold : `${COLORS.gold}30`}`,
                                transform: isCurrent ? "scale(1.1)" : "scale(1)",
                                boxShadow: isCurrent ? `0 0 0 4px ${COLORS.gold}15` : "none",
                                cursor: "pointer",
                              }}
                            >
                              {day}
                              {isCompleted && (
                                <div
                                  className="absolute inset-0 rounded-full"
                                  style={{
                                    background: `linear-gradient(135deg, ${COLORS.gold}40, transparent)`,
                                  }}
                                />
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {/* Navigation Buttons */}
                      <div className="flex items-center justify-between gap-4">
                        <Button
                          variant="ghost"
                          onClick={() => previousDay && setSelectedDay(previousDay)}
                          disabled={!previousDay}
                          className="gap-2 border-2 bg-transparent hover:bg-[#C9A84C] hover:!text-white hover:!border-[#C9A84C] hover:shadow-md hover:-translate-y-0.5 disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:!text-[#C9A84C] disabled:hover:!border-[#C9A84C] disabled:cursor-not-allowed disabled:translate-y-0"
                          style={{
                            borderColor: COLORS.gold,
                            color: COLORS.gold,
                            fontFamily: FONTS.sans,
                            padding: "0.875rem 1.5rem",
                            borderRadius: "0.75rem",
                            transition: "all 0.2s ease",
                          }}
                        >
                          <ChevronLeft className={ICON.lg} />
                          <span className="hidden sm:inline">Nakaraan</span>
                        </Button>

                        {/* Current Day Label */}
                        <div className="text-center flex-1">
                          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl" style={{ backgroundColor: `${COLORS.gold}10` }}>
                            <Flame className={ICON.sm} style={{ color: COLORS.gold }} />
                            <span className="font-semibold" style={{ fontFamily: FONTS.serif, color: COLORS.dark, fontSize: "1rem" }}>
                              {dayNumber === 1 && "Unang Araw"}
                              {dayNumber === 2 && "Ikalawang Araw"}
                              {dayNumber === 3 && "Ikatlong Araw"}
                              {dayNumber === 4 && "Ikaapat na Araw"}
                              {dayNumber === 5 && "Ikalimang Araw"}
                              {dayNumber === 6 && "Ikaanim na Araw"}
                              {dayNumber === 7 && "Ikapitong Araw"}
                              {dayNumber === 8 && "Ikawalong Araw"}
                              {dayNumber === 9 && "Ikasiyam na Araw"}
                            </span>
                          </div>
                        </div>

                        <Button
                          variant="ghost"
                          onClick={() => nextDay && setSelectedDay(nextDay)}
                          disabled={!nextDay}
                          className="gap-2 border-2 bg-transparent hover:bg-[#C9A84C] hover:!text-white hover:!border-[#C9A84C] hover:shadow-md hover:-translate-y-0.5 disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:!text-[#C9A84C] disabled:hover:!border-[#C9A84C] disabled:cursor-not-allowed disabled:translate-y-0"
                          style={{
                            borderColor: COLORS.gold,
                            color: COLORS.gold,
                            fontFamily: FONTS.sans,
                            padding: "0.875rem 1.5rem",
                            borderRadius: "0.75rem",
                            transition: "all 0.2s ease",
                          }}
                        >
                          <span className="hidden sm:inline">Susunod</span>
                          <ChevronRight className={ICON.lg} />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            );
            })}
          </Tabs>
        </div>
      </ContentSection>

      {/* Prayer Intention Form */}
      <ContentSection backgroundColor="off-white" spacing="standard">
        <div className="max-w-2xl mx-auto">
          <SectionHeader
            icon="axe"
            title="Mag-iwan ng Intensyon"
            description="Ibahagi ang iyong mga kahilingan at pasasalamat. Ang iyong mga panalangin ay isinasama sa aming mga pagdiriwang."
            align="center"
          />

          <Card className="shadow-xl border-0 bg-white">
            <CardContent className={CARD.padding.xl}>
              <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <Label
                    htmlFor="name"
                    className="text-base font-medium mb-2 block"
                    style={{
                      fontFamily: FONTS.sans,
                      color: COLORS.dark,
                    }}
                  >
                    Pangalan
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Ilagay ang iyong pangalan"
                    required
                    className={`${FORM.input.padding} ${FORM.input.borderRadius} border-2 focus:outline-none`}
                    style={{
                      fontFamily: FONTS.sans,
                      fontSize: TYPOGRAPHY.body.fontSize,
                      borderColor: COLORS.gold,
                    }}
                  />
                </div>

                <div>
                  <Label
                    htmlFor="intention"
                    className="text-base font-medium mb-2 block"
                    style={{
                      fontFamily: FONTS.sans,
                      color: COLORS.dark,
                    }}
                  >
                    Intensyon o Panalangin
                  </Label>
                  <Textarea
                    id="intention"
                    placeholder="Isulat ang iyong kahilingan, pasasalamat, o intensyon..."
                    rows={6}
                    required
                    className={`${FORM.textarea.padding} ${FORM.textarea.borderRadius} border-2 resize-none focus:outline-none`}
                    style={{
                      fontFamily: FONTS.sans,
                      fontSize: TYPOGRAPHY.body.fontSize,
                      borderColor: COLORS.gold,
                    }}
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full text-white shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                  style={{
                    backgroundColor: COLORS.gold,
                    fontFamily: FONTS.sans,
                    fontSize: TYPOGRAPHY.bodyLarge.fontSize,
                    padding: "1rem 1.5rem",
                    borderRadius: "0.75rem",
                    fontWeight: "500",
                    transition: "all 0.2s ease",
                  }}
                >
                  <span className="flex items-center justify-center gap-2">
                    <Flame className={ICON.lg} />
                    Ipasa ang Intensyon na Panalangin
                  </span>
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </ContentSection>
    </div>
  );
}
