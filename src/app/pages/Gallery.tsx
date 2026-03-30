import { useState, useEffect, useRef } from "react";
import { Cross, Camera, Upload, Images, X, Check } from "lucide-react";
import { PageHero, ContentSection, FilterTabs, GalleryGrid, ImageLightbox, type GalleryImage, type FilterTab } from "../components/shared";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Card, CardContent } from "../components/ui/card";
import { COLORS, FONTS, ICON, CARD, BUTTON, TYPOGRAPHY } from "../components/shared";
import { useConfig } from "../lib/ConfigContext";

// ========================================
// GALLERY STORAGE KEY
// ========================================
const GALLERY_STORAGE_KEY = "sanMatiasGalleryImages";

// ========================================
// DEFAULT GALLERY DATA
// ========================================
const defaultGalleryImages: GalleryImage[] = [
  {
    id: 1,
    url: "https://images.unsplash.com/photo-1647232050153-2184c3a33c58?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXRob2xpYyUyMHNhaW50JTIwc3RhdHVlJTIwY2h1cmNofGVufDF8fHx8MTc3NDgwNjQxMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "santo",
    caption: "Imahen ni San Matias Apostol",
    date: "Pebrero 2024",
  },
  {
    id: 2,
    url: "https://images.unsplash.com/photo-1767990373921-1a3c6af66f57?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWxpZ2lvdXMlMjBwcm9jZXNzaW9uJTIwcGhpbGlwcGluZXN8ZW58MXx8fHwxNzc0ODA2NDExfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "prusisyon",
    caption: "Taunang Prusisyon 2024",
    date: "Mayo 14, 2026",
  },
  {
    id: 3,
    url: "https://images.unsplash.com/photo-1651774031266-867983eccc83?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmF5ZXIlMjBjYW5kbGVzJTIwY2h1cmNofGVufDF8fHx8MTc3NDgwNjQxMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "fiesta",
    caption: "Mga kandila sa altar",
    date: "Mayo 2024",
  },
  {
    id: 4,
    url: "https://images.unsplash.com/photo-1767858705727-ee226223a9d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaWxpcGlubyUyMGZhbWlseSUyMGdhdGhlcmluZ3xlbnwxfHx8fDE3NzQ4MDY0MTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "pamilya",
    caption: "Ang pamilyang nag-aalaga",
    date: "Marso 2024",
  },
];

