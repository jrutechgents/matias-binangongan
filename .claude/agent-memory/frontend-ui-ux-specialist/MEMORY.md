# San Matias Apostol Catholic Website - Project Memory

## Design System

### Colors (from design-constants.ts)
- **Gold Accent**: `#C9A84C` - Primary accent, CTAs, highlights
- **Gold Hover**: `#A68635` - Hover state for gold elements
- **Cream Background**: `#F5ECD7` - Secondary backgrounds, prayer cards
- **Off-white Background**: `#FAFAF8` - Section backgrounds, form area
- **Dark Text**: `#1C1C1E` - Headings, body text
- **Muted Text**: `#717182` - Secondary text, descriptions
- **White**: `#FFFFFF` - Pure white

### Typography (from design-constants.ts)
- **Serif (headings)**: `'Playfair Display'` - Used for titles, prayer content
- **Sans-serif (body)**: `'Inter'` - Used for UI elements, labels, navigation
- **Hero**: `clamp(2.5rem, 5vw, 4rem)` - Hero titles
- **H1**: `clamp(2rem, 4vw, 3rem)` - Main page headings
- **H2**: `clamp(1.75rem, 4vw, 2.5rem)` - Section headings
- **H3**: `1.5rem` - Card/subsection headings
- **Body**: `1rem` with `1.7` line height
- **Body Large**: `1.125rem` with `1.7` line height
- **Small**: `0.875rem` with `1.5` line height

### CSS Variables
- Font references use `var(--font-serif)` and `var(--font-sans)`
- Colors available via COLORS object from design-constants.ts

### Design Constants File
**Location**: `src/app/components/shared/design-constants.ts`
- Centralized design tokens for consistent UI
- Export: `COLORS`, `FONTS`, `TYPOGRAPHY`, `SPACING`, `CARD`, `BUTTON`, `ICON`, `BADGE`, `FORM`, `TRANSITION`
- Utility functions: `getIconContainerStyles()`, `getStatsStyles()`

### Icon Sizes (from ICON constant)
- **xs**: `w-3 h-3`
- **sm**: `w-4 h-4`
- **md**: `w-5 h-5`
- **lg**: `w-6 h-6`
- **xl**: `w-7 h-7`
- **2xl**: `w-8 h-8`
- **3xl**: `w-10 h-10`
- **4xl**: `w-12 h-12`
- **5xl**: `w-14 h-14`
- **6xl**: `w-16 h-16`

### Aesthetic Goals
- Serene, prayerful atmosphere
- Catholic aesthetic with modern usability
- Visual harmony through balanced use of gold accent

## Project Structure

### UI Components Location
`src/app/components/ui/` - All shadcn UI components

### Pages Location
`src/app/pages/` - All page components including Home.tsx

### Shared Components Location
`src/app/components/shared/` - All shared UI components and design constants

## Spacing System (Tailwind Scale)

### Section Padding (ContentSection component)
- **compact**: `py-12 md:py-16` (48px/64px)
- **relaxed**: `py-14 md:py-20` (56px/80px)
- **standard**: `py-16 md:py-20 lg:py-24` (64px/80px/96px)
- **spacious**: `py-20 md:py-28 lg:py-32` (80px/112px/128px)

### Section Header Spacing
- **Bottom margin**: `mb-10 md:mb-12` (40px/48px)
- **Internal spacing**: `space-y-4` for title/badge/description group

### Container Spacing
- **Grid gaps**: `gap-6` for standard 3-column layouts
- **Stats grid**: `gap-4 md:gap-6` for 4-column stats
- **Content gaps**: `space-y-4 md:space-y-6` for lists

## Component Patterns

### Card Standards (from CARD constant)
- **Border radius**: `rounded-lg` (sm), `rounded-xl` (md - default), `rounded-2xl` (lg)
- **Padding**: `p-4` (sm), `p-6` (md), `p-6 md:p-8` (lg), `p-8 md:p-12` (xl)
- **Shadow**: `shadow-md`, `shadow-lg`, `shadow-xl`
- **Hover**: `hover:shadow-xl hover:-translate-y-1 transition-all duration-300`

