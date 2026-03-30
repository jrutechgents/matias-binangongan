import { useState } from "react";
import { PageHero, ContentSection, CategoryPills, FormWrapper, FormField, SubmitButton, AlertBanner, type FilterTab } from "../components/shared";
import { Card, CardContent } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { Heart, MessageCircle, Users, Send } from "lucide-react";
import Masonry from "react-responsive-masonry";
import { COLORS, FONTS, ICON, CARD, FORM, BUTTON, TYPOGRAPHY } from "../components/shared";
import { useConfig } from "../lib/ConfigContext";

// ========================================
// COMMUNITY POST TYPES
// ========================================
interface CommunityPost {
  id: number;
  name: string;
  initials: string;
  type: string;
  message: string;
  date: string;
  category: "testimony" | "thanks" | "intention";
  likes?: number;
  comments?: number;
}

const categoryColors: Record<string, string> = {
  testimony: COLORS.gold,
  thanks: "#4CAF50",
  intention: "#2196F3",
};

// ========================================
// COMMUNITY DATA
// ========================================
const communityPosts: CommunityPost[] = [
  {
    id: 1,
    name: "Maria Santos",
    initials: "MS",
    type: "Patotoo",
    message: "Salamat kay San Matias sa pagbibigay ng lakas at gabay sa aking pamilya. Ang aking anak na may sakit ay gumaling na. Walang hanggang pasasalamat!",
    date: "2 araw ang nakalipas",
    category: "testimony",
    likes: 24,
    comments: 3,
  },
  {
    id: 2,
    name: "Juan dela Cruz",
    initials: "JD",
    type: "Pasasalamat",
    message: "Napakaganda ng prusisyon ngayong taon. Maraming salamat sa lahat ng nag-organisa. Mabuhay si San Matias!",
    date: "5 araw ang nakalipas",
    category: "thanks",
    likes: 56,
    comments: 8,
  },
  {
    id: 3,
    name: "Elena Reyes",
    initials: "ER",
    type: "Intensyon",
    message: "Pakidalangin po ang aking asawa na naghahanap ng trabaho. Sana po ay bigyan siya ng pagkakataon na makahanap ng magandang oportunidad.",
    date: "1 linggo ang nakalipas",
    category: "intention",
    likes: 18,
    comments: 2,
  },
  {
    id: 4,
    name: "Roberto Garcia",
    initials: "RG",
    type: "Patotoo",
    message: "Sa gitna ng mga pagsubok sa aming negosyo, nakahanap kami ng solusyon sa pamamagitan ng panalangin kay San Matias. Tunay na himala!",
    date: "3 araw ang nakalipas",
    category: "testimony",
    likes: 42,
    comments: 5,
  },
  {
    id: 5,
    name: "Ana Mercado",
    initials: "AM",
    type: "Pasasalamat",
    message: "Napakaganda ng nobena ngayong taon. Ramdam ko ang presensya ni San Matias sa bawat panalangin. Salamat sa lahat!",
    date: "1 araw ang nakalipas",
    category: "thanks",
    likes: 38,
    comments: 4,
  },
  {
    id: 6,
    name: "Carlos Fernandez",
    initials: "CF",
    type: "Intensyon",
    message: "Ipanalangin nyo po ang aking ina na may sakit. Sana po ay gumaling na siya at mabigyan ng kalakasan.",
    date: "4 araw ang nakalipas",
    category: "intention",
    likes: 31,
    comments: 6,
  },
  {
    id: 7,
    name: "Luisa Martinez",
    initials: "LM",
    type: "Patotoo",
    message: "Ang aking panalangin kay San Matias ay nasagot! Nakapasa ang aking anak sa board exam. Salamat po!",
    date: "6 araw ang nakalipas",
    category: "testimony",
    likes: 67,
    comments: 12,
  },
  {
    id: 8,
    name: "Pedro Ramos",
    initials: "PR",
    type: "Pasasalamat",
    message: "Salamat sa pamilyang nag-aalaga kay San Matias. Ang inyong dedikasyon ay nakaka-inspire!",
    date: "2 linggo ang nakalipas",
    category: "thanks",
    likes: 29,
    comments: 3,
  },
];

const categoryTabs: FilterTab[] = [
  { value: "all", label: "Lahat", count: communityPosts.length },
  { value: "testimony", label: "Patotoo", count: communityPosts.filter((p) => p.category === "testimony").length },
  { value: "thanks", label: "Pasasalamat", count: communityPosts.filter((p) => p.category === "thanks").length },
  { value: "intention", label: "Intensyon", count: communityPosts.filter((p) => p.category === "intention").length },
];

// ========================================
// COMMUNITY POST CARD COMPONENT
// ========================================
interface PostCardProps {
  post: CommunityPost;
}

