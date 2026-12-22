# Feature Specification: Public Landing Page

**Feature Branch**: `feature/TK-001-public-landing-page`

**Created**: 2026-12-22

**Status**: Draft

**Input**: User description: "A public landing page for Calzada App that explains what the SaaS is and the features it offers, with animation and a video in the header."

## Context and boundaries

This feature delivers the public face of Calzada App: the page a person reaches before
they have an account. It explains what the product is, who it is for, and what it
offers, and it invites the visitor to register their private development.

The page belongs to no private development and shows no information of any private
development. It is written for a person who does not know the product yet, so it
carries no jargon and no internal vocabulary of the product.

The user interface of this feature is in Mexican Spanish, as required by the
constitution. This specification, the code, and the identifiers are in English.

## Clarifications

### Session 2026-12-22

- Q: Who is the visitor of the landing page, and what are they expected to do? → A: The visitor is the administrator of a private development or an apartment building who is looking for a way to organize the operation of their home. The page ends in a clear invitation to register the private development. The visitor is not a resident and not a committee member: they arrive before any of them exist in the product.
- Q: What happens with the registration and the sign-in while those screens do not exist? → A: The page carries both actions from the beginning, the one to register the private development and the one to sign in. They look like the other actions of the page and they can be pressed, but pressing them does not take the visitor anywhere and does not ask for anything. The page is built and reviewed with them in place, and they are connected when the screens they point to are built. The page never asks the visitor for personal data before the product is ready.
- Q: How does the visitor who is not ready to register reach the company? → A: There is no way to contact the company from the page. The page has a single action, the registration, and the visitor who is not ready yet keeps the page and comes back later. The registration of private developments and apartment buildings is a separate specification that is still to be written, and the page depends on it.
- Q: What does the visitor do at the end of the page? → A: The visitor registers the private development by themselves, and that person becomes its first administrator. The page says so plainly, so that nobody expects to be signed up for a service that only the operating company can provide. The registration of the private development is a separate feature that is still to be written, and the action of the page is connected to it when that screen exists.
- Q: In which theme is the page published? → A: In both, light and dark. The page follows the preference of the operating system of the visitor, and it offers a switch to choose the other theme. Both themes use the tokens of the design system, and the page is reviewed in both before it is published.
- Q: How complete is the list of features the page presents? → A: Curated. The page presents the features that matter to a person deciding whether the product fits their private development, grouped by the three groups the product serves: what the administrator does, what the committee of neighbors does, and what the resident sees. Every feature the page presents is a real capability of the product, and the page says that the product has more than what it shows.
- Q: How is the motion of the page decided? → A: The movement is decoration. It never carries information that the text does not already carry, it never blocks the reading of the page, and the page stays completely usable and complete when the movement is not shown.
- Q: What is the video in the header? → A: A short, silent, looping clip with an abstract animation that evokes the operation of a private development: cards settling into place, a quota being recorded, a status changing. It shows no screen of the product and no data of any person, it has no sound, and it has a still image as its fallback. It loops, and the page offers a visible control that pauses it, because the movement of the page may not go on for more than five seconds without the person being able to stop it. It is decoration and it is never the only way to understand the page.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Understand what Calzada App is (Priority: P1)

A person lands on the page and understands, in the first seconds, that Calzada App is
a platform to administer private developments and apartment buildings in Mexico, and
that it exists to serve the administrator, the residents' committee and the residents
of one home. The person understands this from the headline and the supporting text,
without scrolling and without any motion playing.

**Why this priority**: If a visitor does not understand what the product is in the
first seconds, nothing else on the page matters. This is the one thing the page must
achieve on its own.

**Independent Test**: Can be fully tested by showing the first screen of the page to a
person who has never heard of the product and asking them to say what the product
does and who it is for.

**Acceptance Scenarios**:

1. **Given** a person who opens the page for the first time, **When** the page
   finishes loading, **Then** they can read a headline that says what Calzada App is,
   a supporting text that says who it serves, and a single primary action, without
   scrolling.
2. **Given** a person reading the first screen, **When** the page is shown with the
   motion and the video turned off, **Then** the headline, the supporting text and the
   primary action are all present and readable.
3. **Given** a person who reads the whole page, **When** they reach the end, **Then**
   they find a clear invitation to register their private development, and the way
   to do it.

---

### User Story 2 - See what the product offers (Priority: P1)

