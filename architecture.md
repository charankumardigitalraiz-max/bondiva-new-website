# Bondiva Website Architecture & Design

## Approved direction

Build a premium, responsive landing page for private messaging, HD audio calls, and video calls. Preserve the supplied logo. Never use dating language. Reference competitor websites only for high-level information architecture and product communication—not for copied brand elements, wording, unsupported claims, or metrics.

## Design

- **Design Movement:** Contemporary editorial product design with lifestyle warmth and communications-product clarity.
- **Core Principles:** Human first; private-feeling; highly legible; differentiated pacing across sections.
- **Color Philosophy:** Deep plum and aubergine anchor call-focused moments; warm pearl and sandstone make instructional content approachable; coral and rose create a vivid mobile-showcase chapter; lavender gives safety content its own tonal space.
- **Layout Paradigm:** A narrative scroll from an immersive call-first hero into dark feature theatre, an editorial product-story panel, a warm how-it-works / Quick-Connect layout, a vivid mobile showcase, a distinct safety banner, a helpful FAQ, and a final close. Use offset and asymmetrical layouts rather than repeated centered grids.
- **Signature Elements:** Rose radial light, call-screen chrome and control docks; sculptural rings around the phone; numbered editorial wayfinding, card rotations, and a pulsing audio waveform.
- **Interaction Philosophy:** Clear anchor navigation, accessible disclosure-based FAQs, responsive menu, direct CTAs, and honest demo feedback. Do not imply the visible preview connects to a live calling backend.
- **Animation:** Restrained UI motion; honor reduced-motion preferences.
- **Typography System:** Varela Round for expressive headings and Outfit for body/UI. Strong display hierarchy, short line lengths, and high-contrast labels.
- **Brand Essence:** A private, mobile-first place for real-time conversations. Personality: warm, assured, considered.
- **Brand Voice:** Human, concise, and reassuring. Examples: “Connect beyond the moment.” “One tap. A conversation that feels closer.”
- **Wordmark & Logo:** Use the supplied Bondiva logo image unchanged; pair with the text wordmark when needed at small sizes.
- **Signature Brand Color:** Deep Bondiva plum `#430D29`, paired with rose-magenta `#961C58`.

## Architecture

The project is a small static client-rendered website built with Vite and vanilla HTML/CSS/JavaScript. It needs no account, server, or database to render the marketing page. `index.html` contains the semantic sections and native FAQ disclosures; `src/main.js` handles the mobile menu and preview feedback; `src/style.css` implements the responsive art direction. Product photos use project-managed public storage; the original logo is committed in `public/assets/`. `public/manus-routes.json` describes the home route. Vite serves on port 3000 and builds static output to `dist/`.