function PostCard({ post }: PostCardProps) {
  const [liked, setLiked] = useState(false);

  return (
    <Card className={`${CARD.shadow.md} ${CARD.hover} border-none group`}>
      <CardContent className={CARD.padding.lg}>
        <div className="flex items-start gap-3 md:gap-4 mb-4">
          <Avatar className="w-10 h-10 md:w-12 md:h-12">
            <AvatarFallback
              className="font-medium text-sm md:text-base"
              style={{ backgroundColor: categoryColors[post.category], fontFamily: FONTS.sans, color: COLORS.white }}
            >
              {post.initials}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <div className="font-medium text-sm md:text-base truncate" style={{ fontFamily: FONTS.sans, color: COLORS.dark }}>
              {post.name}
            </div>
            <div className="text-xs md:text-sm" style={{ color: COLORS.muted, fontFamily: FONTS.sans }}>
              {post.date}
            </div>
          </div>
          <Badge
            className="text-xs"
            style={{
              backgroundColor: categoryColors[post.category],
              color: COLORS.white,
              fontFamily: FONTS.sans,
              padding: "0.25rem 0.5rem",
            }}
          >
            {post.type}
          </Badge>
        </div>
        <p
          className="mb-4 text-sm md:text-base leading-relaxed"
          style={{ fontFamily: FONTS.sans, color: COLORS.dark }}
        >
          {post.message}
        </p>
        <div className="flex items-center gap-4 text-sm" style={{ color: COLORS.muted }}>
          <button
            onClick={() => setLiked(!liked)}
            className={`flex items-center gap-1 duration-200 ${liked ? "text-red-500" : ""}`}
            style={{ transition: "color 0.2s ease" }}
            onMouseEnter={(e) => !liked && (e.currentTarget.style.color = COLORS.gold)}
            onMouseLeave={(e) => !liked && (e.currentTarget.style.color = COLORS.muted)}
            aria-label="Like post"
          >
            <Heart className={`${ICON.sm} ${liked ? "fill-current" : ""}`} />
            <span style={{ fontFamily: FONTS.sans }}>{post.likes || 0}</span>
          </button>
          <button
            className="flex items-center gap-1 duration-200"
            style={{ transition: "color 0.2s ease" }}
            onMouseEnter={(e) => e.currentTarget.style.color = COLORS.gold}
            onMouseLeave={(e) => e.currentTarget.style.color = COLORS.muted}
            aria-label="Comment on post"
          >
            <MessageCircle className={ICON.sm} />
            <span style={{ fontFamily: FONTS.sans }}>{post.comments || 0}</span>
          </button>
        </div>
      </CardContent>
    </Card>
  );
}

// ========================================
// SHARE FORM COMPONENT
// ========================================
interface ShareFormData {
  name: string;
  category: string;
  message: string;
}

interface FormErrors {
  name?: string;
  category?: string;
  message?: string;
}

