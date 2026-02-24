# Design System — Opino

> **LOGIC:** When building a specific page, first check `design-system/opino/pages/[page-name].md`.
> If that file exists, its rules **override** this Master file.
> If not, strictly follow the rules below.

---

**Project:** Opino — Plateforme de sondages 100% anonymes
**Generated:** 2026-02-24
**Stack:** Next.js 15 (App Router) + Tailwind CSS + shadcn/ui (New York) + Framer Motion
**Icons:** Lucide React
**Charts:** Recharts

---

## 1. Brand Identity

### Logo & Name
- **Name:** Opino
- **Tagline:** "Donnez votre avis, 100% anonyme"
- **Personality:** Trustworthy, friendly, modern, privacy-first
- **Tone of voice:** Reassuring, simple, direct

### Core Values (reflected in UI)
| Value | UI Expression |
|-------|---------------|
| Anonymat | Shield icons, badges "100% anonyme", no user avatars |
| Simplicite | Clean layouts, minimal steps, clear CTAs |
| Confiance | Green color (trust), lock icons, RGPD badges |
| Instantaneite | Real-time results, animated counters, progress bars |

---

## 2. Color Palette

### Primary — Green (Trust & Growth)

| Token | Tailwind | Hex | Usage |
|-------|----------|-----|-------|
| `primary-50` | `primary-50` | `#f0fdf4` | Backgrounds, subtle tints |
| `primary-100` | `primary-100` | `#dcfce7` | Hover backgrounds, badges |
| `primary-200` | `primary-200` | `#bbf7d0` | Light accents, borders |
| `primary-300` | `primary-300` | `#86efac` | Progress bars, indicators |
| `primary-400` | `primary-400` | `#4ade80` | Hover states on buttons |
| `primary-500` | `primary-500` | `#22c55e` | Main brand color, icons |
| `primary-600` | `primary-600` | `#16a34a` | Primary buttons, CTAs |
| `primary-700` | `primary-700` | `#15803d` | Active/pressed states |
| `primary-800` | `primary-800` | `#166534` | Dark text on green bg |
| `primary-900` | `primary-900` | `#14532d` | Headings, foreground |

### CSS Variables (HSL — Light Mode)

```css
:root {
  --background: 0 0% 100%;           /* #FFFFFF */
  --foreground: 142 71% 15%;         /* Dark green — #14532d area */
  --card: 0 0% 100%;
  --card-foreground: 142 71% 15%;
  --primary: 142 76% 36%;            /* #16a34a */
  --primary-foreground: 0 0% 100%;   /* White text on green */
  --secondary: 142 30% 96%;          /* Very light green tint */
  --secondary-foreground: 142 71% 15%;
  --muted: 142 30% 96%;
  --muted-foreground: 142 15% 45%;   /* Subdued green-gray */
  --accent: 142 50% 90%;             /* Light green for highlights */
  --accent-foreground: 142 71% 15%;
  --destructive: 0 84.2% 60.2%;      /* Red for errors/delete */
  --destructive-foreground: 0 0% 98%;
  --border: 142 20% 90%;             /* Subtle green-tinted border */
  --input: 142 20% 90%;
  --ring: 142 76% 36%;               /* Green focus ring */
  --radius: 0.75rem;                 /* 12px — rounded-xl cards */

  /* Chart gradient (green monochrome) */
  --chart-1: 142 76% 36%;
  --chart-2: 142 70% 50%;
  --chart-3: 142 60% 65%;
  --chart-4: 142 50% 80%;
  --chart-5: 142 40% 90%;
}
```

### Semantic Colors

| Role | Light Mode | Usage |
|------|-----------|-------|
| **Background** | `white` / `bg-background` | Page background |
| **Surface** | `bg-gray-50` / `bg-primary-50` | Card backgrounds, sections |
| **Text Primary** | `text-foreground` / `text-gray-900` | Headings, body text |
| **Text Secondary** | `text-muted-foreground` / `text-gray-600` | Descriptions, labels |
| **Text Tertiary** | `text-gray-400` / `text-gray-500` | Placeholders, meta |
| **Success** | `text-green-600` / `bg-green-100` | Active status, validation |
| **Warning** | `text-amber-600` / `bg-amber-100` | Expiring soon |
| **Error** | `text-red-600` / `bg-red-100` | Errors, destructive actions |
| **Border** | `border-gray-200` / `border` | Dividers, card borders |