// ========================================
// MAIN GALLERY PAGE COMPONENT
// ========================================
export function Gallery() {
  const { config } = useConfig();
  const [activeFilter, setActiveFilter] = useState("all");
  const [galleryImages, setGalleryImages] = useState<GalleryImage[]>(defaultGalleryImages);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Upload form state
  const [uploadForm, setUploadForm] = useState({
    caption: "",
    category: "santo" as "santo" | "fiesta" | "prusisyon" | "pamilya",
  });

  // Load images from localStorage on mount
  useEffect(() => {
    const savedImages = localStorage.getItem(GALLERY_STORAGE_KEY);
    if (savedImages) {
      try {
        const parsed = JSON.parse(savedImages);
        setGalleryImages([...defaultGalleryImages, ...parsed]);
      } catch (e) {
        console.error("Failed to parse saved gallery images:", e);
      }
    }
  }, []);

  // Calculate category tabs dynamically
  const categoryTabs: FilterTab[] = [
    { value: "all", label: "Lahat", count: galleryImages.length },
    { value: "fiesta", label: "Fiesta", count: galleryImages.filter((i) => i.category === "fiesta").length },
    { value: "prusisyon", label: "Prusisyon", count: galleryImages.filter((i) => i.category === "prusisyon").length },
    { value: "santo", label: "Santo", count: galleryImages.filter((i) => i.category === "santo").length },
    { value: "pamilya", label: "Pamilya", count: galleryImages.filter((i) => i.category === "pamilya").length },
  ];

  const filteredImages =
    activeFilter === "all" ? galleryImages : galleryImages.filter((img) => img.category === activeFilter);

  // Handle file selection
  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Check if file is an image
    if (!file.type.startsWith("image/")) {
      alert("Mangyaring pumili lamang ng larawan.");
      return;
    }

    // Check file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert("Ang larawan ay masyadong malaki. Maximum na size ay 5MB.");
      return;
    }

    // Read and convert to base64
    const reader = new FileReader();
    reader.onload = (event) => {
      const base64 = event.target?.result as string;

      // Create new image object
      const newImage: GalleryImage = {
        id: Date.now(),
        url: base64,
        category: uploadForm.category,
        caption: uploadForm.caption || file.name,
        date: new Date().toLocaleDateString("fil-PH", { month: "long", year: "numeric" }),
      };

      // Get existing uploaded images
      const existingUploaded = localStorage.getItem(GALLERY_STORAGE_KEY);
      let uploadedImages: GalleryImage[] = [];
      if (existingUploaded) {
        try {
          uploadedImages = JSON.parse(existingUploaded);
        } catch (e) {
          console.error("Failed to parse existing images:", e);
        }
      }

      // Add new image
      uploadedImages.push(newImage);

      // Save to localStorage
      localStorage.setItem(GALLERY_STORAGE_KEY, JSON.stringify(uploadedImages));

      // Update state
      setGalleryImages([...defaultGalleryImages, ...uploadedImages]);

      // Close modal and reset
      setIsUploadModalOpen(false);
      setUploadForm({ caption: "", category: "santo" });
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    };
    reader.readAsDataURL(file);
  };

  // Delete image
  const deleteImage = (id: number) => {
    if (!confirm("Sigura ka na bang burahin ang larawang ito?")) return;

    // Get existing uploaded images
    const existingUploaded = localStorage.getItem(GALLERY_STORAGE_KEY);
    let uploadedImages: GalleryImage[] = [];
    if (existingUploaded) {
      try {
        uploadedImages = JSON.parse(existingUploaded);
      } catch (e) {
        console.error("Failed to parse existing images:", e);
      }
    }

    // Remove image from uploaded
    uploadedImages = uploadedImages.filter((img) => img.id !== id);

    // Save to localStorage
    localStorage.setItem(GALLERY_STORAGE_KEY, JSON.stringify(uploadedImages));

    // Update state
    setGalleryImages([...defaultGalleryImages, ...uploadedImages]);
  };

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <PageHero
        title="Gallery"
        subtitle="Mga larawan ng aming pananampalataya at tradisyon"
        backgroundImage={config.pageImages.galleryHero}
        icon="camera"
        height="md"
      />

      {/* Filter Section */}
      <ContentSection backgroundColor="cream" spacing="relaxed">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Filter Tabs */}
          <div className="w-full md:w-auto">
            <FilterTabs
              tabs={categoryTabs}
              activeValue={activeFilter}
              onChange={setActiveFilter}
              variant="buttons"
              size="md"
            />
          </div>

          {/* Upload Button */}
          <Button
            onClick={() => setIsUploadModalOpen(true)}
            className="text-white shadow-md hover:shadow-lg"
            style={{ backgroundColor: COLORS.gold, fontFamily: FONTS.sans, transition: "all 0.3s ease" }}
          >
            <Upload className={ICON.sm} style={{ marginRight: "0.5rem" }} />
            I-submit ang Larawan
          </Button>
        </div>
      </ContentSection>

      {/* Gallery Grid - Desktop Masonry */}
      <ContentSection backgroundColor="white" spacing="standard">
        {/* Masonry Layout for Desktop */}
        <div className="hidden md:block">
          <GalleryGrid images={filteredImages} />
        </div>

        {/* Grid Layout for Mobile */}
        <div className="md:hidden grid grid-cols-1 sm:grid-cols-2 gap-4">
          {filteredImages.map((image) => (
            <GalleryCard key={image.id} image={image} onDelete={deleteImage} allImages={galleryImages} />
          ))}
        </div>
      </ContentSection>

      {/* Stats Section */}
      <ContentSection backgroundColor="cream" spacing="relaxed">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 text-center">
          <div className="space-y-2">
            <div className="text-3xl md:text-4xl font-bold" style={{ fontFamily: FONTS.serif, color: COLORS.gold }}>
              {galleryImages.length}
            </div>
            <div className="text-sm" style={{ fontFamily: FONTS.sans, color: COLORS.muted }}>
              Kabuuang Larawan
            </div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl md:text-4xl font-bold" style={{ fontFamily: FONTS.serif, color: COLORS.gold }}>
              4
            </div>
            <div className="text-sm" style={{ fontFamily: FONTS.sans, color: COLORS.muted }}>
              Kategorya
            </div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl md:text-4xl font-bold" style={{ fontFamily: FONTS.serif, color: COLORS.gold }}>
              {galleryImages.length > defaultGalleryImages.length ? "+" + (galleryImages.length - defaultGalleryImages.length) : "0"}
            </div>
            <div className="text-sm" style={{ fontFamily: FONTS.sans, color: COLORS.muted }}>
              Na-upload
            </div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl md:text-4xl font-bold" style={{ fontFamily: FONTS.serif, color: COLORS.gold }}>
              2024
            </div>
            <div className="text-sm" style={{ fontFamily: FONTS.sans, color: COLORS.muted }}>
              Mula Simula
            </div>
          </div>
        </div>
      </ContentSection>

      {/* Call to Action */}
      <ContentSection backgroundColor="gold-light" spacing="standard">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center justify-center rounded-full mb-8" style={{ width: "4rem", height: "4rem", backgroundColor: `${COLORS.gold}20` }}>
            <Images className={ICON["2xl"]} style={{ color: COLORS.gold }} />
          </div>
          <h2
            className="mb-4"
            style={{
              fontFamily: FONTS.serif,
              fontSize: TYPOGRAPHY.h2.fontSize,
              color: COLORS.dark,
              fontWeight: TYPOGRAPHY.h2.fontWeight,
            }}
          >
            Ibahagi ang Iyong Mga Larawan
          </h2>
          <p className="mb-8 text-lg" style={{ fontFamily: FONTS.sans, color: COLORS.muted }}>
            May mga larawan ka ba mula sa aming mga pagdiriwang? Ibahagi ito sa komunidad at maging bahagi ng
            aming koleksyon.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => setIsUploadModalOpen(true)}
              className="text-white shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              style={{ backgroundColor: COLORS.gold, fontFamily: FONTS.sans, transition: "all 0.2s ease" }}
            >
              <Upload className={ICON.lg} style={{ marginRight: "0.5rem" }} />
              Mag-upload Ngayon
            </Button>
          </div>
        </div>
      </ContentSection>

      {/* Upload Modal */}
      {isUploadModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={() => setIsUploadModalOpen(false)}>
          <Card className="w-full max-w-md" onClick={(e) => e.stopPropagation()} style={{ backgroundColor: COLORS.white }}>
            <CardContent className={CARD.padding.lg}>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold" style={{ fontFamily: FONTS.serif, color: COLORS.dark }}>
                  Mag-upload ng Larawan
                </h3>
                <button
                  onClick={() => setIsUploadModalOpen(false)}
                  className="p-1 rounded-full hover:bg-gray-100 transition-colors"
                >
                  <X className={ICON.md} style={{ color: COLORS.muted }} />
                </button>
              </div>

              <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
                {/* File Input */}
                <div>
                  <Label style={{ fontFamily: FONTS.sans, color: COLORS.dark }}>Pumili ng Larawan</Label>
                  <div className="mt-2">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFileSelect}
                      className="hidden"
                      id="gallery-upload"
                    />
                    <label
                      htmlFor="gallery-upload"
                      className={`flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer transition-colors hover:bg-gray-50`}
                      style={{ borderColor: `${COLORS.gold}40` }}
                    >
                      <Upload className={ICON.xl} style={{ color: COLORS.gold, marginBottom: "0.5rem" }} />
                      <span className="text-sm text-center" style={{ fontFamily: FONTS.sans, color: COLORS.muted }}>
                        Mag-click dito o i-drag ang larawan
                      </span>
                      <span className="text-xs text-center mt-1" style={{ fontFamily: FONTS.sans, color: COLORS.muted }}>
                        PNG, JPG hanggang 5MB
                      </span>
                    </label>
                  </div>
                </div>

                {/* Category Select */}
                <div>
                  <Label style={{ fontFamily: FONTS.sans, color: COLORS.dark }}>Kategorya</Label>
                  <select
                    value={uploadForm.category}
                    onChange={(e) => setUploadForm({ ...uploadForm, category: e.target.value as any })}
                    className="w-full mt-2 p-3 border-2 rounded-lg focus:outline-none focus:ring-2"
                    style={{ borderColor: `${COLORS.gold}30`, fontFamily: FONTS.sans, focusRingColor: COLORS.gold }}
                  >
                    <option value="santo">Santo</option>
                    <option value="fiesta">Fiesta</option>
                    <option value="prusisyon">Prusisyon</option>
                    <option value="pamilya">Pamilya</option>
                  </select>
                </div>

                {/* Caption Input */}
                <div>
                  <Label style={{ fontFamily: FONTS.sans, color: COLORS.dark }}>Caption (Opsyonal)</Label>
                  <Input
                    type="text"
                    value={uploadForm.caption}
                    onChange={(e) => setUploadForm({ ...uploadForm, caption: e.target.value })}
                    placeholder="Ilagay ang caption ng larawan"
                    className="mt-2 border-2"
                    style={{ borderColor: `${COLORS.gold}30`, fontFamily: FONTS.sans }}
                  />
                </div>

                {/* Submit Button */}
                <Button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full text-white"
                  style={{ backgroundColor: COLORS.gold, fontFamily: FONTS.sans }}
                >
                  <Upload className={ICON.sm} style={{ marginRight: "0.5rem" }} />
                  I-upload ang Larawan
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      )}

    </div>
  );
}