### Button Standards (from BUTTON constant)
- **Sizes**: sm (`px-3 py-1.5`), md (`px-5 py-2.5`), lg (`px-6 py-3`)
- **Border radius**: `rounded-xl` (default)
- **Primary**: gold background, white text
- **Outline**: gold border, gold text
- **Transition**: `transition-all duration-200`

### Badge Standards (from BADGE constant)
- **Sizes**: sm (`px-2 py-0.5`), md (`px-3 py-1`), lg (`px-4 py-1.5`)
- **Border radius**: `rounded-full`
- **Variants**: primary, outline, ghost

### Form Standards (from FORM constant)
- **Input padding**: `px-4 py-3`
- **Border radius**: `rounded-xl`
- **Border**: `border-2`
- **Focus ring**: `focus:ring-2 focus:ring-[#C9A84C]/20`

## Language & Content
- **Filipino/Tagalog** language for content
- Target audience: Catholic community in Binangonan, Rizal, Philippines
- Feast day: February 15-24 (Novenena), February 24 (Feast Day)

## shadcn Components Used
- Alert (announcement banner)
- Badge (category tags, status indicators)
- Separator (section dividers)
- Avatar (testimonials)
- Skeleton (image loading states)
- Card (feature cards, testimonials)
- Accordion (expandable content sections)
- Button (CTAs, navigation)
- Dialog (modals, lightboxes)
- Input, Textarea, Label (forms)
- Select (dropdowns)

## Shared Components Library
Location: `src/app/components/shared/`

### Available Components
- **design-constants.ts**: Centralized design tokens
- **PageHero**: Consistent hero sections for all pages
- **SectionHeader**: Reusable section headers with icon/badge
- **ContentSection**: Section wrapper with proper spacing
- **Timeline**: Center, left, right, horizontal, and event timelines
- **FilterTabs**: Button/pill/underline filter tabs
- **CategoryPills**: Multicolor category filters
- **ImageLightbox**: Full-featured gallery lightbox
- **GalleryGrid**: Responsive grid with lightbox
- **FormWrapper**: Form with loading/success/error states
- **FormField**: Consistent form field wrapper
- **AlertBanner**: Info/success/warning/error alerts
- **SubmitButton**: Submit button with loading state

## UI Consistency Updates (March 2026)
All pages have been updated to use the centralized design constants:
- All pages import from `../components/shared` for COLORS, FONTS, ICON, CARD, BUTTON, BADGE, FORM, TYPOGRAPHY
- Consistent icon sizes using ICON constant (xs, sm, md, lg, xl, 2xl, 3xl, 4xl, 5xl)
- Consistent card padding and border radius using CARD constant
- Consistent button styling using BUTTON constant
- Consistent badge styling using BADGE constant
- Consistent typography using TYPOGRAPHY constant
- Consistent form styling using FORM constant

## Project Structure

### UI Components Location
`src/app/components/ui/` - All shadcn UI components

### Pages Location
`src/app/pages/` - All page components including Home.tsx

## Spacing System (Tailwind Scale)

### Section Padding (ContentSection component)
- **compact**: `py-12 md:py-16` (48px/64px)
- **relaxed**: `py-14 md:py-20` (56px/80px)
- **standard**: `py-16 md:py-20 lg:py-24` (64px/80px/96px)
- **spacious**: `py-20 md:py-28 lg:py-32` (80px/112px/128px)

### Section Header Spacing
- **Bottom margin**: `mb-10 md:mb-12` (40px/48px)
- **Internal spacing**: `space-y-4` for title/badge/description group
- **Icon container**: `w-14 h-14 md:w-16 md:h-16`

