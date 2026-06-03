# DESIGN.md

## Sociolla-Inspired Beauty E-Commerce Design System

This document defines the visual design rules for a desktop beauty e-commerce website inspired by the provided Sociolla-style homepage screenshot. The goal is to create a clean, feminine, premium, soft, and highly usable shopping interface for beauty, skincare, makeup, and personal care products.

---

## 1. Design Direction

### Visual Personality

The overall interface should feel:

- Feminine but not overly decorative
- Clean, elegant, and premium
- Soft, friendly, and trustworthy
- Spacious and easy to scan
- Commercial and conversion-focused
- Suitable for a modern beauty marketplace

### Design Keywords

Use these keywords as the main visual reference:

`soft pink`, `white space`, `premium beauty`, `rounded UI`, `light shadows`, `clean grid`, `elegant typography`, `minimal icons`, `polished e-commerce`, `feminine luxury`.

---

## 2. Color System

The design uses a soft pink and white palette with dark neutral text. Pink is used as the primary brand accent, while white and light gray keep the layout clean.

### Primary Colors

| Token | Hex | Usage |
|---|---:|---|
| `--color-primary` | `#E8558B` | Main pink accent, CTA buttons, active states, badges |
| `--color-primary-hover` | `#D9417A` | Button hover, active icon hover |
| `--color-primary-soft` | `#FCE8EE` | Soft pink backgrounds, subtle highlights |
| `--color-primary-light` | `#FFF2F6` | Top bar background, hero gradient, promo background |
| `--color-primary-border` | `#F3B8CB` | Soft pink borders and outlines |

### Neutral Colors

| Token | Hex | Usage |
|---|---:|---|
| `--color-white` | `#FFFFFF` | Main background, cards, header |
| `--color-background` | `#FAFAFA` | Page background if white needs contrast |
| `--color-surface` | `#FFFFFF` | Cards, panels, navigation areas |
| `--color-border` | `#E8E8E8` | Header separators, input borders, section dividers |
| `--color-border-soft` | `#F1F1F1` | Subtle separators |
| `--color-text` | `#222222` | Main headings and body text |
| `--color-text-secondary` | `#555555` | Navigation text, secondary labels |
| `--color-text-muted` | `#888888` | Placeholder text, metadata, less important text |
| `--color-icon` | `#2B2B2B` | Default icon color |

### Gradient Rules

Use soft pink gradients for decorative areas such as top bars and hero banners.

Recommended gradients:

```css
--gradient-topbar: linear-gradient(90deg, #FFE6EE 0%, #FFFFFF 55%, #FFEFF4 100%);
--gradient-hero: linear-gradient(90deg, #FFF4F7 0%, #FAD6E1 45%, #FFE8EF 100%);
--gradient-card: linear-gradient(180deg, #FFFFFF 0%, #FFF7FA 100%);
```

### Color Usage Rules

- Use white as the dominant color.
- Use pink only for emphasis, not for large heavy blocks unless it is a hero or promotion area.
- Do not use dark saturated colors as the main visual tone.
- Use soft pink backgrounds to create a beauty-oriented atmosphere.
- Use dark gray or near-black text for readability.
- Avoid pure black for large text areas; use `#222222` instead.

---

## 3. Typography

The design combines elegant branding typography with clean sans-serif UI typography.

### Recommended Fonts

| Purpose | Font Style | Suggested Fonts |
|---|---|---|
| Logo / Brand Wordmark | Elegant serif, slightly italic | Playfair Display, Cormorant Garamond, Didot-style serif |
| Headings | Elegant serif or refined sans-serif | Playfair Display, Cormorant Garamond, Inter, Lora |
| Body / UI Text | Clean sans-serif | Inter, Poppins, Avenir, Nunito Sans, Helvetica Neue |
| Navigation | Medium-weight sans-serif | Inter, Poppins, Nunito Sans |

### Font Scale

| Token | Size | Weight | Usage |
|---|---:|---:|---|
| `--font-size-xs` | `12px` | 400–500 | Top platform links, labels, badges |
| `--font-size-sm` | `14px` | 400–500 | Contact bar, navigation, helper text |
| `--font-size-md` | `16px` | 400–500 | Body text, search placeholder |
| `--font-size-lg` | `20px` | 500–600 | Section titles, card headings |
| `--font-size-xl` | `32px` | 600 | Page headings |
| `--font-size-hero` | `64px–76px` | 500–600 | Hero headline |

### Typography Rules

