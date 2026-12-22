# Interface Contract: Public Landing Page

**Phase**: 1 — Design and Contracts
**Date**: 2026-12-22
**Input**: [spec.md](./spec.md), [data-model.md](./data-model.md), [research.md](./research.md)

The landing page publishes no API and consumes none. It has no form, it accepts no
input, and it calls no third party. This document states the contracts the feature
does have: the public route it serves, the behaviour of its two actions, the theme
contract, the contract of the clip of the header, and the accessibility contract that
the review checks.

---

## 1. The public route

| Item | Contract |
| --- | --- |
| Method and path | `GET /` |
| Authentication | None. The route is public and is the only route of the product that does not require an account |
| Rendering | Static. The route is prerendered at build time and served as static content |
| Response | HTML of the landing page, with the metadata of the page, the theme of the visitor applied before the first paint, and the poster image of the header |
| Content type | `text/html; charset=utf-8` |
| Errors | None. The route cannot fail at request time, because it reads nothing |
| Personal data | None is read, none is written, none is requested |
| Cookies | None. The page sets no cookie |
| Third-party requests | None. The typeface is self-hosted through `next/font` |
| Response headers | The security headers of the framework: `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, and the content security policy of the project |

### Behaviour of the route

- The route is the front door of the product: it is served at the root of the domain.
- The route never redirects and never asks for anything.
- The route is the same for every visitor, apart from the theme, which is read from the
  browser of the visitor.
- The route keeps working with JavaScript disabled: the page is complete, the actions
  are visible, and the light theme is used.

## 2. The two actions of the page

Both actions appear in the header and in the closing block, in the same place in
every part of the page, as the specification requires (FR-006).

| Item | Contract |
| --- | --- |
| Element | `<button type="button">` |
| Appearance | The appearance of the other actions of the page: the registration as the primary action, the sign-in as the secondary one, with the tokens of DESIGN.md |
| Focus | Reachable with the keyboard alone, with a visible focus ring (`ring` token), never obscured |
| Minimum size | At least 44 by 44 pixels, as the layout section of DESIGN.md requires |
| On press | Nothing happens. No navigation, no request, no dialog, no change of content, no change of the state of the page |
| Announced as | A button, with its label. The accessible name is the label of the action |
| `href` | `null` while the screens do not exist. The component does not render a link while the value is `null` |
| When the screens exist | The action becomes a link to the route of its screen. This change belongs to the specifications of the registration and the sign-in |

**Why a button and not a link**: FR-023 requires that pressing the actions MUST NOT
take the visitor to a page that does not exist. A link to a missing route would
produce a 404, which is exactly the broken page the requirement forbids.

## 3. The theme contract

| Item | Contract |
| --- | --- |
| Where the choice is kept | `localStorage`, under the single key `calzada-theme` |
| Accepted values | `'light'` or `'dark'` |
| Unrecognized value | Ignored. The page falls back to the preference of the operating system |
| How it is applied | The attribute `data-theme` on the `<html>` element |
| When it is applied | Before the first paint, by an inline script in the root layout, so that the page never shows the wrong theme |
| System preference | `prefers-color-scheme: dark`, used when the visitor has not chosen |
| Scope of the choice | The browser of the visitor, on the device of the visitor. It is not sent anywhere and it is not personal data |
| Both themes | Every token of DESIGN.md has a value in both themes, and the two themes use the same semantic tokens |
| Contrast | Every text of the page meets 4.5:1 in both themes, as the palette of DESIGN.md states |

## 4. The contract of the clip of the header

| Item | Contract |
| --- | --- |
| Asset | `/media/landing-header-clip.mp4`, rendered from the Remotion composition of the repository |
| Poster | `/media/landing-header-poster.png`, always present and always loaded first |
| Sound | None. The file has no audio track and the element carries `muted` |
| Loop | Yes, while it is playing |
| Pause control | While the clip plays, the page shows a visible control that pauses it and starts it again. It is operable with the keyboard alone, it carries a label in Mexican Spanish, and it never appears while the clip is not playing |
| Format | MP4 (H.264), compatible with the browsers of the target platform |
| Duration | Short enough to keep the page within the performance budget; the exact duration is fixed in the composition |
| Content | Abstract animation that evokes the operation of a private development. No screen of the product, no name, no amount of money of a person, no real private development |
| Playback | Starts on the first interaction of the person (click, tap, scroll or key press). It never starts on its own (FR-011) |
| Reduced motion | The clip never plays when the operating system asks for reduced motion; the poster stays |
| Loading | The video file is not requested until the first interaction, so it never competes with the first contentful paint |
| Text alternative | The clip carries a text alternative that describes what it shows, for a person who cannot see it |

## 5. The accessibility contract

| Item | Contract |
| --- | --- |
| Markup | Semantic HTML. One `heading-1` per view, and no level is skipped |
| Keyboard | Every interactive element is reachable and operable with the keyboard alone, in a logical order, with a visible focus that is never obscured |
| Contrast | At least 4.5:1 for the text, 3:1 for the large text, in both themes |
| Status by colour | The page shows no status, so no meaning is carried by colour alone |
| Zoom and width | The content is readable at 200 percent zoom and at 320 CSS pixels wide, without sideways scrolling of the main content |
| Motion | The movement is reduced to zero when the operating system asks for reduced motion, and the page stays complete without it |
| Automated scan | `axe`, through Playwright, on the landing route: zero serious and zero critical violations, and a Lighthouse accessibility score of 100 |
| Manual verification | The keyboard path of the page is walked by hand before the merge and recorded in the task record |
| Icons | Every decorative icon has an empty alternative text; no icon carries meaning on its own |

## 6. The print contract

| Item | Contract |
| --- | --- |
| Print styles | The page has a printed version with the content in a sensible order, without the clip and without the movement |
| Source of the styles | The print styles of DESIGN.md, in the same task that uses them |

## 7. Traceability of the requirements

Every requirement of the specification is carried by an artifact of this feature.
This table is the evidence of the closure gate.

| Requirement | Where it is carried |
| --- | --- |
| FR-001 | Section 1, the public route |
| FR-002 | Section 1, the metadata of the route, and the content model (`header.headline`, `header.supportingText`) |
| FR-003 | The content model (`groups`), the three groups the product serves |
| FR-004 | The content model (`FeatureGroup`, `Feature`) |
| FR-005 | The content model (`promise.isolation`) |
| FR-006 | The content model (`Action`) and section 2, the two actions |
| FR-007 | Section 1, no contact channel, and the absence of any form |
| FR-008 | Section 5, the page stays complete without the movement, and section 4, the poster fallback |
| FR-009 | Section 5, the movement is reduced to zero |
| FR-010 | Section 4, the contract of the clip, including the pause control |
| FR-011 | Section 4, the clip plays after the first interaction |
| FR-012 | Section 4, the text alternative of the clip |
| FR-013 | Section 5, the accessibility contract |
| FR-014 | Section 5, the zoom and the width |
| FR-015 | The content model, every string is in Mexican Spanish |
| FR-016 | Section 1, no personal data and no third-party request |
| FR-017 | Section 1, the static route, and the performance budgets of the quickstart |
| FR-018 | Section 1, the route is the same for every visitor, apart from the theme |
| FR-019 | Section 6, the print contract |
| FR-020 | The content model (`promise.moreThanShown`) |
| FR-021 | Section 3, the theme contract |
| FR-022 | Section 3, the theme is remembered in the browser |
| FR-023 | Section 2, the two actions are buttons that lead nowhere |

The nine measurable outcomes of the specification are verified by the journeys of
[quickstart.md](../quickstart.md):

| Outcome | Journey that verifies it |
| --- | --- |
| SC-001 | 1. The visitor understands the product |
| SC-002 | 1 and 2. The visitor understands the product and names a task of the product |
| SC-003 | 3. The visitor finds the two actions, and pressing them changes nothing |
| SC-004 | 2. The visitor names a task of the product |
| SC-005 | 7. The accessibility of the page |
| SC-006 | 4. The page is readable on a phone and zoomed |
| SC-007 | 7. The accessibility of the page, with the movement turned off |
| SC-008 | 9. The privacy of the page |
| SC-009 | 8. The performance of the page |

## 8. What this feature does not publish

For the avoidance of doubt, and because the following are separate specifications:
the registration of a private development, the sign-in, the session, the three cores
of the product, the public API, the file storage, the audit log, the reports and the
exports. The landing page opens none of them.