function ShareForm() {
  const [formData, setFormData] = useState<ShareFormData>({ name: "", category: "", message: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Pakilagay ang iyong pangalan";
    }

    if (!formData.category) {
      newErrors.category = "Pumili ng kategorya";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Pakilagay ang iyong mensahe";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Ang mensahe ay dapat hindi bababa sa 10 karakter";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setStatus("loading");

    // Simulate API call
    setTimeout(() => {
      setStatus("success");
      setFormData({ name: "", category: "", message: "" });
    }, 1500);
  };

  const handleReset = () => {
    setStatus("idle");
    setErrors({});
  };

  return (
    <Card className={`${CARD.shadow.lg} border-none`}>
      <CardContent className={CARD.padding.lg}>
        <FormWrapper
          status={status}
          successMessage="Naipasa ang iyong patotoo! Maraming salamat sa pagbabahagi."
          errorMessage="May maling nangyari. Pakisubukang muli mamaya."
          loadingMessage="Nagse-send..."
          onReset={handleReset}
        >
          <form onSubmit={handleSubmit} className="space-y-5">
            <FormField
              label="Pangalan"
              required
              error={errors.name}
              description="Maaari mo ring gamitin ang alias"
            >
              <Input
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Ilagay ang iyong pangalan"
                aria-invalid={!!errors.name}
                style={{ fontFamily: FONTS.sans }}
              />
            </FormField>

            <FormField
              label="Kategorya"
              required
              error={errors.category}
            >
              <Select
                value={formData.category}
                onValueChange={(value) => setFormData({ ...formData, category: value })}
              >
                <SelectTrigger
                  className="mt-2"
                  aria-invalid={!!errors.category}
                  style={{ fontFamily: FONTS.sans }}
                >
                  <SelectValue placeholder="Pumili ng kategorya" />
                </SelectTrigger>
                <SelectContent style={{ fontFamily: FONTS.sans }}>
                  <SelectItem value="testimony">Patotoo</SelectItem>
                  <SelectItem value="thanks">Pasasalamat</SelectItem>
                  <SelectItem value="intention">Intensyon</SelectItem>
                </SelectContent>
              </Select>
            </FormField>

            <FormField
              label="Mensahe"
              required
              error={errors.message}
              description="Minumum 10 karakter"
            >
              <Textarea
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Isulat ang iyong kuwento, pasasalamat, o kahilingan..."
                rows={5}
                aria-invalid={!!errors.message}
                style={{ fontFamily: FONTS.sans }}
              />
            </FormField>

            <SubmitButton isSubmitting={status === "loading"}>
              <Send className={ICON.sm} style={{ marginRight: "0.5rem" }} />
              Ibahagi ang Patotoo
            </SubmitButton>
          </form>
        </FormWrapper>
      </CardContent>
    </Card>
  );
}

// ========================================
// MAIN COMMUNITY PAGE COMPONENT
// ========================================
export function Community() {
  const { config } = useConfig();
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredPosts =
    activeFilter === "all" ? communityPosts : communityPosts.filter((post) => post.category === activeFilter);

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <PageHero
        title="Ang Aming Komunidad"
        subtitle="Mga kuwento ng pananampalataya at pagkakaisa"
        backgroundImage={config.pageImages.communityHero}
        icon="users"
        height="md"
        overlayOpacity="medium"
      />

      {/* Share Your Story Section */}
      <ContentSection backgroundColor="cream" spacing="standard">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8 md:mb-10">
            <div className="flex justify-center mb-4">
              <Users className={ICON["4xl"]} style={{ color: COLORS.gold }} />
            </div>
            <h2
              className="mb-3"
              style={{
                fontFamily: FONTS.serif,
                fontSize: TYPOGRAPHY.h2.fontSize,
                color: COLORS.dark,
              }}
            >
              Ibahagi ang Iyong Patotoo
            </h2>
            <p style={{ fontFamily: FONTS.sans, color: COLORS.muted }}>
              Magbahagi ng iyong karanasan, pasasalamat, o kahilingan
            </p>
          </div>

          <ShareForm />
        </div>
      </ContentSection>

      {/* Community Posts */}
      <ContentSection backgroundColor="white" spacing="standard">
        <div className="max-w-7xl mx-auto">
          {/* Filter Bar */}
          <div className="mb-8 md:mb-10">
            <div className="flex justify-center">
              <CategoryPills
                categories={categoryTabs}
                activeCategory={activeFilter}
                onCategoryChange={setActiveFilter}
                colorVariant="multicolor"
              />
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-8 md:mb-10 rounded-xl p-6"
            style={{ backgroundColor: `${COLORS.gold}10` }}
          >
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold mb-1" style={{ fontFamily: FONTS.serif, color: COLORS.gold }}>
                {communityPosts.length}
              </div>
              <div className="text-xs md:text-sm" style={{ fontFamily: FONTS.sans, color: COLORS.muted }}>
                Mga Post
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold mb-1" style={{ fontFamily: FONTS.serif, color: COLORS.gold }}>
                {communityPosts.reduce((sum, p) => sum + (p.likes || 0), 0)}
              </div>
              <div className="text-xs md:text-sm" style={{ fontFamily: FONTS.sans, color: COLORS.muted }}>
                Total Likes
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold mb-1" style={{ fontFamily: FONTS.serif, color: COLORS.gold }}>
                {communityPosts.filter((p) => p.category === "testimony").length}
              </div>
              <div className="text-xs md:text-sm" style={{ fontFamily: FONTS.sans, color: COLORS.muted }}>
                Mga Patotoo
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold mb-1" style={{ fontFamily: FONTS.serif, color: COLORS.gold }}>
                {communityPosts.filter((p) => p.category === "intention").length}
              </div>
              <div className="text-xs md:text-sm" style={{ fontFamily: FONTS.sans, color: COLORS.muted }}>
                Mga Intensyon
              </div>
            </div>
          </div>

          {/* Masonry Layout for Desktop */}
          <div className="hidden md:block">
            <Masonry columnsCount={3} gutter="1.5rem">
              {filteredPosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </Masonry>
          </div>

          {/* Grid Layout for Mobile */}
          <div className="md:hidden grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      </ContentSection>

      {/* Guidelines Alert */}
      <ContentSection backgroundColor="cream" spacing="relaxed">
        <div className="max-w-4xl mx-auto">
          <AlertBanner
            type="info"
            title="Mga Gabay sa Pag-post"
            message="Maging respeto sa lahat ng miyembro. Iwasan ang mga masasakit na salita at paninira ng iba. Ang iyong mga post ay sumasailalim sa modyulasyon bago ito mailagay."
          />
        </div>
      </ContentSection>
    </div>
  );
}
