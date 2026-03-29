# AccessHub — Product Requirements Document

**Version:** 1.0 — MVP  
**Status:** Draft for Review  
**Date:** February 2026  
**Region:** Canada  
**Compliance Target:** WCAG 2.2 AA  
**Business Model:** Free / Non-profit Public Service

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Problem Statement](#2-problem-statement)
3. [Goals & Success Metrics](#3-goals--success-metrics)
4. [User Personas](#4-user-personas)
5. [Information Architecture](#5-information-architecture)
6. [Feature Specifications](#6-feature-specifications)
7. [Technical Architecture](#7-technical-architecture)
8. [WCAG 2.2 AA Compliance Strategy](#8-wcag-22-aa-compliance-strategy)
9. [UI/UX Design Principles](#9-uiux-design-principles)
10. [Content Governance](#10-content-governance)
11. [MVP Scope](#11-mvp-scope)
12. [Phased Roadmap](#12-phased-roadmap)
13. [Risks & Mitigations](#13-risks--mitigations)
14. [Open Questions](#14-open-questions)
15. [Appendix — Compliance Reference](#15-appendix--compliance-reference)

---

## 1. Executive Summary

AccessHub is a free, publicly available web platform that serves as the definitive North American hub for accessibility and inclusivity resources. It addresses a critical gap in the ecosystem: organisations trying to improve their accessibility posture have no single, trustworthy, action-oriented destination to start from, and private individuals with disabilities often struggle to find consolidated information on funding, assistive technologies, legal rights, and support services.

The MVP launches three core modules — a **Company Accessibility Planner**, a **Resource Directory**, and a **Glossary** — built on a Next.js + Wix Headless CMS stack, deployed as a static site via Cloudflare Pages (triggered on every GitHub push). WCAG 2.2 AA compliance is a hard launch gate across all pages. Because this platform is itself a demonstration of accessible design, every architectural and UX decision must be held to the same standard we ask of others.

> **Mission:** To make accessibility knowledge and planning tools universally available — removing cost, jargon, and complexity as barriers to a more inclusive world.

---

## 2. Problem Statement

### 2.1 For Small-to-Medium Businesses

SMBs that want to improve accessibility face a fragmented landscape. The barrier for creating accessible spaces is daunting due to the large and decentralized amount of information available. Companies want to do right by their communities but there is no tool that lets an SMB quickly understand their obligations, identify gaps, and walk away with a concrete, printable action plan — without hiring a consultant.

### 2.2 For Private Individuals with Disabilities

Individuals seeking government funding programs, assistive technology directories, support organisations, or legal rights information must navigate dozens of disconnected government portals and charity websites to find the right programs for them. Information is difficult to find the up to date resources of.

### 2.3 The Credibility Problem

Any platform claiming to be an authority on accessibility that is itself inaccessible immediately destroys its credibility. This is both an ethical obligation and a strategic must: our users include people who use screen readers, keyboard-only navigators, users with cognitive disabilities, and low-vision users.

---

## 3. Goals & Success Metrics

| Goal                            | KPI                                      |
| ------------------------------- | ---------------------------------------- |
| Drive SMB plan creation         | Up-to-date Accessibility plans displayed |
| Serve individuals effectively   | Getting positive feedback from users     |
| Establish glossary as reference | Correctly displaying Glossary           |
| Demonstrate accessible delivery | WCAG 2.2 AA audit pass                   |

---

## 4. User Personas

### Persona A — Maya, Owner of 10 person Pottery Cafe

| Attribute           | Detail                                                                                                                                          |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| Role                | Owns a small Local Business in Dartmouth                                                                                                        |
| Goal                | Make their Pottery classes and events more accessible                                                                                           |
| Pain Points         | No budget for an external consultant. Doesn't know where to start. Needs something she can show that the business carers about it's community. |
| Tech Comfort        | High — uses web apps daily, but not a developer                                                                                                 |
| Session Behaviour   | Goal-driven, short sessions. Wants to build a plan, export it, and leave with an artefact she can act on.                                       |
| Accessibility Needs | None identified, but she will share the exported PDF with colleagues who may have visual impairments.                                           |

### Persona B — Daniel, 38, Wheelchair User & Freelance Designer

| Attribute           | Detail                                                                                                                  |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Role                | Self-employed; navigates multiple government funding programs and assistive tech options                                |
| Goal                | Find available government grants for workplace equipment modifications and identify advocacy organisations in his state |
| Pain Points         | Funding information is fragmented across state and federal sites. Eligibility criteria buried in long documents.        |
| Tech Comfort        | Medium — uses tablet with touch navigation, occasionally uses voice control                                             |
| Session Behaviour   | Exploratory. Follows links. Saves/bookmarks. Returns multiple times before acting.                                      |
| Accessibility Needs | Motor impairment — must work without fine mouse control. Large touch targets required. No time-based interactions.      |

### Persona C — Jordan, DEI Coordinator at a 200-person Retailer

| Attribute           | Detail                                                                                                  |
| ------------------- | ------------------------------------------------------------------------------------------------------- |
| Role                | Responsible for training, inclusive language guidelines, and reporting to the board                     |
| Goal                | Look up correct terminology for a company-wide communication policy. Verify language before publishing. |
| Pain Points         | Terms evolve quickly. Existing style guides are outdated. Needs a citable, authoritative reference.     |
| Tech Comfort        | High                                                                                                    |
| Session Behaviour   | Quick reference. Search-in, find term, copy definition, leave. Values speed and brevity.                |
| Accessibility Needs | None identified, but values plain language for internal communications.                                 |

---

## 5. Information Architecture

The MVP comprises four top-level destinations. A persistent global navigation bar provides access to all four, with a visible skip-to-content link as the first focusable element on every page.

| Page / Module                 | Primary User                                            |
| ----------------------------- | ------------------------------------------------------- |
| Home                          | All users — discovery, orientation, wayfinding          |
| Company Accessibility Planner | SMBs — Maya archetype                                   |
| Resource Directory            | Individuals + organisations — Daniel archetype          |
| Glossary                      | DEI coordinators, HR, general public — Jordan archetype |
| About / Contact (static)      | Trust-building; secondary                               |

---

## 6. Feature Specifications

### 6.1 Home Page

**Purpose:** Rapidly orient all three user types and route them to the correct module. Communicate trust, clarity, and accessibility credibility in under 10 seconds.

**Key Components:**

- Hero section with a clear value proposition
- "About the Accessibility Hub" proof strip — brief explanation, plain language, no jargon
- A button taking us to the My Plan Tool
- Footer with contact, about, accessibility statement link, and plain-language privacy notice

**Accessibility Requirements:**

- No carousels or sliders — static content only at MVP
- All images require descriptive alt text managed in Wix CMS
- Focus order must match reading order; all interactive elements keyboard-reachable

---

### 6.2 Company Accessibility Planner

**Purpose:** Allow SMB representatives to browse categorised accessibility action items presented as cards, add relevant items to a personalised plan, and export the resulting plan as a well-formatted PDF — with no account or login required.

**Core User Flow:**

1. User lands on the Planner page and sees a brief explainer (3 steps each having 2-3 sentences, plain language)
2. Category tabs or a visible filter panel let the user narrow cards by domain: Physical Space, Digital Products, HR & Policy, Communications, Customer Experience
3. Each card displays: action title, summary tag to display plain-language description (max 60 words) on click, cost indicator (Free / Nominal / Small / Medium / Significant), Timeline (Less than a week / 3 months / 1 year), and an "Add to Plan" button
4. A persistent sticky sidebar (or bottom drawer on mobile) shows the current plan item count with a live-updating accessible status announcement
5. User clicks "Download My Plan" — a print-formatted PDF is generated client-side and downloaded immediately. No data is transmitted or stored.

> **Key Decision:** PDF generation is done entirely client-side using `react-pdf/renderer`. No plan data is sent to a server. This eliminates privacy concerns, removes authentication requirements, and keeps infrastructure simple for MVP.

**Card Data Model (Wix CMS Collection Schema):**

| Field       | Type & Notes                                         |
| ----------- | ---------------------------------------------------- |
| `title`     | Text                                                 |
| `body`      | Long text , plain language required                  |
| `Community` | Reference → Category collection                      |
| `cost`      | Text — Free / Nominal / Small / Medium / Significant |
| `time`      | Text — Less than a week / 3 months / 1 year          |

**PDF Export Specification:**

- One item per row in a structured table: Action, Community, Cost, Time
- Footer on each page: AccessHub URL, generation date, plain-language disclaimer
- PDF must be tagged (accessible PDF) — headings, table headers, reading order defined
- Font size minimum 11pt in exported PDF; colour contrast must meet WCAG 4.5:1

**Accessibility Requirements:**

- "Add to Plan" button must have a descriptive ARIA label: e.g. `"Add 'Install Accessible Washrooms' to your plan"`
- Time indicators and cost badges must not rely on colour alone — include text labels
- Sticky plan sidebar must be dismissible via keyboard and not obscure main content focus

---

### 6.3 Resource Directory

**Purpose:** Provide a directory of accessibility resources for both private individuals and organisations. Resources are admin-managed in Wix CMS and cover government funding, legal guidance, assistive technology directories, support organisations, and training programs.

**Resource Data Model (Wix CMS Collection Schema):**

| Field         | Type & Notes                                                        |
| ------------- | ------------------------------------------------------------------- |
| `term`        | Text                                                                |
| `links`       | reference to links table including the name of source and hyperlink |
| `description` | Optional long text                                                  |

**Resource Card Display:**

- Title (linked to external URL, opens in new tab with `aria-label` noting this)
- Short description
- "Last verified" date badge — transparency over currency of information
- Resource type badge (text + colour — never colour alone)
- Contact snippet if available

**Accessibility Requirements:**

- External links must include visually hidden text: `"(opens in new tab)"`
- Card grid must maintain logical tab order; cards must be navigable without a mouse

---

### 6.4 Glossary

**Purpose:** Provide a definitive, admin-managed reference for accessibility and inclusivity terminology. Serves as a citable source for HR teams, DEI coordinators, communications teams, and anyone seeking plain-language definitions.

**Glossary Term Data Model (Wix CMS Collection Schema):**

| Field        | Type & Notes                                          |
| ------------ | ----------------------------------------------------- |
| `name`       | Text — the term as it should appear                   |
| `definition` | Rich text — plain language, max 200 words recommended |
| `other`      | Long text — optional, shows term in context           |

**Glossary Page UX:**

- Category filter tabs above the term list
- Each term renders as a definition list (`<dl>`, `<dt>`, `<dd>`) for semantic correctness
- "Avoid" terms surface a redirect: searching for an outdated term shows "You may be looking for: [correct term]" with a link
- Permanent URL per term (e.g. `/glossary/augmentative-alternative-communication`) for sharing and citation

**Accessibility Requirements:**

- Definition list markup (`<dl>`, `<dt>`, `<dd>`) is the correct semantic structure for this content
- Accordion expansion must be keyboard operable; use `<button>` elements with `aria-expanded`

---

## 7. Technical Architecture

### 7.1 Stack Overview

| Layer                     | Technology & Rationale                                                                                                                                                  |
| ------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Frontend Framework**    | Next.js (App Router) — SSR/SSG for SEO and screen reader compatibility; React Server Components reduce JS bundle sent to client                                         |
| **CMS**                   | Wix Headless CMS — structured content collections, built-in media management, familiar editor UI for non-technical content admins                                       |
| **Hosting & CDN**         | Cloudflare Pages — global edge network, automatic HTTPS, generous free tier appropriate for a non-profit, DDoS protection included                                       |
| **Build & Deploy**        | GitHub Actions — on every push to `main`, a Next.js static export (`next export`) is built and deployed to Cloudflare Pages via the Cloudflare Pages GitHub integration |
| **PDF Generation**        | `react-pdf/renderer` (client-side) — produces tagged, accessible PDFs without a server round-trip; zero data leaves the browser                                         |
| **Accessibility Testing** | axe-core (automated, integrated in CI), manual NVDA/VoiceOver/JAWS testing each sprint                                                                                  |
| **Search**                | Client-side filtering on pre-built JSON data payloads generated at build time from Wix Data API — no third-party search index needed at MVP scale                       |

---

### 7.2 Build & Deploy Pipeline

The deployment pipeline is fully automated and triggered by any push to the `main` branch on GitHub.

```
Developer pushes to main (GitHub)
        │
        ▼
GitHub Actions CI workflow starts
        │
        ├─ Install dependencies (npm ci)
        ├─ Run axe-core accessibility tests (blocks on failure)
        ├─ Run Playwright e2e tests
        ├─ Fetch content from Wix Data API → generates static JSON data files
        ├─ next build → next export (outputs /out static directory)
        └─ Deploy /out to Cloudflare Pages
                │
                ▼
        Cloudflare edge network
        (global CDN, automatic HTTPS, custom domain)
```

**Key pipeline constraints:**

- The `next export` step requires all pages to be statically rendered — no server-side runtime, no API routes with dynamic logic
- Wix Data API is called only at build time; content changes require a new build trigger (GitHub push or a scheduled daily rebuild via GitHub Actions `schedule` trigger)

---

### 7.3 No-Auth Architecture

> **Decision:** The MVP requires no user accounts. Company Planner state is ephemeral (React state only). This eliminates an entire authentication surface area, removes GDPR/CCPA data processing obligations for user PII, and dramatically reduces build and infrastructure complexity.

The trade-off is that users cannot save and return to an in-progress plan across sessions. This is an acceptable MVP constraint.

**Future consideration:** If return-session demand is evidenced by user research post-MVP, plan state can be persisted to `localStorage` (browser-local, no server) as a Phase 2 enhancement, with an optional export-and-reimport flow.

---

### 7.4 Static Site Constraints & Trade-offs

| Constraint                             | Impact                                             | Mitigation                                                                 |
| -------------------------------------- | -------------------------------------------------- | -------------------------------------------------------------------------- |
| No server runtime                      | Cannot serve personalised or session-based content | Acceptable — no auth, no personalisation in MVP scope                      |
| Content updates require a rebuild      | Edits are not live-instantly                       | Scheduled daily rebuild + manual trigger for urgent updates                |
| Wix Data API rate limits at build time | Large content sets could slow builds               | Paginate API calls; cache responses in build artefact                      |
| No server-side search                  | Full-text search limited to pre-built JSON index   | Sufficient at MVP scale; Algolia or Cloudflare Workers can be added later  |
| PDF generation is client-side only     | Heavy PDFs may be slow on low-end devices          | Optimise plan output to avoid excessive content; test on low-spec hardware |

---

### 7.5 Security Considerations

- Wix API key stored in GitHub Actions secrets and Cloudflare Pages environment variables — never committed to the repository
- No user-submitted data stored — eliminates primary injection/XSS attack vectors

---

## 8. WCAG 2.2 AA Compliance Strategy

> **North Star:** This platform IS the accessibility community's resource. Being inaccessible is not a minor bug — it is a mission failure. Accessibility is a launch gate, not a post-launch task.

### 8.1 The Four Principles (POUR)

| Principle          | Implementation Approach                                                                                                                                                                            |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Perceivable**    | All non-text content has text alternatives. Colour contrast ≥ 4.5:1 for normal text, ≥ 3:1 for large text. No information conveyed by colour alone. Captions on any future video content.          |
| **Operable**       | All functionality operable via keyboard. No keyboard traps. Focus indicators visible with ≥ 3:1 contrast ratio (new in WCAG 2.2). No time limits. Skip navigation link as first focusable element. |
| **Understandable** | Plain language standard (Grade 8 reading level target). Form inputs have explicit labels. Error messages are descriptive. Consistent navigation across all pages.                                  |
| **Robust**         | Semantic HTML5 throughout. ARIA only where native semantics are insufficient. Tested with NVDA+Firefox, VoiceOver+Safari, JAWS+Chrome. Valid HTML validated in CI.                                 |

### 8.2 WCAG 2.2 New Criteria (AA Level)

| New Criterion                            | Implementation                                                                                                                   |
| ---------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| **2.4.11 Focus Not Obscured (Minimum)**  | Sticky plan sidebar must not fully cover focused elements — CSS ensures partial visibility at minimum; full visibility targeted. |
| **2.4.12 Focus Not Obscured (Enhanced)** | Target: full visibility of focused elements. Sticky elements sized and positioned to avoid overlap with interactive content.     |
| **2.5.3 Target Size (Minimum)**          | All interactive targets minimum 24×24px; primary buttons and card actions target 44×44px.                                        |
| **3.2.6 Consistent Help**                | Contact link in same location in footer on every page.                                                                           |
| **3.3.7 Redundant Entry**                | Not applicable at MVP (no multi-step forms). Noted for future planner enhancements.                                              |
| **3.3.8 Accessible Authentication**      | Not applicable at MVP (no login). Noted for future phases.                                                                       |

### 8.3 Testing Protocol

**Automated Testing (Every Commit)**

- `axe-core` integrated via `jest-axe` for unit-level component testing
- Playwright end-to-end tests with axe-core injection on key user flows
- Lighthouse CI run on every PR; accessibility score < 90 blocks merge

**Manual Testing (Every Sprint)**

- Screen reader testing: NVDA + Chrome (Windows), VoiceOver + Safari (macOS/iOS)
- Keyboard-only navigation walkthrough of all user flows
- 200% browser zoom test — no horizontal scroll, no content loss
- High contrast mode test (Windows forced colours)

**Third-Party Audit (Pre-Launch)**

- Full WCAG 2.2 AA audit by an external accessibility specialist
- User testing sessions with at least 3 participants who use assistive technology
- Audit report published on the site as an Accessibility Statement (legally best practice)

---

_End of Document — AccessHub PRD v1.0_  
_For questions or revisions, contact the product team._