- Use high contrast between headings and body text.
- Hero headings may use an elegant serif font for a premium beauty feel.
- UI elements such as navigation, buttons, and search fields should use sans-serif fonts.
- Avoid heavy bold typography unless used for CTA buttons or important labels.
- Use generous line-height for readability.

Recommended line heights:

```css
--line-height-tight: 1.1;
--line-height-heading: 1.2;
--line-height-body: 1.5;
--line-height-ui: 1.4;
```

---

## 4. Layout System

### Page Width

The screenshot uses a wide desktop layout with large horizontal space.

Recommended container rules:

```css
.container {
  max-width: 1550px;
  margin: 0 auto;
  padding-left: 64px;
  padding-right: 64px;
}
```

### Desktop Canvas

Use a desktop-first layout.

Recommended artboard sizes:

- `1440 x 810px`
- `1600 x 900px`
- `1920 x 1080px`
- Aspect ratio: `16:9`

### Grid

Use a 12-column grid for desktop layout.

```css
--grid-columns: 12;
--grid-gap: 24px;
--container-padding-desktop: 64px;
--container-padding-tablet: 32px;
--container-padding-mobile: 20px;
```

### Spacing Scale

Use consistent spacing based on an 8px system.

| Token | Value | Usage |
|---|---:|---|
| `--space-2xs` | `4px` | Icon gaps, small badges |
| `--space-xs` | `8px` | Small inline gaps |
| `--space-sm` | `12px` | Compact vertical spacing |
| `--space-md` | `16px` | Component padding, nav gaps |
| `--space-lg` | `24px` | Section internal spacing |
| `--space-xl` | `32px` | Header spacing, card groups |
| `--space-2xl` | `48px` | Section spacing |
| `--space-3xl` | `64px` | Large section separation |
| `--space-4xl` | `80px` | Hero spacing |

### Layout Rules

- Keep the layout clean and horizontally aligned.
- Use generous whitespace between major sections.
- Avoid cramped UI components.
- Keep header elements vertically centered.
- Use thin dividers between header bars.
- Align navigation menu items evenly across the width.

---

## 5. Border Radius

Rounded UI elements are important for the soft beauty style.

```css
--radius-xs: 4px;
--radius-sm: 8px;
--radius-md: 12px;
--radius-lg: 18px;
--radius-xl: 24px;
--radius-pill: 999px;
```

### Radius Usage

| Component | Radius |
|---|---:|
| Search bar | `999px` |
| CTA button | `6px–10px` |
| Hero banner | `12px–18px` |
| Cards | `12px–16px` |
| Icon buttons | `999px` |
| Badges | `999px` |

---

## 6. Shadows and Elevation

The design uses very subtle shadows. The interface should feel premium and light, not heavy.

```css
--shadow-xs: 0 1px 2px rgba(0, 0, 0, 0.04);
--shadow-sm: 0 4px 12px rgba(0, 0, 0, 0.06);
--shadow-md: 0 8px 24px rgba(0, 0, 0, 0.08);
--shadow-pink: 0 8px 24px rgba(232, 85, 139, 0.18);
```

### Shadow Rules

- Use shadows only on cards, floating buttons, hero arrows, and important UI layers.
- Header should rely more on borders than shadows.
- Avoid dark or harsh drop shadows.
- Pink-tinted shadows may be used for primary CTA buttons.

---

## 7. Header Structure

The top of the page is divided into four horizontal layers:

1. Top Platform Bar
2. Contact / Help Bar
3. Main Header
4. Main Navigation Menu

Each layer has a clear purpose and should be visually separated with spacing, borders, or background color.

---

## 8. Top Platform Bar

### Purpose

The Top Platform Bar shows ecosystem links and secondary actions such as app download and store locator.

### Visual Rules

- Height: `48px–52px`
- Background: soft pink gradient
- Text size: `14px`
- Active item color: primary pink
- Other items: dark neutral text
- Use vertical dividers between platform links
- Keep the layout minimal and clean

### Layout Rules

Left side:

- Sociolla
- Lilla
- Beauty Journal
- SOCO

Right side:

- Download App
- Store Locator

Recommended CSS:

```css
.top-platform-bar {
  height: 50px;
  background: var(--gradient-topbar);
  display: flex;
  align-items: center;
  font-size: 14px;
}
```

---

## 9. Contact / Help Bar

### Purpose

This bar provides customer support information and builds trust before the user starts shopping.

### Visual Rules

