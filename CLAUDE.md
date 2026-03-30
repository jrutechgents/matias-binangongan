# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A multi-page Catholic website for "San Matias Apostol" - a religious community site in Binangonan, Rizal, Philippines. The site is built with React, Vite, and Tailwind CSS, featuring Tagalog language content about Catholic traditions, stories (kwento), prayers (panalangin), and community events (fiesta).

## Development Commands

```bash
npm i              # Install dependencies
npm run dev        # Start Vite development server
npm run build      # Build for production
```

## Architecture

### Routing (React Router v7)
- Uses `react-router` with `createBrowserRouter` for client-side routing
- Routes defined in `src/app/routes.tsx`
- All routes share a common layout via `Root` component which wraps pages with Navigation, Footer, and FloatingPrayerButton

### Page Structure
```
src/app/
├── App.tsx              # Main app with RouterProvider
├── routes.tsx           # Route definitions
├── pages/
│   ├── Root.tsx         # Layout wrapper (Nav, Main, Footer, FloatingButton)
│   ├── Home.tsx         # Landing page
│   ├── AngKwento.tsx    # Story/about page
│   ├── Tradisyon.tsx    # Traditions page
│   ├── Fiesta.tsx       # Festival/events page
│   ├── Panalangin.tsx   # Prayers page
│   ├── Community.tsx    # Community page
│   └── Gallery.tsx      # Photo gallery
├── components/
│   ├── Navigation.tsx   # Header with responsive menu
│   ├── Footer.tsx       # Site footer
│   ├── FloatingPrayerButton.tsx  # FAB linking to prayers
│   └── ui/              # Shadcn/ui component library
```

### Styling & Theme

**Tailwind CSS v4** with custom design tokens in `src/styles/theme.css`:

- **Custom CSS variables** for San Matias branding:
  - `--gold: #C9A84C` (primary accent color)
  - `--cream: #F5ECD7` (card backgrounds)
  - `--off-white: #FAFAF8` (background)
  - `--navy: #1C1C1E` (text/foreground)

- **Font variables**:
  - `--font-serif: 'Playfair Display', serif` (headings)
  - `--font-sans: 'Inter', sans-serif` (body text)

Use inline styles with CSS variables for brand colors:
```tsx
style={{ backgroundColor: "var(--gold)" }}
style={{ fontFamily: "var(--font-serif)" }}
```

**Path alias**: `@/` resolves to `src/` directory (configured in vite.config.ts)

### Component Libraries

- **Radix UI**: Primitives for accessible components (`@radix-ui/react-*`)
- **shadcn/ui**: Pre-built UI components in `src/app/components/ui/`
- **Motion/Framer Motion**: Animations via `motion` package
- **Lucide React**: Icons (`Cross`, `Flame`, `Calendar`, `Heart`, etc.)
- **MUI**: Also present but Radix + shadcn/ui is preferred

### Key Patterns

1. **Navigation**: `Navigation.tsx` uses scroll detection to change header style from transparent to white on scroll. It tracks `isHome` conditionally.

2. **Links**: Use `react-router`'s `<Link to="/path">` for navigation (not `<a>` tags)

3. **Floating Action Button**: Always-visible prayer button in bottom-right corner linking to `/panalangin`

4. **Responsive Design**: Mobile-first with breakpoints (`md:`, `lg:`). Mobile menu is a collapsible drawer.

5. **Language**: All content is in Tagalog - maintain language consistency when adding/modifying content
