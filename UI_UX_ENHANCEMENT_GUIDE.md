# San Matias Apostol Catholic Website - UI/UX Enhancement Plan

## Executive Summary

This document provides a comprehensive UI/UX enhancement plan for the San Matias Apostol Catholic website. The enhancements focus on creating a cohesive design system, improving accessibility, adding interactive features, and ensuring consistency across all pages.

---

## Table of Contents

1. [Design System](#design-system)
2. [Shared Components Library](#shared-components-library)
3. [Page Enhancements](#page-enhancements)
4. [Accessibility Improvements](#accessibility-improvements)
5. [Interactive Features](#interactive-features)
6. [Implementation Checklist](#implementation-checklist)

---

## Design System

### Color Palette
```css
--gold: #C9A84C      /* Primary accent, CTAs, highlights */
--cream: #F5ECD7     /* Secondary backgrounds, prayer cards */
--off-white: #FAFAF8 /* Section backgrounds, form areas */
--navy: #1C1C1E      /* Headings, body text */
--muted: #717182     /* Secondary text, descriptions */
```

### Typography
```css
--font-serif: 'Playfair Display'  /* Headings, prayer content */
--font-sans: 'Inter'              /* UI elements, labels, navigation */
```

### Spacing System (Tailwind Scale)
- **Section Padding**: `py-20 md:py-28 lg:py-32` (80px/112px/128px)
- **Compact Sections**: `py-16 md:py-20` (64px/80px)
- **Hero Height**: `h-[calc(100vh-80px)] min-h-[600px]`
- **Grid Gaps**: `gap-6 md:gap-8` (24px/32px)
- **Content Gaps**: `space-y-4 md:space-y-6`

### Component Patterns

#### Section Header Pattern
```tsx
<SectionHeader
  icon={Cross}
  title="Section Title"
  description="Optional description text"
  badge="Optional Badge"
  align="center" // or "left", "right"
  separator={true}
/>
```

#### Card Hover Effects
```tsx
className="hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
```

#### Icon Badge Pattern
```tsx
<div className="w-12 h-12 rounded-xl flex items-center justify-center"
     style={{ backgroundColor: "#C9A84C" }}>
  <Icon className="w-6 h-6 text-white" />
</div>
```

---

## Shared Components Library

### Location
`src/app/components/shared/`

### Available Components

#### 1. PageHero
**File**: `PageHero.tsx`

Consistent hero section for all pages.

```tsx
<PageHero
  title="Page Title"
  subtitle="Page subtitle or description"
  backgroundImage="https://..."
  icon="cross" // or custom React element
  overlayOpacity="medium" // "light" | "medium" | "dark"
  height="md" // "sm" | "md" | "lg" | "full"
/>
```

**Props**:
- `title`: Page heading (string)
- `subtitle`: Page description (string)
- `backgroundImage`: Optional background image URL
- `icon`: Icon name or custom element
- `overlayOpacity`: Light/medium/dark gradient
- `height`: Hero section height
- `className`: Additional classes

#### 2. SectionHeader
**File**: `PageHero.tsx`

Reusable section header with icon and optional badge.

```tsx
<SectionHeader
  icon="heart" // or custom element
  title="Section Title"
  description="Optional description"
  badge="Badge Text"
  align="center" // "left" | "center" | "right"
  separator={true}
/>
```

#### 3. ContentSection
**File**: `PageHero.tsx`

Consistent section wrapper with proper spacing.

```tsx
<ContentSection
  backgroundColor="cream" // "white" | "cream" | "off-white" | "gold-light"
  spacing="standard" // "compact" | "standard" | "spacious"
>
  {/* Content */}
</ContentSection>
```

#### 4. Timeline
**File**: `Timeline.tsx`

Multiple timeline variants for different use cases.

```tsx
// Center alternating timeline
<Timeline items={timelineData} variant="center" />

// Left-aligned timeline
<Timeline items={timelineData} variant="left" />

// Right-aligned timeline
<Timeline items={timelineData} variant="right" />

// Horizontal timeline with navigation
<HorizontalTimeline
  items={timelineData}
  activeIndex={currentStep}
  onItemClick={handleStepChange}
/>

// Event timeline (for Fiesta page)
<EventTimeline events={eventData} />
```

**TimelineItem Type**:
```tsx
interface TimelineItem {
  year: string;
  event: string;
  description?: string;
  icon?: ReactElement;
}
```

**EventTimelineItem Type**:
```tsx
interface EventTimelineItem {
  day: string;
  time: string;
  event: string;
  description: string;
  location: string;
  completed?: boolean;
}
```

#### 5. FilterTabs
**File**: `FilterTabs.tsx`

Tab-based filtering component.

```tsx
<FilterTabs
  tabs={[
    { value: "all", label: "All", count: 10 },
    { value: "category1", label: "Category 1", count: 5 },
  ]}
  activeValue="all"
  onChange={(value) => setActiveFilter(value)}
  variant="buttons" // "buttons" | "pills" | "underline"
  size="md" // "sm" | "md" | "lg"
/>
```

#### 6. CategoryPills
**File**: `FilterTabs.tsx`

Pill-style category filters with multicolor support.

```tsx
<CategoryPills
  categories={categoryData}
  activeCategory="all"
  onCategoryChange={setCategory}
  colorVariant="gold" // "gold" | "multicolor"
/>
```

#### 7. ImageLightbox
**File**: `ImageLightbox.tsx`

Full-featured image lightbox with navigation.

```tsx
<ImageLightbox
  images={galleryImages}
  initialIndex={0}
  open={isOpen}
  onOpenChange={setIsOpen}
  showControls={true}
  allowDownload={true}
  allowShare={false}
/>
```

**GalleryImage Type**:
```tsx
interface GalleryImage {
  id: string | number;
  url: string;
  caption?: string;
  category?: string;
  date?: string;
  photographer?: string;
}
```

#### 8. GalleryGrid
**File**: `ImageLightbox.tsx`

Responsive grid gallery with built-in lightbox.

```tsx
<GalleryGrid
  images={galleryImages}
  columns={3} // 2 | 3 | 4
  gap="md" // "sm" | "md" | "lg"
  aspectRatio="auto" // "square" | "portrait" | "landscape" | "auto"
  showOverlay={true}
/>
```

#### 9. Accessibility Components
**File**: `SkipLink.tsx`

Skip links and focus management for accessibility.

```tsx
// At the top of your app
<SkipLinksGroup />

// Wrap main content
<MainContent>
  {/* Page content */}
</MainContent>

// Live announcer for screen readers
<LiveAnnouncer />

// Focus trap for modals
const { ref } = useFocusTrap(isModalOpen);
```

---

## Page Enhancements

### 1. Home.tsx (Already Enhanced)
**Status**: Complete

Uses Alert, Badge, Separator, Avatar, Skeleton components.

### 2. Gallery.tsx (Enhanced)
**Status**: Complete

**Enhancements**:
- Added `PageHero` component
- Added `FilterTabs` for category filtering
- Added `ImageLightbox` for full-screen viewing
- Added `ContentSection` wrappers for consistent spacing
- Added stats section
- Improved responsive behavior

**Key Features**:
- Lightbox with keyboard navigation (arrow keys, escape)
- Download functionality for images
- Thumbnail navigation in lightbox
- Image counter display
- Category filtering with item counts

### 3. AngKwento.tsx (Enhanced)
**Status**: Complete

**Enhancements**:
- Added `PageHero` component
- Added `Timeline` component for life events
- Added `SectionHeader` components
- Added `Accordion` for family traditions
- Added `ContentSection` wrappers
- Improved typography and spacing
- Added image cards with hover effects

**Key Features**:
- Center-aligned alternating timeline
- Expandable accordion for traditions
- Image cards with consistent styling
- Quick facts section
- Blockquote styling

### 4. Tradisyon.tsx (Enhanced)
**Status**: Complete

**Enhancements**:
- Added `PageHero` component
- Added `SectionHeader` components
- Added `Accordion` for detailed tradition information
- Added tradition cards with icons
- Added horizontal scrolling photo strip
- Added stats section
- Improved call-to-action section

**Key Features**:
- Grid of tradition cards
- Detailed accordion for each tradition
- Highlights badges on cards
- Horizontal scroll gallery
- Heritage statistics

### 5. Fiesta.tsx (Needs Minor Enhancement)
**Status**: Partial (Has good foundation)

**Recommended Enhancements**:
- Add `EventTimeline` component from shared library
- Add calendar integration with `Calendar` component
- Add countdown progress bar
- Improve mobile layout

**Sample Code**:
```tsx
import { EventTimeline } from "../components/shared";

// Replace existing program timeline with:
<EventTimeline events={programTimeline} />
```

### 6. Community.tsx (Needs Form Enhancement)
**Status**: Partial (Has good foundation)

**Recommended Enhancements**:
- Add form validation with `Form` component
- Add toast notifications with `Sonner` component
- Add post interaction (like, comment)
- Add pagination for posts
- Add share functionality

**Sample Code**:
```tsx
import { toast } from "sonner";

const handleSubmit = () => {
  // Submit logic
  toast.success("Naipasa ang iyong patotoo!");
};
```

---

## Accessibility Improvements

### WCAG 2.1 AA Compliance

#### 1. Skip Links
- Added `SkipLinksGroup` component
- Allows keyboard users to skip to main content
- Appears on focus for screen reader users

#### 2. Keyboard Navigation
- All interactive elements are keyboard accessible
- Visible focus indicators (`:focus-visible`)
- Logical tab order
- Escape key closes modals/lightboxes

#### 3. ARIA Labels
- Icons with meaning have `aria-label`
- Buttons have descriptive labels
- Live regions announce dynamic content

#### 4. Focus Management
- `useFocusTrap` hook for modals
- Focus returns to trigger after closing
- First focusable element receives focus on open

#### 5. Screen Reader Support
- `LiveAnnouncer` component for announcements
- Semantic HTML elements
- Proper heading hierarchy

### Adding Accessibility to Your Pages

```tsx
// 1. Import accessibility components
import { SkipLinksGroup, MainContent, LiveAnnouncer } from "../components/shared";

// 2. Add to root layout
function App() {
  return (
    <>
      <SkipLinksGroup />
      <LiveAnnouncer />
      <Navigation />
      <MainContent>
        {/* Page content */}
      </MainContent>
      <Footer />
    </>
  );
}

// 3. Add ARIA labels to interactive elements
<button
  aria-label="Magbukas ng lightbox"
  onClick={openLightbox}
>
  <Maximize2 className="w-5 h-5" />
</button>

// 4. Use semantic HTML
<section aria-labelledby="section-title">
  <h2 id="section-title">Section Title</h2>
  {/* Content */}
</section>
```

---

## Interactive Features

### 1. Image Lightbox
- Keyboard navigation (arrow keys, escape)
- Download functionality
- Share functionality (Web Share API)
- Thumbnail navigation
- Image counter
- Full screen mode

### 2. Accordion
- Smooth expand/collapse animations
- Keyboard accessible
- ARIA attributes for screen readers
- Multiple items can be open

### 3. Filter Tabs
- Active state styling
- Item counts
- Keyboard navigation
- Smooth transitions

### 4. Timeline
- Alternating layout (center variant)
- Animated dots
- Responsive design
- Horizontal variant with progress

### 5. Toast Notifications
```tsx
import { toast } from "sonner";

// Success toast
toast.success("Naipasa ang iyong patotoo!");

// Error toast
toast.error("May maling nangyari. Pakisubok muli.");

// Info toast
toast.info("Na-save ang iyong pagbabago.");

// Promise toast
toast.promise(submitForm(), {
  loading: "Nagse-send...",
  success: "Naipasa!",
  error: "Nabigo ang pagse-send.",
});
```

---

## Implementation Checklist

### Phase 1: Shared Components (Priority: High)
- [x] Create `PageHero.tsx`
- [x] Create `Timeline.tsx`
- [x] Create `FilterTabs.tsx`
- [x] Create `ImageLightbox.tsx`
- [x] Create `SkipLink.tsx`
- [x] Create shared index file

### Phase 2: Page Enhancements (Priority: High)
- [x] Enhance `Gallery.tsx`
- [x] Enhance `AngKwento.tsx`
- [x] Enhance `Tradisyon.tsx`
- [ ] Enhance `Fiesta.tsx` with EventTimeline
- [ ] Enhance `Community.tsx` with form validation

### Phase 3: Accessibility (Priority: High)
- [ ] Add skip links to root layout
- [ ] Add live announcer to root layout
- [ ] Verify keyboard navigation on all pages
- [ ] Test with screen reader
- [ ] Add ARIA labels to all interactive elements

### Phase 4: Additional Features (Priority: Medium)
- [ ] Add toast notifications with Sonner
- [ ] Add loading skeletons with Skeleton
- [ ] Add progress indicators for long operations
- [ ] Add form validation with react-hook-form
- [ ] Add date picker for event scheduling

### Phase 5: Testing & Refinement (Priority: High)
- [ ] Cross-browser testing
- [ ] Mobile responsiveness testing
- [ ] Accessibility audit
- [ ] Performance optimization
- [ ] User acceptance testing

---

## Code Examples

### Creating a New Page with Shared Components

```tsx
import { PageHero, ContentSection, SectionHeader } from "../components/shared";
import { Card, CardContent } from "../components/ui/card";

export function NewPage() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <PageHero
        title="Bagong Pahina"
        subtitle="Deskripsyon ng pahina"
        icon="heart"
        height="md"
      />

      {/* Content Section */}
      <ContentSection backgroundColor="white" spacing="standard">
        <SectionHeader
          icon="sparkles"
          title=" seksyon Title"
          description="Description ng seksyon"
          align="center"
          badge="Badge"
        />

        {/* Your content here */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Cards or other content */}
        </div>
      </ContentSection>
    </div>
  );
}
```

### Using the Accordion Component

```tsx
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../components/ui/accordion";

<Accordion type="single" collapsible className="space-y-4">
  <AccordionItem value="item-1" className="border rounded-xl px-6">
    <AccordionTrigger className="py-4">
      Accordion Title
    </AccordionTrigger>
    <AccordionContent className="pb-4">
      Accordion content goes here...
    </AccordionContent>
  </AccordionItem>
</Accordion>
```

### Using Toast Notifications

```tsx
import { toast } from "sonner";
import { Toaster } from "../components/ui/sonner";

// In your root layout
<Toaster position="top-right" richColors />

// In your components
<button onClick={() => toast.success("Tagumpay!")}>
  Show Toast
</button>
```

---

## Design Guidelines

### Button Styles
```tsx
// Primary button
<Button
  style={{ backgroundColor: "#C9A84C", fontFamily: "var(--font-sans)" }}
  className="text-white"
>
  Button Label
</Button>

// Outline button
<Button
  variant="outline"
  style={{ borderColor: "#C9A84C", color: "#C9A84C", fontFamily: "var(--font-sans)" }}
>
  Button Label
</Button>
```

### Card Styles
```tsx
<Card className="shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-none">
  <CardContent className="p-6">
    {/* Card content */}
  </CardContent>
</Card>
```

### Badge Styles
```tsx
<Badge
  style={{ backgroundColor: "#C9A84C", color: "white", fontFamily: "var(--font-sans)" }}
>
  Badge Label
</Badge>
```

---

## Best Practices

### 1. Use Semantic HTML
```tsx
// Good
<section aria-labelledby="section-heading">
  <h2 id="section-heading">Section Title</h2>
</section>

// Avoid
<div>
  <h2>Section Title</h2>
</div>
```

### 2. Provide Alt Text for Images
```tsx
<img
  src="..."
  alt="Imahen ni San Matias Apostol" // Descriptive alt text
  loading="lazy" // Performance optimization
/>
```

### 3. Use Proper Heading Hierarchy
```tsx
<h1>Page Title (one per page)</h1>
  <section>
    <h2>Section Title</h2>
    <h3>Subsection Title</h3>
  </section>
```

### 4. Maintain Color Contrast
- Normal text: 4.5:1 minimum
- Large text: 3:1 minimum
- Interactive elements: 3:1 minimum

### 5. Test Keyboard Navigation
- Tab through interactive elements
- Verify logical order
- Ensure visible focus indicators
- Test escape key closes modals

---

## Performance Optimizations

### Image Loading
- Use `loading="lazy"` for below-fold images
- Use `loading="eager"` for above-fold (hero) images
- Consider responsive images with srcset

### Code Splitting
- Components are already modular
- Lazy load heavy components when needed

### CSS
- Use Tailwind's utility classes
- Minimal custom CSS needed
- Consistent spacing with scale

---

## Browser Support

### Target Browsers
- Chrome (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)
- Edge (last 2 versions)
- Mobile Safari (iOS 14+)
- Chrome Mobile (Android 10+)

### Progressive Enhancement
- Core functionality works everywhere
- Enhanced experience in modern browsers
- Graceful degradation for older browsers

---

## File Structure

```
src/app/
├── components/
│   ├── shared/
│   │   ├── PageHero.tsx        # Hero section & content wrapper
│   │   ├── Timeline.tsx        # Timeline components
│   │   ├── FilterTabs.tsx      # Filter & category pills
│   │   ├── ImageLightbox.tsx   # Gallery lightbox & grid
│   │   ├── SkipLink.tsx        # Accessibility components
│   │   └── index.ts            # Shared exports
│   ├── ui/                     # shadcn components
│   ├── Navigation.tsx
│   ├── Footer.tsx
│   └── FloatingPrayerButton.tsx
├── pages/
│   ├── Home.tsx               # Enhanced
│   ├── AngKwento.tsx          # Enhanced
│   ├── Tradisyon.tsx          # Enhanced
│   ├── Fiesta.tsx             # Needs minor update
│   ├── Community.tsx          # Needs form work
│   ├── Gallery.tsx            # Enhanced
│   └── Panalangin.tsx         # Already styled
└── lib/
    └── utils.ts               # Utility functions
```

---

## Next Steps

1. **Update Fiesta.tsx**: Replace the existing timeline with `EventTimeline` component
2. **Enhance Community.tsx**: Add form validation and toast notifications
3. **Add Skip Links**: Implement in root layout
4. **Test Accessibility**: Run through all pages with keyboard and screen reader
5. **Cross-Browser Testing**: Test on all target browsers

---

## Support & Maintenance

### Adding New Pages
1. Copy the structure from enhanced pages
2. Use shared components for consistency
3. Follow spacing and typography guidelines
4. Test accessibility before deployment

### Updating Design Tokens
- All colors and fonts are documented at the top of this file
- Update components when design tokens change
- Maintain consistency across all pages

### Questions?
Refer to shadcn documentation: https://ui.shadcn.com/docs