### Gradients

```
Hero gradient:      from-green-50/50 to-white
Card highlight:     from-primary-50 to-white
CTA background:     from-primary-600 to-primary-700
Trust section:      from-white to-green-50/30
```

---

## 3. Typography

### Font Stack

```typescript
// tailwind.config.ts
fontFamily: {
  sans: ['Plus Jakarta Sans', 'system-ui', '-apple-system', 'sans-serif'],
}
```

```css
/* CSS Import */
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap');
```

### Type Scale

| Element | Mobile | Desktop | Weight | Tailwind |
|---------|--------|---------|--------|----------|
| **H1 (Hero)** | `text-3xl` (30px) | `text-5xl` (48px) | 700 bold | `text-3xl sm:text-4xl md:text-5xl font-bold` |
| **H2 (Section)** | `text-2xl` (24px) | `text-3xl` (30px) | 700 bold | `text-2xl md:text-3xl font-bold` |
| **H3 (Card title)** | `text-lg` (18px) | `text-xl` (20px) | 600 semibold | `text-lg md:text-xl font-semibold` |
| **H4 (Subtitle)** | `text-base` (16px) | `text-lg` (18px) | 600 semibold | `text-base md:text-lg font-semibold` |
| **Body** | `text-base` (16px) | `text-base` (16px) | 400 regular | `text-base` |
| **Body small** | `text-sm` (14px) | `text-sm` (14px) | 400 regular | `text-sm` |
| **Caption** | `text-xs` (12px) | `text-xs` (12px) | 500 medium | `text-xs font-medium` |
| **Label** | `text-sm` (14px) | `text-sm` (14px) | 500 medium | `text-sm font-medium` |

### Line Heights
- **Headings:** `leading-tight` (1.25)
- **Body:** `leading-relaxed` (1.625)
- **UI text:** `leading-normal` (1.5)

### Line Length
- **Max prose width:** `max-w-2xl` (42rem / 672px) — ~65-75 characters

---

## 4. Spacing System

Follows Tailwind 4px increment system:

| Token | Value | Tailwind | Usage |
|-------|-------|----------|-------|
| **2xs** | 4px | `p-1`, `gap-1` | Tight inline gaps |
| **xs** | 8px | `p-2`, `gap-2` | Icon + text gaps, badge padding |
| **sm** | 12px | `p-3`, `gap-3` | Card inner spacing |
| **md** | 16px | `p-4`, `gap-4` | Default padding, form gaps |
| **lg** | 24px | `p-6`, `gap-6` | Card padding, section inner |
| **xl** | 32px | `p-8`, `gap-8` | Section gaps |
| **2xl** | 48px | `py-12` | Section vertical padding |
| **3xl** | 64px | `py-16` | Hero padding, major sections |
| **4xl** | 96px | `py-24` | Hero on desktop |

### Container
```
max-w-7xl mx-auto px-4 sm:px-6 lg:px-8
```

---

## 5. Border Radius

| Token | Value | Tailwind | Usage |
|-------|-------|----------|-------|
| **sm** | `calc(0.75rem - 4px)` = 8px | `rounded-sm` | Small inputs, badges |
| **md** | `calc(0.75rem - 2px)` = 10px | `rounded-md` | Buttons, inputs |
| **lg** | `0.75rem` = 12px | `rounded-lg` | Cards, modals |
| **xl** | `1rem` = 16px | `rounded-xl` | Feature cards, hero cards |
| **2xl** | `1.5rem` = 24px | `rounded-2xl` | Large hero elements |
| **full** | 9999px | `rounded-full` | Avatars, pills, badges |

---

## 6. Shadows