A person who wants to know whether the product fits their private development reads
the features the page presents, and finds the ones that matter to them. The features
are grouped by the three groups the product serves: what the administrator does, what
the committee of neighbors does, and what the resident sees. Each one has a title
and a short explanation of what it does for the person. The person recognizes at
least one thing that they already do by hand, and sees that the product does it for
them.

**Why this priority**: A visitor comparing Calzada App with what they do today is
deciding whether to keep reading. The features are the substance of that decision.

**Independent Test**: Can be fully tested by showing the features section to a person
who administers a private development and asking them to name the tasks the product
would take off their plate.

**Acceptance Scenarios**:

1. **Given** a person reading the features, **When** they reach that section, **Then**
   they find a curated list of the features of the product, each with a title in
   Mexican Spanish and a short explanation of what it does for the person, and the
   list is grouped by the three groups the product serves.
2. **Given** a person reading the features, **When** they look for the operation of
   the committee and of the residents, **Then** they find a section that explains the
   three groups the product serves: the administrator, the committee of neighbors and
   the residents.
3. **Given** a person who is still deciding, **When** they read the section that
   explains how the three groups work together, **Then** they understand that each
   person sees only what belongs to their private development.

---

### User Story 3 - Reach the next step (Priority: P2)

A person who is convinced wants to start. The page shows them the two actions of the
product: one to register the private development, and in doing so become its first
administrator, and one to sign in for the people who already have an account. Both
actions are in the same place in every part of the page, so the person never has to
search for what to do next. Both actions look like the other actions of the page and
can be pressed, but pressing them does not take the person anywhere and does not ask
for anything.

**Why this priority**: The page has one purpose beyond informing: it starts the
relationship. It matters, but it only matters once the visitor understands the
product.

**Independent Test**: Can be fully tested by showing the page to a person who wants to
use the product and confirming that they find the action to take and can say what
happens after they take it.

**Acceptance Scenarios**:

1. **Given** a person on the page, **When** they look for what to do next, **Then**
   they find the action to register the private development and the action to sign
   in, both in the same place.
2. **Given** a person who comes from a link to a specific part of the page, **When**
   the page opens, **Then** they arrive at that part and the rest of the page is
   available to them.
3. **Given** a person who is not ready to register, **When** they read the page to the
   end, **Then** they find the same two actions, and nothing that asks them for
   personal data before they decide to start.

---

### User Story 4 - Read the page on any device and with the motion turned off (Priority: P2)

A person reads the page on a phone, on a tablet or on a computer, in the light theme
or in the dark theme, and a person whose system asks for less movement reads it
without the movement. In every case, the page is complete, legible and usable, and
the video and the movement never stand between the person and the content.

**Why this priority**: Many of the people who administer a private development read
from a phone, and some of them get motion sick or simply prefer less movement. It is
part of the product being trustworthy.

**Independent Test**: Can be fully tested by reading the page on a phone, on a
desktop, and with the system preference for less movement turned on, and confirming
that nothing is lost in any of the three.

**Acceptance Scenarios**:

1. **Given** a person on a phone, **When** the page is opened, **Then** the content
   is readable, the actions can be reached, and the page does not scroll sideways.
2. **Given** a person whose system asks for less movement, **When** the page is
   opened, **Then** the movement and the video do not play, and the page is complete
   without them.
3. **Given** a person who navigates with the keyboard alone, **When** they move
   through the page, **Then** they can reach every link and every action, and they can
   always see where they are.
4. **Given** a person whose system asks for the dark theme, **When** the page opens,
   **Then** the page is shown in the dark theme, with the same content and the same
   actions, and the person can switch to the light theme if they want to.
5. **Given** a person who chose a theme, **When** they come back to the page later,
   **Then** the page opens in the theme they chose.

### Edge Cases

- What happens when the video cannot be played, because the connection is slow or the
  device does not support the format? The still image stays in its place, the layout
  does not move, and the person reads the same content.
- What happens when the clip shows a card, a quota or a status? The clip shows shapes
  and movements that evoke that operation; it never shows the screen of the product,
  never shows a name, and never shows an amount of money of a person.
- What happens when the person reaches the page with the motion turned off? Nothing
  is missing: the movement never carried content of its own.
- What happens when the person pauses the clip of the header? The animation stops on
  the frame it shows, the still image stays available, and the control lets the person
  start it again. The page is complete with the clip paused.
