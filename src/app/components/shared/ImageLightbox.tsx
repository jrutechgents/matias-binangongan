import { useState, useEffect, useCallback } from "react";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "../ui/dialog";
import { Button } from "../ui/button";
import { ChevronLeft, ChevronRight, X, Download, Share2, Maximize2 } from "lucide-react";
import { cn } from "../ui/utils";

// ========================================
// DESIGN CONSTANTS
// ========================================
const COLORS = {
  gold: "#C9A84C",
};

const FONTS = {
  sans: "var(--font-sans)",
  serif: "var(--font-serif)",
};

// ========================================
// IMAGE GALLERY ITEM TYPE
// ========================================
export interface GalleryImage {
  id: string | number;
  url: string;
  caption?: string;
  category?: string;
  date?: string;
  photographer?: string;
}

// ========================================
// IMAGE LIGHTBOX COMPONENT
// ========================================
interface ImageLightboxProps {
  images: GalleryImage[];
  initialIndex?: number;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  trigger?: React.ReactNode;
  showControls?: boolean;
  allowDownload?: boolean;
  allowShare?: boolean;
  className?: string;
}

export function ImageLightbox({
  images,
  initialIndex = 0,
  open: controlledOpen,
  onOpenChange,
  trigger,
  showControls = true,
  allowDownload = true,
  allowShare = false,
  className,
}: ImageLightboxProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  const isOpen = controlledOpen !== undefined ? controlledOpen : internalOpen;

  const handleOpenChange = useCallback(
    (newOpen: boolean) => {
      if (onOpenChange) {
        onOpenChange(newOpen);
      } else {
        setInternalOpen(newOpen);
      }
      // Reset index when closing
      if (!newOpen) {
        setCurrentIndex(initialIndex);
      }
    },
    [onOpenChange, initialIndex]
  );

  const currentImage = images[currentIndex];

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        goToPrevious();
      } else if (e.key === "ArrowRight") {
        goToNext();
      } else if (e.key === "Escape") {
        handleOpenChange(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, currentIndex]);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const goToIndex = (index: number) => {
    setCurrentIndex(index);
  };

  const handleDownload = () => {
    if (!currentImage) return;
    const link = document.createElement("a");
    link.href = currentImage.url;
    link.download = `san-matias-gallery-${currentImage.id}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleShare = async () => {
    if (navigator.share && currentImage) {
      try {
        await navigator.share({
          title: currentImage.caption || "San Matias Apostol Gallery",
          url: currentImage.url,
        });
      } catch (err) {
        console.log("Share canceled or failed");
      }
    }
  };

  if (!currentImage) return null;

  const triggerNode = trigger || (
    <Button
      variant="outline"
      size="icon"
      className="rounded-full"
      style={{ borderColor: COLORS.gold, color: COLORS.gold }}
    >
      <Maximize2 className="w-4 h-4" />
    </Button>
  );

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      {trigger && <DialogTrigger asChild>{triggerNode}</DialogTrigger>}
      <DialogContent
        className={cn(
          "max-w-6xl w-full p-0 bg-black/95 border-none",
          className
        )}
        style={{ maxHeight: "90vh" }}
      >
        {/* Close Button */}
        <button
          onClick={() => handleOpenChange(false)}
          className="absolute top-4 right-4 z-50 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
          aria-label="Close lightbox"
        >
          <X className="w-6 h-6 text-white" />
        </button>

        {/* Navigation Controls */}
        {showControls && images.length > 1 && (
          <>
            <button
              onClick={goToPrevious}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-6 h-6 text-white" />
            </button>
            <button
              onClick={goToNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
              aria-label="Next image"
            >
              <ChevronRight className="w-6 h-6 text-white" />
            </button>
          </>
        )}

        {/* Action Buttons */}
        <div className="absolute top-4 left-4 z-50 flex gap-2">
          {allowDownload && (
            <Button
              onClick={handleDownload}
              variant="ghost"
              size="icon"
              className="bg-white/10 hover:bg-white/20 text-white"
              aria-label="Download image"
            >
              <Download className="w-5 h-5" />
            </Button>
          )}
          {allowShare && (
            <Button
              onClick={handleShare}
              variant="ghost"
              size="icon"
              className="bg-white/10 hover:bg-white/20 text-white"
              aria-label="Share image"
            >
              <Share2 className="w-5 h-5" />
            </Button>
          )}
        </div>

        {/* Main Image */}
        <div className="relative flex items-center justify-center h-full max-h-[85vh]">
          <img
            src={currentImage.url}
            alt={currentImage.caption || `Gallery image ${currentIndex + 1}`}
            className="max-w-full max-h-[85vh] object-contain"
            loading="eager"
          />

          {/* Image Info Overlay */}
          {(currentImage.caption || currentImage.category || currentImage.date) && (
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
              {currentImage.category && (
                <span
                  className="inline-block px-3 py-1 rounded-full text-xs font-medium mb-2"
                  style={{ backgroundColor: COLORS.gold, fontFamily: FONTS.sans, color: "white" }}
                >
                  {currentImage.category}
                </span>
              )}
              {currentImage.caption && (
                <h3
                  className="text-white text-lg md:text-xl font-semibold mb-1"
                  style={{ fontFamily: FONTS.serif }}
                >
                  {currentImage.caption}
                </h3>
              )}
              <div className="flex items-center gap-4 text-white/70 text-sm" style={{ fontFamily: FONTS.sans }}>
                {currentImage.date && <span>{currentImage.date}</span>}
                {currentImage.photographer && <span>Photo by {currentImage.photographer}</span>}
              </div>
            </div>
          )}
        </div>

        {/* Thumbnail Navigation */}
        {images.length > 1 && (
          <div className="absolute bottom-0 left-0 right-0 p-4 flex justify-center gap-2 overflow-x-auto">
            {images.map((image, index) => (
              <button
                key={image.id}
                onClick={() => goToIndex(index)}
                className={cn(
                  "flex-shrink-0 w-12 h-12 rounded-lg overflow-hidden border-2 transition-all",
                  index === currentIndex
                    ? "border-[#C9A84C] scale-110"
                    : "border-transparent opacity-50 hover:opacity-100"
                )}
                aria-label={`Go to image ${index + 1}`}
              >
                <img
                  src={image.url}
                  alt=""
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </button>
            ))}
          </div>
        )}

        {/* Image Counter */}
        {images.length > 1 && (
          <div className="absolute top-4 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full bg-black/50 text-white text-sm font-medium">
            <span style={{ fontFamily: FONTS.sans }}>
              {currentIndex + 1} / {images.length}
            </span>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

// ========================================
// GALLERY GRID WITH LIGHTBOX
// ========================================
interface GalleryGridProps {
  images: GalleryImage[];
  columns?: 2 | 3 | 4;
  gap?: "sm" | "md" | "lg";
  aspectRatio?: "square" | "portrait" | "landscape" | "auto";
  showOverlay?: boolean;
  className?: string;
}

export function GalleryGrid({
  images,
  columns = 3,
  gap = "md",
  aspectRatio = "auto",
  showOverlay = true,
  className,
}: GalleryGridProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const gapClasses = {
    sm: "gap-2",
    md: "gap-4",
    lg: "gap-6",
  };

  const aspectRatioClasses = {
    square: "aspect-square",
    portrait: "aspect-[3/4]",
    landscape: "aspect-[4/3]",
    auto: "aspect-auto",
  };

  return (
    <>
      <div
        className={cn(
          "grid",
          `grid-cols-1 sm:grid-cols-2 lg:grid-cols-${columns}`,
          gapClasses[gap],
          className
        )}
      >
        {images.map((image, index) => (
          <GalleryCard
            key={image.id}
            image={image}
            aspectRatio={aspectRatio}
            showOverlay={showOverlay}
            onClick={() => setLightboxIndex(index)}
          />
        ))}
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <ImageLightbox
          images={images}
          initialIndex={lightboxIndex}
          open={lightboxIndex !== null}
          onOpenChange={(open) => !open && setLightboxIndex(null)}
        />
      )}
    </>
  );
}

// ========================================
// GALLERY CARD COMPONENT
// ========================================
interface GalleryCardProps {
  image: GalleryImage;
  aspectRatio?: "square" | "portrait" | "landscape" | "auto";
  showOverlay?: boolean;
  onClick?: () => void;
  className?: string;
}

function GalleryCard({
  image,
  aspectRatio = "auto",
  showOverlay = true,
  onClick,
  className,
}: GalleryCardProps) {
  const aspectRatioClasses: Record<typeof aspectRatio, string> = {
    square: "aspect-square",
    portrait: "aspect-[3/4]",
    landscape: "aspect-[4/3]",
    auto: "aspect-auto",
  };

  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer",
        aspectRatioClasses[aspectRatio],
        className
      )}
      onClick={onClick}
    >
      <img
        src={image.url}
        alt={image.caption || `Gallery image ${image.id}`}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        loading="lazy"
      />

      {/* Overlay */}
      {showOverlay && (
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
          <div className="p-4 w-full">
            {image.category && (
              <span
                className="inline-block px-2 py-1 rounded-full text-xs font-medium mb-2"
                style={{ backgroundColor: COLORS.gold, fontFamily: FONTS.sans, color: "white" }}
              >
                {image.category}
              </span>
            )}
            {image.caption && (
              <p className="text-white text-sm" style={{ fontFamily: FONTS.sans }}>
                {image.caption}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Expand Icon on Hover */}
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="p-4 rounded-full bg-white/20 backdrop-blur-sm">
          <Maximize2 className="w-6 h-6 text-white" />
        </div>
      </div>
    </div>
  );
}