| Level | Tailwind | Usage |
|-------|----------|-------|
| **none** | `shadow-none` | Flat elements |
| **sm** | `shadow-sm` | Subtle lift for cards at rest |
| **default** | `shadow` | Cards, buttons |
| **md** | `shadow-md` | Elevated cards |
| **lg** | `shadow-lg` | Modals, dropdowns, hover cards |
| **xl** | `shadow-xl` | Hero cards, featured elements |

---

## 7. Component Specifications

### 7.1 Buttons

**Primary (CTA)**
```tsx
<Button className="bg-primary-600 hover:bg-primary-700 text-white font-semibold
  px-6 py-3 rounded-lg shadow-sm transition-colors duration-200 cursor-pointer">
  Creer un sondage
</Button>
```

**Variants available (shadcn/ui CVA):**
| Variant | Usage | Example |
|---------|-------|---------|
| `default` | Primary actions | "Publier", "Voter" |
| `outline` | Secondary actions | "Annuler", "Retour" |
| `secondary` | Soft actions | "Filtrer", "Copier le lien" |
| `ghost` | Tertiary/nav | Menu items, icon buttons |
| `destructive` | Danger | "Supprimer", "Fermer le sondage" |
| `link` | Inline text links | "Voir les resultats" |

**Sizes:**
| Size | Height | Padding | Usage |
|------|--------|---------|-------|
| `sm` | 32px (`h-8`) | `px-3` | Compact UI, badges |
| `default` | 36px (`h-9`) | `px-4` | Standard actions |
| `lg` | 40px (`h-10`) | `px-8` | Hero CTA, prominent actions |
| `icon` | 36x36px (`h-9 w-9`) | — | Icon-only buttons |

**Rules:**
- Always `cursor-pointer` on clickable elements
- Always `disabled:opacity-50 disabled:pointer-events-none` on async actions
- Loading state: show spinner + disable button during submission
- Transitions: `transition-colors duration-200`

### 7.2 Cards

```tsx
<Card className="rounded-xl border bg-card text-card-foreground shadow">
  <CardHeader className="p-6">
    <CardTitle className="font-semibold leading-none tracking-tight">
      ...
    </CardTitle>
    <CardDescription className="text-sm text-muted-foreground">
      ...
    </CardDescription>
  </CardHeader>
  <CardContent className="p-6 pt-0">...</CardContent>
  <CardFooter className="p-6 pt-0">...</CardFooter>
</Card>
```

**Card variants (by usage):**
| Type | Classes | Usage |
|------|---------|-------|
| **Default** | `rounded-xl border shadow` | Dashboard items, forms |
| **Elevated** | `rounded-xl shadow-lg` | Featured surveys, stats |
| **Interactive** | `rounded-xl border shadow hover:shadow-md transition-shadow cursor-pointer` | Survey list items |
| **Glass** | `rounded-xl bg-white/80 backdrop-blur-sm border border-white/20 shadow-lg` | Hero overlays (use sparingly) |

### 7.3 Badges / Status

```tsx
// Status badges for surveys
<Badge className="bg-green-100 text-green-800">Actif</Badge>
<Badge className="bg-gray-100 text-gray-800">Ferme</Badge>
<Badge className="bg-amber-100 text-amber-800">Archive</Badge>
<Badge className="bg-blue-100 text-blue-800">Brouillon</Badge>

// Trust badge
<span className="inline-flex items-center gap-1.5 text-xs font-medium text-green-700 bg-green-50 px-2.5 py-1 rounded-full">
  <Shield className="w-3 h-3" />
  100% anonyme
</span>
```

### 7.4 Form Inputs

```tsx
<div className="space-y-2">
  <Label htmlFor="title" className="text-sm font-medium">
    Titre du sondage
  </Label>
  <Input
    id="title"
    placeholder="Ex: Satisfaction client Q1 2026"
    className="h-10 rounded-md border border-input bg-background px-3
      focus-visible:ring-1 focus-visible:ring-ring"
  />
</div>
```

**Rules:**
- Always pair `<Input>` with `<Label>` (use `htmlFor`)
- Min font size: 16px on mobile (prevents iOS zoom)
- Focus ring: green (`ring-ring`)
- Error state: `border-destructive text-destructive` + error message below

### 7.5 Charts (Recharts)

