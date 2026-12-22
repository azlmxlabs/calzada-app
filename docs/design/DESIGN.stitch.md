# Design System: Calzada App

## 1. Visual Theme & Atmosphere

Calzada App is the administration platform for private developments (privadas) and
apartment buildings (edificio departamental) in Mexico. The atmosphere is calm, orderly
and institutional: the product manages money and the common life of a home, so the
interface is quiet, spacious and trustworthy. Generous whitespace, restrained colour,
one clear action per screen, and no ornament that does not carry meaning.

Colour is never the only signal. Every status is stated in words, and every interactive
element has a visible focus ring.

## 2. Color Palette & Roles

### Light theme

- **Deep Teal Primary (#0F766E)** — the colour of primary actions, active navigation
  and the focus ring. Calm, institutional, unmistakably Mexican residential.
- **Forest Teal Deep (#134E4A)** — headings and text on tinted surfaces.
- **Mist Teal Tint (#F0FDFA)** — subtle tinted backgrounds such as table headers.
- **Paper White (#FFFFFF)** — the page and the surfaces of cards and dialogs.
- **Porcelain Grey (#F8FAFC)** — secondary surfaces, such as muted sections.
- **Graphite Ink (#0F172A)** — body text.
- **Slate Text (#475569)** — secondary text and captions.
- **Cloud Grey (#E2E8F0)** — borders and dividers.

### Dark theme

- **Luminous Teal (#2DD4BF)** — primary actions on dark surfaces.
- **Deep Teal Primary (#0D9488)** — the active state on dark surfaces.
- **Bright Mint Tint (#CCFBF1)** — headings and text on dark tinted surfaces.
- **Midnight Navy (#0B1220)** — the page background.
- **Slate Navy Card (#16233A)** — cards, dialogs and sticky bars.
- **Bright Cloud (#E2E8F0)** — body text.
- **Dim Cloud (#A8B6C8)** — secondary text and captions.
- **Steel Border (#24334D)** — borders and dividers.

### Status colours, identical in both themes

- **Verde Al día (#15803D)** — up to date.
- **Ámbar Pagos pendientes (#B45309)** — payments pending.
- **Rojo Moroso (#B91C1C)** — delinquent.
- **Azul Informativo (#1D4ED8)** — information.
- **Gris Neutro (#334155)** — neutral state.

## 3. Typography Rules

Inter for everything, loaded so that no external request is made at run time. Headings
are set slightly tighter and heavier than body text; body text stays at 16px with a
line height of 1.5; captions are 12px and are only used for metadata, never for content
a person has to read. Amounts, dates and folios use tabular figures so that columns of
pesos line up. A page carries exactly one large heading and the heading levels never
skip.

## 4. Component Stylings

- **Buttons:** subtly rounded corners (8px radius), solid deep teal with white text for
  the primary action, outline style for secondary actions, and a muted red only for
  destructive actions. Every button has a 2px focus ring with a 2px offset.
- **Cards and containers:** gently rounded corners (8px), white or slate navy surface,
  one pixel cloud grey border, and a whisper-soft shadow that is barely visible.
- **Inputs and forms:** white or slate navy fill, one pixel border, 6px radius, a teal
  focus ring, and an error message in muted red directly under the field.
- **Status badges:** pill shaped, with a light tinted background, a stronger text colour
  and a matching one pixel border, always accompanied by the status text.
- **Tables:** header row on a muted surface, rows separated by hairline dividers, no
  vertical rules, and a hover highlight.

## 5. Layout Principles

Mobile first with a single column; from 1024px the layout becomes a sidebar plus a
content area. Cards and panels are padded with 16px, sections with 32px, and major
blocks with 48px. Text is never stretched past 72 characters. Tables become stacked
lists below 768px and never scroll horizontally. Every interactive element is at least
44 by 44 pixels when it is the only way to reach an action.

## 6. Product Rules

The interface is in Mexican Spanish, with pesos shown as 1,250.50 MXN and dates as 22
de diciembre de 2026. The local terms are used: Privada, Edificio departamental, Cuota,
Recargo, Folio, Moroso, Pagos pendientes, Al día, Comité, Reglamento vecinal,
Inconformidad, Reporte mensual.