- What happens when the page is printed? The person gets a readable document with the
  content in a sensible order, without the video and without the movement.
- What happens when the text is enlarged to 200 percent? The content stays readable and
  usable, and the actions are still reachable.
- What happens when a person arrives from a search engine or from a shared link? They
  arrive at the beginning of the page and understand the product without any
  previous context.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The platform MUST provide a public page that any person can open
  without an account.
- **FR-002**: The page MUST state what Calzada App is, in a headline and a supporting
  text that are readable without scrolling.
- **FR-003**: The page MUST state who the product serves: the administrator, the
  committee of neighbors and the residents of a private development or an apartment
  building.
- **FR-004**: The page MUST present a curated list of the features of the product,
  each with a title and a short explanation written for a person who does not know
  the product, and the list MUST be grouped by the three groups the product serves.
- **FR-005**: The page MUST explain that each person sees only what belongs to their
  private development, and that the data of one private development is never shown to
  another.
- **FR-006**: The page MUST offer the action to register a private development and
  the action to sign in, in the same place in every part of the page, and MUST state
  that the person who registers a private development becomes its first
  administrator.
- **FR-007**: The page MUST NOT offer any way to contact the company, and MUST NOT
  ask the visitor for any personal data before they decide to register.
- **FR-008**: The page MUST be complete and usable when the movement is not shown, and
  MUST NOT hide content behind the movement.
- **FR-009**: The movement of the page MUST respect the preference of the operating
  system of the person, MUST NOT move more than 5 seconds without the person being
  able to stop it, and MUST NOT flash.
- **FR-010**: The video of the header MUST be silent, MUST show an abstract animation
  that evokes the operation of a private development without showing any screen of the
  product, any name or any amount of money of a person, MUST NOT be the only way to
  understand the page, MUST show a still image while it is not playing or when it
  cannot be played, and, while it is playing, MUST offer a visible control that pauses
  it, operable with the keyboard alone and labelled in Mexican Spanish.
- **FR-011**: The video MUST NOT start playing on its own before the person has
  interacted with the page, and MUST NOT carry sound.
- **FR-012**: Every image and every video MUST have a text alternative that describes
  what it shows, and the alternative MUST be written for a person who cannot see it.
- **FR-013**: The page MUST be fully operable with the keyboard alone, MUST show a
  visible focus on every element a person can reach, and MUST pass the automated
  accessibility check with no serious or critical violations.
- **FR-014**: The page MUST be readable and usable at 200 percent zoom and at a
  viewport width of 320 pixels, without sideways scrolling of the main content.
- **FR-015**: Every text of the page MUST be written in Mexican Spanish, and every
  error or empty state MUST state what happened and what the person can do about it.
- **FR-016**: The page MUST NOT show any information of a private development, any
  real name, any amount of money of a person, and any screen of the product that
  contains data of a person.
- **FR-017**: The page MUST reach the performance budgets of the project on a mobile
  connection with throttling, measured with the automated audit of the project.
- **FR-018**: The page MUST offer the same content and the same actions to a person
  who arrives through a link to a specific part of the page.
- **FR-019**: The page MUST have a printed version that keeps the content in a
  sensible order, without the video and without the movement.
- **FR-020**: Every feature the page presents MUST be a real capability of the
  product, and the page MUST state that the product offers more than what it shows.
- **FR-021**: The page MUST be published in the light theme and in the dark theme, it
  MUST follow the preference of the operating system of the visitor when the visitor
  has not chosen, and it MUST offer a way to switch between the two. Both themes MUST
  use the tokens of the design system, and neither theme may be the only one that is
  readable.
- **FR-022**: The choice of theme MUST be remembered by the page, so that a person who
  chose one theme does not have to choose it again on the next visit.
- **FR-023**: While the screens of the registration and the sign-in are not built
  yet, the two actions MUST look like the other actions of the page and MUST be
  operable with the keyboard alone, and pressing them MUST NOT take the visitor to a
  page that does not exist, MUST NOT ask the visitor for anything, and MUST NOT
  change the content of the page.

### Key Entities

- **Landing section**: A part of the page with a purpose of its own: the header, the
  features, the three groups the product serves, and the closing invitation. Each one
  states what it wants the visitor to understand.