**Color scale for chart data:**
```typescript
const CHART_COLORS = [
  'hsl(142, 76%, 36%)',  // Primary green
  'hsl(142, 70%, 50%)',  // Medium green
  'hsl(142, 60%, 65%)',  // Light green
  'hsl(142, 50%, 80%)',  // Pale green
  'hsl(142, 40%, 90%)',  // Lightest green
];
```

**Custom components:**
| Component | Usage |
|-----------|-------|
| `DonutChart` | Yes/No questions — 2 segments |
| `CircularGauge` | Scale 1-5 questions — filled arc |
| `ProgressBar` | Single/Multiple choice — horizontal bars |
| `AnimatedCounter` | Stats — animated number count-up |

### 7.6 Navigation

**Navbar pattern:**
```
Fixed top | bg-white/80 backdrop-blur-md border-b | shadow-sm
Logo left | Nav center (desktop) | Actions right
Mobile: hamburger menu
```

**Footer pattern:**
```
bg-gray-50 border-t | container mx-auto px-4 py-6
Left: copyright + brand | Center: status dot | Right: legal links
```

### 7.7 Modals / Dialogs

```
Overlay: bg-black/50 backdrop-filter blur(4px)
Modal:   bg-white rounded-2xl p-6 sm:p-8 shadow-xl max-w-md w-[90%]
```

---

## 8. Animation & Motion

### Framework: Framer Motion

**Entrance animations:**
```tsx
// Fade up (default for sections)
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5, ease: "easeOut" }}
/>

// Stagger children
<motion.div
  variants={{
    show: { transition: { staggerChildren: 0.1 } }
  }}
  initial="hidden"
  animate="show"
>
  {items.map(item => (
    <motion.div
      key={item.id}
      variants={{
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
      }}
    />
  ))}
</motion.div>
```

### Timing Guidelines

| Type | Duration | Easing | Example |
|------|----------|--------|---------|
| **Micro-interaction** | 150-200ms | `ease-out` | Button hover, toggle |
| **Transition** | 200-300ms | `ease-out` | Card hover, focus states |
| **Entrance** | 400-600ms | `easeOut` | Section appear on scroll |
| **Page transition** | 300-500ms | `easeInOut` | Route change |
| **Celebration** | 1-2s | `spring` | Confetti, success state |

### Tailwind Transitions
```
transition-colors duration-200    — Color changes (hover, focus)
transition-shadow duration-200    — Shadow elevation changes
transition-all duration-300       — Multi-property transitions
```

### Reduced Motion
```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## 9. Icons

### Library: Lucide React

```tsx
import { Shield, ChartBar, Clock, Users, Lock, Copy, Share2 } from "lucide-react";
```

### Sizing

| Context | Size | Tailwind |
|---------|------|----------|
| **Inline text** | 16px | `w-4 h-4` |
| **Button icon** | 16px | `w-4 h-4` (auto via `[&_svg]:size-4`) |
| **Feature icon** | 24px | `w-6 h-6` |
| **Hero icon** | 32-48px | `w-8 h-8` to `w-12 h-12` |

### Rules
- **NEVER** use emojis as UI icons (use Lucide SVGs)
- Emojis are acceptable ONLY for survey answer buttons (e.g., thumbs up/down)
- Use `stroke-width={1.5}` for consistency
- Color: inherit from parent text color

---

## 10. Responsive Breakpoints

| Breakpoint | Width | Target |
|------------|-------|--------|
| **Default** | 0-639px | Mobile phones |
| **sm** | 640px+ | Large phones, small tablets |
| **md** | 768px+ | Tablets |
| **lg** | 1024px+ | Laptops |
| **xl** | 1280px+ | Desktops |
| **2xl** | 1536px+ | Large screens |

### Layout Grid

```
Mobile:  1 column, px-4
Tablet:  2 columns, px-6, gap-6
Desktop: 3-4 columns, px-8, gap-8
```

### Key Responsive Patterns
```tsx
// Text scaling
className="text-3xl sm:text-4xl md:text-5xl"

// Stack to row
className="flex flex-col sm:flex-row"

// Grid responsive
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"

