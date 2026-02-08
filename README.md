# NovaPay — FinTech Innovation & the Future of Digital Payments

> **"The Future of Money Moves Here"**

A production-ready, 6-page informational website exploring how FinTech innovation is reshaping global digital payments — from AI-powered fraud detection to blockchain settlements and mobile wallets reaching 1.4 billion unbanked people worldwide.

---

## Live Pages

| Page | File | Description |
|------|------|-------------|
| **Home** | `index.html` | Hero, key stats ($10.5T market), value propositions, testimonials, CTA |
| **About** | `about.html` | Mission, values, innovation timeline (1998–2026), leadership team |
| **Digital Wallets** | `digital-wallets.html` | NFC/QR tech, Apple Pay/Alipay/M-Pesa/UPI analysis, global adoption data |
| **Blockchain Payments** | `blockchain-payments.html` | Stablecoins, CBDCs, smart contracts, DeFi lending, remittances |
| **AI & Security** | `ai-security.html` | ML fraud detection, biometrics, RegTech, quantum-resistant encryption |
| **Contact** | `contact.html` | Form with validation, FAQ accordion, social proof, newsletter CTA |

---

## Tech Stack

- **HTML5** — Semantic markup, ARIA labels, one `<h1>` per page
- **CSS3** — Custom properties design system, mobile-first responsive, Flexbox/Grid
- **Vanilla JavaScript** — No frameworks, no dependencies, ~4KB
- **Google Fonts** — Inter (body) + Space Grotesk (display)
- **Images** — Unsplash with descriptive alt text, lazy loading

## Design System

Full token-based design system with:
- **Colors**: Primary (Indigo), Secondary (Emerald), Accent (Amber), Neutrals (50–900)
- **Typography**: 10-step scale from `0.75rem` to `3.75rem`
- **Spacing**: 4px-based scale system
- **Shadows**: 4 depth levels (sm, md, lg, xl) + glow
- **Components**: Buttons, Cards, Forms, Navbar, Footer, Hero, Timeline, FAQ, Toasts, Badges

## Features

- Scroll progress bar
- Auto-hide navbar with backdrop blur
- Mobile hamburger menu with Escape key support
- Intersection Observer reveal animations
- Animated counters with easing
- Back-to-top button
- Form validation with error states + success toast
- FAQ accordion
- Active navigation highlighting
- `prefers-reduced-motion` support
- Lazy loading with CLS prevention
- Micro-interactions (card hover scale, icon rotation, footer link underlines)

## Accessibility (WCAG AA)

- Semantic HTML5 sectioning elements
- ARIA labels on all interactive elements
- `role="navigation"`, `role="menubar"`, `role="alert"`
- Focus-visible outlines (2px solid, 2px offset)
- Color contrast ratios meet AA standards
- Keyboard navigable (Tab, Escape, Enter)
- Screen reader compatible (sr-only class, descriptive alt text)
- Reduced motion media query

## Performance

- Zero dependencies — no jQuery, no Bootstrap, no frameworks
- CSS < 50KB, JS < 5KB
- `defer` script loading
- `loading="lazy"` on below-fold images
- `loading="eager"` on hero image
- Google Fonts with `preconnect` and `display=swap`
- Print stylesheet included

## SEO

- Unique `<title>` and `<meta name="description">` per page
- Open Graph meta tags
- Semantic heading hierarchy (H1 → H2 → H3)
- `<meta name="theme-color">` for mobile browsers
- Descriptive, keyword-rich alt attributes
- Clean URL-friendly filenames

## Browser Support

- Chrome 80+
- Firefox 80+
- Safari 14+
- Edge 80+
- Mobile Chrome & Safari

---

## Project Structure

```
├── index.html              # Home page
├── about.html              # About / Mission page
├── digital-wallets.html    # Theme Page 1: Digital Wallets & Mobile Payments
├── blockchain-payments.html # Theme Page 2: Blockchain & Crypto Payments
├── ai-security.html        # Theme Page 3: AI & Security in Payments
├── contact.html            # Contact page with form & FAQ
├── style.css               # Complete design system + styles
├── script.js               # All interactive functionality
└── README.md               # This documentation
```

## Data Sources

Statistics referenced throughout the site are sourced from:
- World Bank Global Findex Database (2024)
- McKinsey Global Payments Report (2024)
- Bank for International Settlements (BIS)
- Statista Digital Payments Market Outlook
- NPCI (National Payments Corporation of India) — UPI data
- European Central Bank — Digital Euro reports

---

**Built with AI-assisted development for the FinTech Innovation & the Future of Digital Payments theme.**