- Height: `64px–72px`
- Background: `#FFFFFF` or very light gray-white
- Text color: `#444444`
- Icon color: `#222222`
- Use thin vertical dividers between items
- Keep all items centered horizontally

### Content Pattern

Use items such as:

- Email support
- WhatsApp / phone number
- Help Center

### Component Rules

```css
.contact-bar-item {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
  color: var(--color-text-secondary);
}
```

---

## 10. Main Header

### Purpose

The Main Header contains the logo, search field, login/register access, and cart.

### Visual Rules

- Height: `110px–120px`
- Background: white
- Bottom border: `1px solid #E8E8E8`
- Logo on the left
- Search bar in the center
- Login and cart on the right
- Elements must be vertically centered

### Logo Rules

- Use an elegant serif wordmark.
- Logo size should feel large and premium.
- Recommended visual width: `190px–230px`.
- Keep the logo black or very dark gray.
- A small pink accent dot may be used for brand personality.

### Search Bar Rules

The search bar is a major UI element.

```css
.search-bar {
  height: 58px;
  max-width: 820px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-pill);
  background: #FFFFFF;
  padding: 0 28px;
  display: flex;
  align-items: center;
  gap: 16px;
}
```

Search placeholder style:

```css
.search-placeholder {
  color: #999999;
  font-size: 16px;
}
```

### Account and Cart Rules

- Use simple line icons.
- Keep icon size around `24px–28px`.
- Use a small pink badge for cart count.
- Keep a vertical divider between login and cart.

Cart badge:

```css
.cart-badge {
  min-width: 24px;
  height: 24px;
  border-radius: 999px;
  background: var(--color-primary);
  color: #FFFFFF;
  font-size: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}
```

---

## 11. Main Navigation Menu

### Purpose

The navigation menu gives quick access to major shopping paths.

### Visual Rules

- Height: `78px–86px`
- Background: white
- Bottom border: `1px solid #E8E8E8`
- Items are distributed evenly across the width
- Use pink icons with dark text
- Text size: `15px–16px`
- Icons: `24px–28px`

### Navigation Items

Recommended items:

- Categories
- Brands
- Bestie Deals
- New Arrivals
- Best Sellers
- E-Gift Card

### Interaction Rules

- Hover color: primary pink
- Active item: pink icon and pink text
- Dropdown items should use a small chevron icon
- Keep the interaction subtle and elegant

Example:

```css
.nav-item {
  display: flex;
  align-items: center;
  gap: 12px;
  color: var(--color-text-secondary);
  font-size: 16px;
  font-weight: 500;
}

.nav-item:hover {
  color: var(--color-primary);
}
```

---

## 12. Hero Banner / Promo Carousel

### Purpose

The hero banner is the main visual campaign area. It should communicate beauty, product discovery, promotion, and trust.

### Visual Rules

- Position below navigation menu
- Large rounded rectangle card
- Soft pink gradient background
- Product visuals on the right
- Campaign headline and CTA on the left
- Centered within the page container
- Use carousel arrows and pagination dots

### Size Rules

```css
.hero-section {
  padding-top: 26px;
  padding-bottom: 20px;
}

.hero-banner {
  min-height: 520px;
  border-radius: 14px;
  background: var(--gradient-hero);
  overflow: hidden;
  position: relative;
}
```

### Hero Layout

Use a two-column composition:

| Area | Width | Content |
|---|---:|---|
| Left | 42% | Badge, headline, description, CTA |
| Right | 58% | Product arrangement, flowers, soft decorative elements |

### Hero Text Rules

- Use a small outline badge above the headline.
- Use a large elegant serif headline.
- Combine dark text and pink italic text for emphasis.
- Description should be short and readable.

Recommended hierarchy:

```css
.hero-kicker {
  font-size: 14px;
  letter-spacing: 6px;
  color: var(--color-primary);
  border: 1px solid var(--color-primary-border);
  border-radius: 4px;
  padding: 8px 18px;
}

.hero-title {
  font-family: 'Playfair Display', serif;
  font-size: 68px;
  line-height: 1.08;
  color: var(--color-text);
}

.hero-title-emphasis {
  color: var(--color-primary);
  font-style: italic;
}

.hero-description {
  font-size: 18px;
  line-height: 1.45;
  color: #444444;
  max-width: 560px;
}
```

### CTA Button Rules

- Use primary pink background.
- White uppercase text.
- Slight letter spacing.
- Medium rounded corners.
- Include a small arrow icon.