// Show/hide
className="hidden md:block"    // Desktop only
className="block md:hidden"    // Mobile only
```

---

## 11. Accessibility (a11y)

| Rule | Implementation |
|------|----------------|
| **Color contrast** | 4.5:1 minimum for body text, 3:1 for large text |
| **Focus states** | `focus-visible:ring-1 focus-visible:ring-ring` on all interactive |
| **Keyboard nav** | Tab order matches visual order |
| **Form labels** | Every `<Input>` has a `<Label>` with `htmlFor` |
| **Alt text** | All meaningful images have descriptive `alt` |
| **ARIA labels** | Icon-only buttons have `aria-label` |
| **Touch targets** | Min 44x44px for mobile tap targets |
| **Reduced motion** | `prefers-reduced-motion` media query respected |
| **Semantic HTML** | Use `<nav>`, `<main>`, `<section>`, `<header>`, `<footer>` |

---

## 12. Z-Index Scale

| Level | Value | Usage |
|-------|-------|-------|
| **Base** | `z-0` | Default content |
| **Elevated** | `z-10` | Sticky elements, floating cards |
| **Dropdown** | `z-20` | Dropdown menus, select popups |
| **Sticky** | `z-30` | Sticky navbar |
| **Modal overlay** | `z-40` | Modal backdrop |
| **Modal** | `z-50` | Modal content, toasts |

---

## 13. Page Templates

### Landing Page
```
1. Navbar (fixed, glass)
2. Hero (gradient bg, H1 + subtitle + CTA)
3. Trust indicators (3 icons: Anonymous, Instant, Real-time)
4. How it works (3 steps timeline)
5. Features grid (3 cards)
6. Social proof / stats
7. Final CTA
8. Footer
```

### Survey Response Page
```
1. Header (logo + anonymity badge)
2. Progress bar
3. Question card (dynamic by type)
4. Navigation (previous/next or submit)
5. Success screen (confetti + share options)
```

### Admin Dashboard
```
1. Header (logo + logout)
2. Stats summary (cards row)
3. Filters (status tabs)
4. Survey list (table or card grid)
5. Quick actions per survey
```

### Results Page
```
1. Header (survey title + stats)
2. Chart grid (one per question)
3. Insights section
4. Share / export actions
```

---

## 14. Anti-Patterns (NEVER DO)

| Anti-Pattern | Correct Approach |
|-------------|------------------|
| Emojis as UI icons | Use Lucide SVG icons |
| Missing `cursor-pointer` | Add to all clickable elements |
| Layout-shifting hover (scale) | Use color/shadow/opacity transitions |
| Low contrast text (gray-400 on white) | Min `text-gray-600` for readable text |
| Instant state changes | Always use `transition-*` (150-300ms) |
| Invisible focus states | `focus-visible:ring-*` on all interactive |
| No loading feedback | Skeleton, spinner, or disabled state |
| Dark mode by default | Light mode primary, dark mode optional |
| Linear easing | Use `ease-out` for enter, `ease-in` for exit |
| Animations > 500ms for UI | Keep micro-interactions at 150-300ms |
| `animate-bounce` on decorative | Reserve continuous animation for loaders only |

---

## 15. Pre-Delivery Checklist

Before delivering any UI code for Opino:

- [ ] Colors use the green palette (primary-50 to primary-900)
- [ ] Typography uses Plus Jakarta Sans via Google Fonts
- [ ] No emojis as icons (Lucide SVGs only)
- [ ] `cursor-pointer` on all clickable elements
- [ ] Hover states with `transition-colors duration-200`
- [ ] Focus states visible (`focus-visible:ring-1`)
- [ ] Light mode contrast 4.5:1 minimum
- [ ] Forms: every input has a label
- [ ] Loading states: spinner/skeleton on async ops
- [ ] `prefers-reduced-motion` respected
- [ ] Responsive at 375px, 768px, 1024px, 1440px
- [ ] No horizontal scroll on mobile
- [ ] Semantic HTML (`nav`, `main`, `section`, etc.)
- [ ] shadcn/ui components used correctly (CVA variants)
- [ ] Framer Motion for entrance animations (not CSS keyframes)