// ========================================
// GALLERY CARD COMPONENT (Internal)
// ========================================
function GalleryCard({ image, onDelete, allImages }: { image: GalleryImage; onDelete?: (id: number) => void; allImages: GalleryImage[] }) {
  const [isOpen, setIsOpen] = useState(false);
  const isDefaultImage = defaultGalleryImages.some(img => img.id === image.id);

  return (
    <>
      <div
        className={`group relative overflow-hidden ${CARD.borderRadius.md} ${CARD.shadow.md} ${CARD.hover} cursor-pointer`}
        style={{ transition: "all 0.3s ease" }}
        onClick={() => setIsOpen(true)}
      >
        <img
          src={image.url}
          alt={image.caption || `Gallery image ${image.id}`}
          className="w-full h-auto object-cover duration-300 group-hover:scale-105"
          loading="lazy"
          style={{ transition: "transform 0.3s ease" }}
        />

        {/* Delete Button (for uploaded images only) */}
        {!isDefaultImage && onDelete && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete(image.id);
            }}
            className="absolute top-2 right-2 p-2 rounded-full bg-red-500 text-white opacity-0 group-hover:opacity-100 transition-opacity shadow-md hover:bg-red-600"
            style={{ transition: "opacity 0.2s ease" }}
          >
            <X className={ICON.sm} />
          </button>
        )}

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 duration-300 flex items-end" style={{ transition: "opacity 0.3s ease" }}>
          <div className={CARD.padding.md} style={{ width: "100%" }}>
            {image.category && (
              <span
                className="inline-block text-xs font-medium mb-2"
                style={{ backgroundColor: COLORS.gold, fontFamily: FONTS.sans, color: COLORS.white, padding: "0.25rem 0.5rem", borderRadius: "9999px" }}
              >
                {image.category}
              </span>
            )}
            {image.caption && <p className="text-white text-sm" style={{ fontFamily: FONTS.sans }}>{image.caption}</p>}
            {image.date && (
              <p className="text-white/60 text-xs mt-1" style={{ fontFamily: FONTS.sans }}>
                {image.date}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Lightbox */}
      <ImageLightbox
        images={allImages}
        initialIndex={allImages.findIndex((img) => img.id === image.id)}
        open={isOpen}
        onOpenChange={setIsOpen}
        showControls={true}
        allowDownload={true}
      />
    </>
  );
}
