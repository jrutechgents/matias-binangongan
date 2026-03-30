// Shared Components for San Matias Apostol Website
// These components can be used across all pages for consistency

// Design System Constants
export {
  COLORS,
  FONTS,
  TYPOGRAPHY,
  SPACING,
  CARD,
  BUTTON,
  ICON,
  BADGE,
  FORM,
  TRANSITION,
  getIconContainerStyles,
  getStatsStyles,
  DESIGN_TOKENS,
} from "./design-constants";

export { PageHero, SectionHeader, ContentSection, Axe } from "./PageHero";
export {
  Timeline,
  HorizontalTimeline,
  EventTimeline,
  type TimelineItem,
  type EventTimelineItem,
} from "./Timeline";
export { FilterTabs, CategoryPills, type FilterTab } from "./FilterTabs";
export { ImageLightbox, GalleryGrid, type GalleryImage } from "./ImageLightbox";

// Accessibility Components
export {
  SkipLink,
  SkipLinksGroup,
  MainContent,
  useFocusTrap,
  LiveAnnouncer,
  AccessibleButton,
  focusStyles,
} from "./SkipLink";

// Form Components
export {
  FormWrapper,
  FormField,
  AlertBanner,
  ProgressIndicator,
  SubmitButton,
} from "./FormWrapper";