### Container Spacing
- **Grid gaps**: `gap-6` for standard 3-column layouts, `gap-8 md:gap-12` for 2-column layouts
- **Stats grid**: `gap-4 md:gap-6` for 4-column stats
- **Content gaps**: `space-y-4 md:space-y-6` for lists
- **Card padding**: `p-6` standard, `p-4 md:p-6` for smaller cards, `p-6 md:p-8` for large cards

### Content Margin
- **Section headers**: `mb-10 md:mb-12` before content
- **Text spacing**: `space-y-3` for title/badge/description groups
- **Hero spacing**: `py-16` for visual separators
- **Form field spacing**: `space-y-5` for form fields, `mb-2` for labels

## Component Patterns

### Section Header Pattern
Uses SectionHeader component from shared library with:
- Icon with optional separator lines
- Optional Badge
- Bottom margin: `mb-10 md:mb-12`
- Internal spacing: `space-y-4`

### Card Hover Effects
- `hover:shadow-2xl transition-all duration-300 hover:-translate-y-1`
- For cards with images: `group-hover:scale-105` on image container

### Icon Badge Pattern
```tsx
<div className="w-14 h-14 rounded-xl flex items-center justify-center"
     style={{ backgroundColor: "#C9A84C" }}>
  <Icon className="w-7 h-7 text-white" />
</div>
```

### Grid Spacing Standards
- **2-column layouts**: `gap-8 md:gap-12` (32px/48px)
- **3-column layouts**: `gap-6` (24px)
- **4-column layouts**: `gap-4 md:gap-6` (16px/24px)
- **Masonry gutter**: `1.25rem` (20px)

### Card Padding Standards
- **Standard cards**: `p-6`
- **Compact cards**: `p-4 md:p-6`
- **Large cards**: `p-6 md:p-8`
- **Timeline cards**: `p-5 md:p-6`

## Language & Content
- **Filipino/Tagalog** language for content
- Target audience: Catholic community in Binangonan, Rizal, Philippines
- Feast day: May 3-11 (Novenena), May 11 (Feast Day)

## shadcn Components Used
- Alert (announcement banner)
- Badge (category tags, status indicators)
- Separator (section dividers)
- Avatar (testimonials)
- Skeleton (image loading states)
- Card (feature cards, testimonials)
- Accordion (expandable content sections)
- Button (CTAs, navigation)
- Dialog (modals, lightboxes)
- Input, Textarea, Label (forms)
- Select (dropdowns)

## Shared Components Library
Location: `src/app/components/shared/`

### Available Components
- **PageHero**: Consistent hero sections for all pages
- **SectionHeader**: Reusable section headers with icon/badge
- **ContentSection**: Section wrapper with proper spacing
- **Timeline**: Center, left, right, horizontal, and event timelines
- **FilterTabs**: Button/pill/underline filter tabs
- **CategoryPills**: Multicolor category filters
- **ImageLightbox**: Full-featured gallery lightbox
- **GalleryGrid**: Responsive grid with lightbox
- **SkipLinksGroup**: Accessibility skip links
- **MainContent**: Main wrapper with skip target
- **useFocusTrap**: Focus management hook for modals
- **LiveAnnouncer**: Screen reader announcements

## Pages Enhancement Status
- **Home.tsx**: Complete (uses Alert, Badge, Separator, Avatar, Skeleton)
- **Gallery.tsx**: Enhanced (uses PageHero, FilterTabs, ImageLightbox)
- **AngKwento.tsx**: Enhanced (uses PageHero, Timeline, SectionHeader, Accordion)
- **Tradisyon.tsx**: Enhanced (uses PageHero, SectionHeader, Accordion)
- **Fiesta.tsx**: Enhanced (uses EventTimeline)
- **Community.tsx**: Enhanced (uses CategoryPills, FormWrapper)
- **Panalangin.tsx**: Enhanced (uses PageHero, SectionHeader)

## Navigation & Footer Spacing
- **Navigation height**: `h-16 md:h-20` (64px/80px)
- **Footer padding**: `py-16 md:py-20`
- **Footer grid gap**: `gap-12`
- **Footer bottom bar**: `py-6`