- **Feature of the product**: A capability that the page presents, with the title and
  the short explanation that are shown, and the group of the product it belongs to.
- **Call to action**: The action that the page offers, with the text that describes it
  and where it takes the visitor. The page has one, and it is the registration.
- **Motion**: A decoration that the page shows to guide the eye, with its duration and
  its condition of being shown. It never carries information of its own.
- **Header clip**: The short silent video of the header, an abstract animation that
  evokes the operation of a private development without showing any screen of the
  product, with its still image as the fallback, and with a visible control that pauses
  it while it plays.

## Out of Scope

The following belong to later features and MUST NOT be built as part of this one:

- The registration of the private development itself, the sign-in screen and the
  session. The two actions of the page are built and reviewed with this feature and
  they are connected to those screens when those screens are built.
- The screens of the administration, committee and resident cores.
- A public blog, a news section, a page of frequently asked questions, and a page of
  terms and conditions.
- Any way to contact the company from the page, and any form that stores messages or
  personal data of a visitor.
- The pricing of the product and any plan comparison.
- Any translation of the page into a language other than Mexican Spanish.
- Tracking of the visitor's behavior.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 90% of the people who see the page for the first time can say what the
  product does and who it is for, without scrolling and with the movement turned off.
  The outcome is measured by showing the first screen, with the movement turned off and
  without scrolling, to ten people who have never heard of the product, and asking
  each of them to say in one sentence what the product does and who it is for. The
  outcome is met when at least nine of the ten answers are correct.
- **SC-002**: 90% of the people who reach the features section name at least one task
  the product would take off their plate. The outcome is measured by showing the
  features section to ten people who have never heard of the product, and asking each
  of them to name one task the product would take off their plate. The outcome is met
  when at least nine of the ten answers name a real task of the product.
- **SC-003**: The two actions of the product, the registration and the sign-in, are
  found by every person who looks for them, and pressing them never leaves the
  visitor on a page that does not exist and never asks them for anything.
- **SC-004**: Every feature the page presents is a real capability of the product,
  and the three groups the product serves are all covered, so that a person who
  administers a private development and a person who lives in one both find what
  concerns them.
- **SC-005**: The page passes the automated accessibility check with zero serious and
  zero critical violations, and every flow is completable with the keyboard alone.
- **SC-006**: The page keeps the content readable at 200 percent zoom and at a
  viewport width of 320 pixels, with no sideways scrolling of the main content.
- **SC-007**: 100% of the pages show the same content and the same actions to a
  visitor who asks for less movement.
- **SC-008**: The page shows no information of any private development and no data of
  any person, and this is verified by the automated checks of the project.
- **SC-009**: The page meets the performance budgets of the project on a mobile
  connection with throttling.

### Quality gates inherited from the constitution

- The change is reviewed against the OWASP Top 10 and every applicable control is in
  place.
- Every interface text is Mexican Spanish; every identifier and comment is English.
- The visual style comes from DESIGN.md, and the screen is generated and reviewed in
  Stitch before it is programmed.
- The performance budgets of the constitution are met, with the Lighthouse audit run
  for the interface changes.
- The motion and the video respect the operating system preferences of the person, as
  principle VI requires.

## Assumptions

- The page is public: it is readable by anyone, and it is the only page of the
  product that does not require an account.
- The visitor is the administrator of a private development or an apartment building.
  The resident and the committee member are described in the page, but they arrive at
  the product through their own administrator.
- The page describes the product as the constitution defines it today. The features
  that are not built yet are described as what the product will offer, and the wording
  of the page is reviewed against the state of the product before it is published.
- The primary action leads to the public registration of a private development, and
  the person who registers it becomes the first administrator of that private
  development. The registration screen, the sign-in screen and the session belong to
  separate features, and the two actions of the page are connected to them when
  those screens are built.
- The page has no way to contact the company. The registration of private
  developments and apartment buildings, and the sign-in, are separate specifications
  that are still to be written. The page is built and reviewed with the two actions in
  place, they look like the other actions of the page and can be pressed without
  leading anywhere, and they are connected when those screens are built.
- The movement and the video are built with the capabilities the project already has,
  and the tools that produce them are part of the implementation phase of this
  feature.
- The page is published at the address the operating company decides, and it is the
  address that the shared links point to.
- The illustrations and the clip of the header are made for this product and do not
  show real people, real private developments or real amounts of money.