```css
.primary-button {
  height: 62px;
  padding: 0 34px;
  background: var(--color-primary);
  color: #FFFFFF;
  border-radius: 7px;
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 3px;
  text-transform: uppercase;
  display: inline-flex;
  align-items: center;
  gap: 16px;
}
```

### Product Visual Rules

- Use high-quality beauty product packaging.
- Products should appear on soft pedestals or clean surfaces.
- Use flowers, bubbles, pearls, or soft reflections sparingly.
- Keep product visuals bright and premium.
- Do not overcrowd the banner.

### Carousel Controls

Arrow buttons:

```css
.carousel-arrow {
  width: 54px;
  height: 54px;
  border-radius: 999px;
  background: #FFFFFF;
  box-shadow: var(--shadow-sm);
  color: var(--color-primary);
}
```

Dots:

```css
.carousel-dot {
  width: 14px;
  height: 14px;
  border-radius: 999px;
  background: #DDDDDD;
}

.carousel-dot.active {
  background: var(--color-primary);
}
```

---

## 13. Icons

### Icon Style

- Use thin line icons.
- Default icon stroke: `1.5px–2px`.
- Navigation icons may use pink outline icons.
- Keep icon sizes consistent.

### Icon Sizes

| Context | Size |
|---|---:|
| Contact bar | `22px–24px` |
| Header account/cart | `26px–30px` |
| Navigation menu | `24px–28px` |
| Hero carousel arrows | `24px–28px` |

### Icon Rules

- Do not mix filled icons and outline icons too heavily.
- Pink icons should be used for key navigation items.
- Black/dark icons should be used for utility items.
- Maintain consistent stroke weight.

---

## 14. Buttons

### Primary Button

Used for main actions such as `Shop Now`.

```css
.btn-primary {
  background: var(--color-primary);
  color: #FFFFFF;
  border: none;
  border-radius: 8px;
  padding: 18px 32px;
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 2px;
  text-transform: uppercase;
}

.btn-primary:hover {
  background: var(--color-primary-hover);
  box-shadow: var(--shadow-pink);
}
```

### Secondary Button

Used for softer actions.

```css
.btn-secondary {
  background: #FFFFFF;
  color: var(--color-primary);
  border: 1px solid var(--color-primary-border);
  border-radius: 8px;
  padding: 14px 24px;
}
```

### Button Rules

- Use uppercase labels for campaign CTAs.
- Keep button radius moderate, not too round.
- Use clear hover states.
- Avoid too many primary buttons in one view.

---

## 15. Forms and Inputs

### Search Input

The search input should look soft, large, and inviting.

Rules:

- Pill shape
- Large height
- Left search icon
- Muted placeholder text
- Thin light gray border
- No heavy background color

### Focus State

```css
.input:focus {
  border-color: var(--color-primary-border);
  box-shadow: 0 0 0 4px rgba(232, 85, 139, 0.12);
}
```

---

## 16. Cards

Although the provided screenshot focuses on the header and hero, product and promo cards should follow the same design language.

### Card Rules

- Background: white
- Border: `1px solid #F0F0F0`
- Radius: `12px–16px`
- Shadow: subtle
- Padding: `16px–24px`
- Product images should be centered and well-lit
- Use pink badges for discounts or best sellers

```css
.card {
  background: #FFFFFF;
  border: 1px solid var(--color-border-soft);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-xs);
  padding: 20px;
}

.card:hover {
  box-shadow: var(--shadow-sm);
  transform: translateY(-2px);
}
```

---

## 17. Section Spacing

### Header Sections

| Section | Height / Padding |
|---|---:|
| Top Platform Bar | `50px` height |
| Contact / Help Bar | `70px` height |
| Main Header | `116px` height |
| Navigation Menu | `82px` height |
| Hero Top Spacing | `26px` |
| Hero Bottom Spacing | `24px` |

### General Section Spacing

- Small sections: `32px–48px`
- Product sections: `48px–64px`
- Large promo sections: `64px–80px`

---

## 18. Dividers and Borders

### Divider Rules

- Use thin light gray dividers.
- Use vertical dividers for utility groups in the top bars.
- Use horizontal dividers between header layers.
- Avoid dark borders.

```css
--divider: 1px solid #E8E8E8;
--divider-soft: 1px solid #F2F2F2;
```

---

## 19. Image Direction

### Product Photography

Use beauty product images with:

- Clean packaging
- Soft lighting
- Pastel backgrounds
- Premium product staging
- Gentle reflections
- Minimal clutter

### Decorative Elements

