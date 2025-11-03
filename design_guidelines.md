# Design Guidelines: Elite Business School Website

## Design Approach

**Reference-Based Approach**: Drawing inspiration from premium business schools (London Business School, Harvard Business School, INSEAD) and modern SaaS platforms that convey trust and prestige. The design emphasizes authority, professionalism, and accessibility for C-level executives and board members.

**Core Principle**: Every element should communicate institutional credibility and executive-level sophistication.

---

## Typography

**Primary Font Stack**: 
- Headings: 'Inter', 'Helvetica Neue', Arial, sans-serif (weights: 600, 700)
- Body: 'Inter', 'Helvetica Neue', Arial, sans-serif (weights: 400, 500)
- Accents: 'Playfair Display' or 'Merriweather' for prestigious quotes/testimonials (weight: 600)

**Hierarchy**:
- Hero Headlines: text-5xl md:text-6xl lg:text-7xl, font-bold, leading-tight
- Section Headers: text-3xl md:text-4xl lg:text-5xl, font-semibold
- Subsection Titles: text-xl md:text-2xl, font-semibold
- Body Text: text-base md:text-lg, leading-relaxed
- Small Print/Meta: text-sm, font-medium

---

## Layout System

**Spacing Units**: Tailwind spacing units of 4, 6, 8, 12, 16, 20, 24 (p-4, m-8, gap-12, etc.)

**Container Strategy**:
- Full-width sections: w-full with inner max-w-7xl mx-auto px-6 md:px-8
- Content sections: max-w-6xl mx-auto
- Text-heavy content: max-w-4xl mx-auto
- Form containers: max-w-2xl mx-auto

**Vertical Rhythm**:
- Section padding: py-16 md:py-24 lg:py-32
- Component spacing: space-y-12 md:space-y-16
- Card/module gaps: gap-6 md:gap-8 lg:gap-12

---

## Component Library

### Navigation
- Sticky header with backdrop blur (backdrop-blur-lg bg-white/90)
- Logo left, menu center, language toggle + CTA right
- Desktop: horizontal menu with dropdown for Programmes
- Mobile: hamburger menu, full-screen overlay
- Subtle shadow on scroll: shadow-sm

### Hero Sections
**Home Hero**:
- Full viewport height (min-h-screen) with large background image
- Overlay gradient for text readability
- Centered content: headline + 2-line subheadline + dual CTAs
- CTA buttons with blurred backgrounds (backdrop-blur-md bg-white/20)
- Scroll indicator at bottom

**Internal Page Heroes**:
- 50vh height with breadcrumb navigation
- Bold page title + brief description
- Diagonal accent element (subtle geometric shape)

### Cards & Modules
**Programme Cards**:
- White background with subtle border (border border-gray-200)
- Hover: shadow-lg transition
- Structure: Icon/badge → Title → Description → "Download Brochure" CTA
- Grid: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8

**Testimonial Cards**:
- Bordered quote design with serif font for quote text
- Profile image (circular, 80px) + name + title + company
- Rating stars or institutional logo
- Background: soft beige (#f4f2dc)

**Leadership Cards**:
- Professional headshot (square aspect ratio)
- Name + Title below
- Brief bio snippet
- LinkedIn icon link
- Grid: grid-cols-1 md:grid-cols-2 lg:grid-cols-4

### Forms
**Brochure Download Modal**:
- Centered modal (max-w-lg) with backdrop blur
- Title: "Download Programme Brochure"
- Fields: Name, Email, Job Title, Company (all required)
- Submit button: full-width, primary style
- Close icon top-right

**Contact Form**:
- Two-column layout on desktop (form left, contact info right)
- Labels above inputs
- Input style: border-2 focus:border-navy transition
- Textarea: min 6 rows
- Submit button: right-aligned on desktop, full-width on mobile

**Application Form**:
- Multi-step design with progress indicator
- Step 1: Personal Info | Step 2: Professional Background | Step 3: Programme Selection
- Dropdown for programme selection with search functionality
- Previous/Next buttons + Save Draft option

### Accordions (FAQ)
- Question in bold with chevron icon
- Answer in lighter text with generous padding
- Smooth expand/collapse animation
- Alternating subtle background (white/beige)

### Blog Components
**Blog Grid**:
- Featured post: full-width card with large image
- Standard posts: 2-column grid below
- Each card: Image → Category badge → Title → Excerpt → Read More link
- Hover: image zoom effect (scale-105)

**Single Post**:
- Hero image with title overlay
- Author info + date + read time
- Content in single column (max-w-3xl)
- Related posts at bottom (3-column grid)

---

## Images

**Critical Image Placements**:

1. **Home Hero**: Executive business environment - boardroom, handshake, or campus architecture (1920x1080, high-quality)
2. **Programme Pages**: Professional learning environments - classroom discussions, networking events (1200x800)
3. **About Us**: Leadership team professional headshots (800x800 square, consistent lighting/background)
4. **Testimonials**: Executive portraits or company logos (400x400)
5. **Blog**: Featured images for articles - business topics, events (1200x600)
6. **Contact Page**: Campus/office building exterior or map view (800x600)

All images should convey professionalism, diversity, and premium quality.

---

## Multilingual (EN/AR)

**Language Toggle**: 
- Flag icons in header (EN flag + AR flag)
- Active language highlighted
- Click switches entire interface

**RTL Support**:
- Apply `dir="rtl"` to html element for Arabic
- Mirror layout: text-right, flex-row-reverse for navigation
- Maintain visual hierarchy and spacing in both directions
- Test all forms, modals, and cards in RTL mode

---

## Interactions

**Minimal Animation Philosophy**:
- Fade-in on scroll for section reveals (opacity + translateY)
- Hover states: subtle shadow/scale for cards (hover:shadow-xl hover:scale-102)
- Button interactions: slight scale on active (active:scale-95)
- Smooth page transitions: 300ms ease-in-out
- Modal entrance: fade + scale from 95% to 100%
- No auto-playing carousels or distracting parallax effects

---

## Dashboard Design

**Admin Interface**:
- Sidebar navigation (fixed left, 240px wide)
- Main content area with breadcrumb trail
- Table view for programmes list with inline edit/delete
- Add Programme form: modal or dedicated page
- Upload interface for PDF brochures (drag-and-drop preferred)
- Track/Line taxonomy selector (dropdown or tag system)
- Clean data tables with sorting and search
- Analytics cards at top (total programmes, downloads, applications)

---

## Mobile Responsiveness

**Breakpoint Strategy**:
- Mobile-first approach
- Key breakpoints: md:768px, lg:1024px, xl:1280px
- Stack multi-column layouts to single column below md:
- Hide complex navigation, show hamburger menu
- Reduce padding: py-12 on mobile vs py-24 on desktop
- Full-width CTAs on mobile, inline on desktop
- Touch-friendly targets: minimum 44x44px for buttons/links