Allowed decorative elements:

- Soft flowers
- Bubbles
- Pearls
- Light gradients
- Soft shadows
- Pastel pedestals

Avoid:

- Dark backgrounds
- Harsh contrast
- Crowded product compositions
- Overly saturated colors
- Heavy textures

---

## 20. Interaction States

### Hover States

- Navigation text turns pink.
- Buttons become slightly darker pink.
- Cards lift subtly.
- Icon buttons gain a soft pink background.

### Active States

- Active platform link uses primary pink.
- Active carousel dot uses primary pink.
- Active menu item may use pink icon and text.

### Focus States

- Inputs and buttons should show soft pink focus rings.
- Keep focus states visible for accessibility.

---

## 21. Accessibility Rules

- Text must remain readable on pink backgrounds.
- Use sufficient contrast for body text.
- Do not use light pink text for long paragraphs.
- Buttons must have clear labels.
- Icons should be paired with text where possible.
- Ensure clickable targets are at least `44px` tall or wide.
- Use visible focus states.

---

## 22. Responsive Behavior

### Desktop

- Use full header structure.
- Keep navigation menu horizontal.
- Use large hero banner.
- Search bar should be wide and central.

### Tablet

- Reduce container padding to `32px`.
- Search bar may become slightly smaller.
- Navigation items may wrap or become horizontally scrollable.
- Hero title should reduce to `48px–56px`.

### Mobile

- Collapse platform links.
- Hide or simplify contact bar.
- Use mobile header with logo, search, menu, and cart.
- Convert navigation into horizontal scroll or drawer menu.
- Hero layout becomes stacked.

---

## 23. Example CSS Variables

```css
:root {
  --color-primary: #E8558B;
  --color-primary-hover: #D9417A;
  --color-primary-soft: #FCE8EE;
  --color-primary-light: #FFF2F6;
  --color-primary-border: #F3B8CB;

  --color-white: #FFFFFF;
  --color-background: #FAFAFA;
  --color-surface: #FFFFFF;
  --color-border: #E8E8E8;
  --color-border-soft: #F1F1F1;

  --color-text: #222222;
  --color-text-secondary: #555555;
  --color-text-muted: #888888;
  --color-icon: #2B2B2B;

  --gradient-topbar: linear-gradient(90deg, #FFE6EE 0%, #FFFFFF 55%, #FFEFF4 100%);
  --gradient-hero: linear-gradient(90deg, #FFF4F7 0%, #FAD6E1 45%, #FFE8EF 100%);

  --font-brand: 'Playfair Display', 'Cormorant Garamond', serif;
  --font-ui: 'Inter', 'Poppins', 'Nunito Sans', sans-serif;

  --space-xs: 8px;
  --space-sm: 12px;
  --space-md: 16px;
  --space-lg: 24px;
  --space-xl: 32px;
  --space-2xl: 48px;
  --space-3xl: 64px;

  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 18px;
  --radius-pill: 999px;

  --shadow-xs: 0 1px 2px rgba(0, 0, 0, 0.04);
  --shadow-sm: 0 4px 12px rgba(0, 0, 0, 0.06);
  --shadow-md: 0 8px 24px rgba(0, 0, 0, 0.08);
  --shadow-pink: 0 8px 24px rgba(232, 85, 139, 0.18);
}
```

---

## 24. Implementation Checklist

Use this checklist when building the page:

- [ ] Use a soft pink and white visual system.
- [ ] Keep the layout desktop-first and 16:9 friendly.
- [ ] Use a four-layer header structure.
- [ ] Make the search bar large, rounded, and central.
- [ ] Use pink outline icons in the navigation menu.
- [ ] Keep dividers subtle and light gray.
- [ ] Use an elegant serif font for hero headlines.
- [ ] Use clean sans-serif typography for UI text.
- [ ] Use a large rounded hero banner with soft pink gradient.
- [ ] Place campaign text on the left and product visuals on the right.
- [ ] Use a pink primary CTA button.
- [ ] Add carousel arrows and pagination dots.
- [ ] Maintain generous whitespace.
- [ ] Avoid visual clutter.
- [ ] Keep all components polished, soft, and premium.

---

## 25. Design Principle Summary

This design system should create a premium beauty e-commerce interface that feels soft, clean, and conversion-oriented. The main visual identity comes from the combination of white space, soft pink accents, elegant typography, rounded components, thin line icons, and a strong hero campaign area. The layout should always prioritize clarity, trust, and easy product discovery.
