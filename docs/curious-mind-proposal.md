# The Curious Mind: Reference Analysis and UX Architectaure

Status: **proposal for review. No implementation has started.**
Target: labs.winfredkagendo.com

---

## 0. Verification limits

- **Text-fetched references:** Lusion, Neal's Deep Sea, The Pudding and Google Arts & Culture returned useful text. The Boat, Make Me Pulse 2019 and Bruno Simon returned almost nothing (a preloader or start screen). Species in Pieces failed to load.
- **Tags:**
  - **[F]** = verified from fetched text.
  - **[K]** = prior knowledge, not verified this session.
- **Interaction, motion and performance are [K] for every site.** They can be verified in the browser on request.
- **Images were not visible to me.** The image viewer returned nothing usable. Asset notes below rely on filenames, dimensions and file types, and the scene-to-chapter mapping is provisional.
- **"Nomadic Tribe":** it appears in the brief but not in the reference list. Assumed to be the Make Me Pulse-built Nomadic Tribe (character-led journey). To be confirmed.

---

## 1. Reference analysis

Dimension key: 1 first impression, 2 information architecture, 3 navigation and control, 4 story structure, 5 scroll and motion, 6 layering and depth, 7 interactive discovery, 8 type and hierarchy, 9 mobile and accessibility, 10 rendering and performance.

### The Boat (SBS)
1. [F] Preloader says "headphones recommended". Sound is part of the contract.
2. [K] One linear narrative divided into chapters.
3. [K] Scroll is the only real control, with a chapter menu.
4. [K] Adapted short story told as graphic panels. Strong emotional arc.
5. [K] Panels are revealed, held and cross-faded to scroll position. Audio cues are tied to position.
6. [K] Hand-drawn ink plates split into foreground, mid and sky layers, with slight parallax.
7. [K] Minimal. It is a guided read.
8. [K] Sparse, quiet caption text over art.
9. [K] Audio dependence is an accessibility risk, so text must stand alone.
10. [K] Mostly 2D layers, which are cheap. Heavy art is lazy-loaded per chapter.

### Make Me Pulse 2019 and Nomadic Tribe
1. [F] START gate, "Best experienced with sound", NEXT. A deliberate ritual entry.
2. [K] Small and linear.
3. [F] NEXT-driven. Little free navigation.
4. [K] Character-led journey through places.
5. [K] Camera moves and transitions replace scroll.
6. [K] WebGL depth and lighting.
7. [K] Light hotspots.
8. [K] Short labels, art-led.
9. [K] WebGL-heavy, so accessibility is weak and a fallback is needed.
10. [K] WebGL with a preloader. We will not replicate this (no 3D).

### Bruno Simon
1. [F] "Please drive around... discover the many secrets... don't break anything." Playful, with a promise of secrets.
2. [K] Spatial. Areas are places in a world.
3. [K] Direct control of an avatar.
4. [K] No fixed order. Meaning comes from wandering.
5. [K] Physics-driven motion, not scroll.
6. [K] True 3D.
7. [K] Strong: secrets, collectibles, easter eggs.
8. [K] Signage and in-world text.
9. [K] Weak on mobile and for screen readers.
10. [K] Three.js plus physics. We will not replicate this, but we keep the "secrets" mechanic.

### Lusion
1. [F] Bold claim headline, "SCROLL TO EXPLORE".
2. [F] HOME / ABOUT / PROJECTS / CONTACT / LABS. Projects carry discipline tags (CONCEPT • WEB • DESIGN • 3D).
3. [F] "KEEP SCROLLING TO LEARN MORE / NEXT PAGE". Scroll pushes you to the next page.
4. [K] Showcase, not narrative.
5. [K] Smooth scroll, large type, hover and page transitions.
6. [K] 3D depth with grain and light.
7. [K] Hover reveals and a custom cursor.
8. [F/K] Huge uppercase headlines with small mono metadata.
9. [K] Heavy. It needs a reduced-motion path.
10. [K] WebGL. We borrow the polish (type, cursor, transitions, grain), not the 3D.

### The Deep Sea (Neal Agarwal)
1. [F] Starts at "0 METERS DEEP". The scroll metaphor is obvious in one second.
2. [F] Named zones (Twilight, Midnight, Abyssal, Hadal), each with creatures and facts.
3. [K] Scroll only. A depth readout acts as the orientation device.
4. [F] Descent as structure, ending on a human story (the Trieste dive).
5. [K] Colour darkens with depth. Creatures drift in at their depth.
6. [F] Flat PNG creatures at different sizes imply depth with no 3D.
7. [F] Each creature is a labelled discovery with a fact. Progressive discovery.
8. [F] Small caps labels, plain fact paragraphs.
9. [K] Simple DOM, so reasonably accessible.
10. [F/K] Static PNGs and SVG in the DOM. Cheap and robust.

### The Pudding
1. [F] Index of numbered stories (#229) with a one-line promise each.
2. [F] A flat, dated, searchable archive.
3. [K] Standard scroll with a sticky header.
4. [K] Question, evidence, reveal, implication.
5. [K] Sticky graphic with scroll-triggered "steps".
6. [K] Flat. Depth comes from data.
7. [K] Light: tooltips, "find yourself" inputs.
8. [F/K] Strong editorial hierarchy: kicker, headline, deck.
9. [K] Semantic text-first, so good.
10. [K] SVG and DOM. Cheap.

### Species in Pieces (fetch failed; all [K])
1. Immediate: a polygon animal on a colour field.
2. A set of species, one at a time.
3. Click to switch species, with an exhibit-like layout.
4. One entity, then the next. No arc.
5. Shape morphs between species.
6. A single focal object.
7. "Which one next?"
8. Short text beside the object.
9. Unknown.
10. WebGL. Unverified.

### Google Arts & Culture
1. [F] "What are you looking for?" plus "Click for a surprise".
2. [F] Themed shelves with Stories, Exhibits, Experiments, Places and Artists. Item counts are shown.
3. [F] Search, chips, and "More artworks / Explore".
4. [F] Relation labels such as "By same artist", "Uses same medium", "Created around the same time", "Visually similar".
5. [K] Calm, mostly carousels and zoom.
6. [K] Flat, image-dense.
7. [F] "Click on the dots to zoom into the details" hotspots.
8. [K] Clear editorial hierarchy.
9. [K] Mature accessibility, with real text and alt text.
10. [K] Tiled high-resolution images for zoom.

### Patterns reproducible with 2D illustrations (no 3D)

| Pattern | Source | How we do it | Needs 3D? |
|---|---|---|---|
| Layered scroll panels with timed captions | The Boat | GSAP pinned timelines over image plates | No |
| Depth meter and zone colour shift | Deep Sea | Scroll progress drives a CSS gradient and a "depth of thought" readout | No |
| Creatures drifting at depth | Deep Sea | Character poses and "idea sparks" placed at depths | No |
| Sticky graphic with steps | Pudding | Pinned stage plus step cards | No |
| Relation-labelled links | Google A&C | Labelled edges in the Atlas ("same question") | No |
| Hotspot zoom | Google A&C | Dots on a scene open a detail card (needs higher-resolution art) | No |
| Secrets and collectibles | Bruno | Hidden nodes, discovery counter | No |
| Character-led walk | Nomadic Tribe | "Paper-puppet" walk using the turnaround stills | No |
| Premium polish | Lusion | Type, grain, cursor, SVG masks, page transitions | No |
| Free camera, physics, real walk cycles | Bruno, Nomadic Tribe | Not reproducible. Substitute with click-to-walk and a spring-following puppet | Yes |

---

## 2. Repository and asset findings

**Stack already present:** Next 16, React 19, GSAP and `@gsap/react`, Lenis, Tailwind 4, Radix, three and R3F. **Motion is not installed.** A Lenis provider and a custom cursor already exist.

**Reusable content:**
- `lib/data/thought-graph.ts` (nodes with categories)
- `lib/data/meet-my-brain.ts` (the payment-click questions)
- `lib/data/rabbit-hole.ts`
- `lib/data/case-studies.ts`
- `lib/data/experiences.ts`
- the `/experiments` route

These can become Atlas content, so little new copy is needed.

**Brand tokens:** `app/globals.css` is the source of truth. `docs/design-tokens.md` is stale: it says `#10130f`, `#9995e6` and Good Pro, while the CSS uses `#15100f`, `#e0a8c6` and Space Grotesk.

| Role | Value |
|---|---|
| Background | `#15100f` |
| Aubergine | `#4B1F35` / `#6E2F50` |
| Emerald | `#1C7A52` (UI variant `#3faf82`) |
| Pink accent | `#E0A8C6` / `#E8B6CF` |
| Sand | `#EDE6D7` |
| Lilac | `#E9E1EA` |
| Text on dark | `#F3E7EE` |

**The 28 story assets** (14 MB, `public/image/kagendo_labs_story_images/`):

- **9 scenes:** `the_lab`, `the_vision`, `multidisciplinary_thinking`, `engineering_in_mind`, `architecture`, `decision_making`, `the_process`, `idea_to_impact`, `solving_for_africa`.
- **15 character files:**
  - 4 action poses: `explore`, `study`, `build`, `create_for_africa`
  - 6 expressions: `smile`, `laugh`, `thinking`, `wonder`, `surprise`, `focus`
  - 4 turnarounds: `front`, `side`, `back`, `three_quarter`
  - `portrait`
- **4 originals** at 1536×1024 or 1672×941, including the nine-scene collage.

Constraints from the file metadata:

1. **Scenes are small** (about 500 px wide, apparently crops of the 1536 px collage). Full-bleed at 1440 px would look soft.
2. **Characters are very small.** Poses are about 410–420 px wide, turnarounds about 120–160 px wide by 359 px tall, expressions about 120 px square.
3. **Everything is RGB with no transparency.** Characters cannot be layered over backgrounds until they are cut out.
4. There is no depth layering inside the scenes.

**Asset plan options (decision needed):**

- **A. Frame, don't flood.** Show scenes as framed "exhibit plates" inside a world built from SVG, CSS and Canvas atmosphere. Works at today's resolution.
- **B. Upscale.** Free AI upscaling (for example Real-ESRGAN) at 2×–4× on scenes, with a grain overlay to hide artefacts.
- **C. Regenerate.** Re-render hero scenes at 2560 px in the same style. The only route to true full-bleed and deep zoom.
- **Characters:** background removal (for example `rembg`) for alpha, then a stepped paper-cutout motion style. Keep them at 200 px tall or less, or regenerate at higher resolution.

**Recommendation:** A plus B for everything, and C for 3 hero scenes only.

---

## 3. Creative direction

**Concept:** Winfred's mind is a place. Questions are doors, and every answer opens a better question. The character is the guide in the Thread and the explorer in the Atlas.

**Tagline candidate:** *"Every answer is a door to a better question."*

### Two modes, one world

- **The Thread (guided):** a directed, scroll-driven story in 6 acts. It is the default and the only mode on first visit.
- **The Atlas (explore):** a pannable map of regions with hidden discoveries. It unlocks through a "Step off the path" button at any chapter and opens at the matching region. "Return to the Thread" resumes where the user left off.

### Sitemap

```mermaid
flowchart TD
  T["/mind Threshold: choose mode"] --> S["/mind/thread Guided story"]
  T --> A["/mind/atlas Knowledge universe"]
  S --> S0["0 Threshold: the question"]
  S --> S1["I Explore"]
  S --> S2["II Connect"]
  S --> S3["III Study minds"]
  S --> S4["IV Reason"]
  S --> S5["V Build for Africa"]
  S --> S6["Epilogue: next question"]
  A --> R1["Region: Curiosity"]
  A --> R2["Region: Disciplines"]
  A --> R3["Region: Minds"]
  A --> R4["Region: Engineering"]
  A --> R5["Region: Africa and impact"]
  A --> N["/mind/atlas/[node] Detail (intercepted modal)"]
  S <-. step off / return .-> A
```

### Provisional story map

| Act | Message | Scene(s) | Character |
|---|---|---|---|
| 0 Threshold | The question | portrait, `front` | portrait, wonder |
| I Explore | How I explore knowledge | `the_lab` | `explore` |
| II Connect | Connecting disciplines | `multidisciplinary_thinking` | thinking |
| III Study | Studying creative minds | **gap**, `the_vision` as stand-in | `study` |
| IV Reason | Engineering problems | `engineering_in_mind`, `architecture`, `decision_making`, `the_process` | `focus`, `build` |
| V Build | African products | `idea_to_impact`, `solving_for_africa` | `create_for_africa`, smile/laugh |
| Epilogue | What's next | `back` turnaround walking away | `back` |

**Gap:** no scene is dedicated to "studying creative minds". Either generate a "Studio of Minds" scene or let the Atlas carry that act.

### User journey

```mermaid
flowchart LR
  A[Arrive] --> B[Threshold: ask one question]
  B --> C{Pick mode}
  C -->|Thread| D[Scroll 6 acts]
  C -->|Atlas| E[Wander and discover]
  D -->|Step off the path| E
  E -->|Return to thread| D
  D --> F[Epilogue: next question]
  E --> G[Discovery milestone]
  F --> H[Contact / see projects]
  G --> H
```

### Storyboard (12 beats)

| # | Beat | What the user sees | Interaction | Motion |
|---|---|---|---|---|
| 1 | Threshold | Dark aubergine void, one glowing question, portrait fades in | "Begin the Thread" / "Open the Atlas" | Text types in, portrait scales from 0.96 |
| 2 | Lab arrives | `the_lab` plate slides up, character steps in | Scroll | Plate scrubs in, puppet walks in |
| 3 | Curiosity | Wonder expression, three question chips orbit | Hover chips, then reveal | Orbit on Canvas, chip spring |
| 4 | Doors open | Plate cross-fades to `multidisciplinary_thinking`, threads connect | Scroll steps | Pinned stage, SVG lines draw |
| 5 | Concept web | Existing thought-graph nodes light up in turn | Click a node | Shared-element expand |
| 6 | Minds | Framed "exhibit" cards of creators | Click to open a hotspot card | Card flip, plate pan |
| 7 | The click | "A user clicks Submit Payment" splits into five discipline questions (from `meet-my-brain`) | Step through | Pudding-style steps |
| 8 | Architecture | `architecture` and `decision_making` plates, diagram overlays | Toggle trade-offs | Overlay draws, plate parallax |
| 9 | The process | `the_process` as a horizontal timeline | Drag or scroll | Horizontal scrub |
| 10 | Idea to impact | `idea_to_impact` | Scroll | Counter and spark Canvas |
| 11 | Africa | `solving_for_africa` and `create_for_africa` pose, product cards | Hotspots | Warm emerald and pink shift |
| 12 | Epilogue | Character walks away, the next question appears | CTA: projects, contact, Atlas | Puppet exits, text resolves |

### The Atlas

- **Regions:** the five existing `thought-graph` categories (UI, UX, Product, Frontend Systems, Systems), plus **Minds** and **Africa**.
- **Nodes:** concepts, experiments, case studies and facts. Edges carry Google A&C-style labels such as "same question", "same pattern" and "built on".
- **Progressive discovery:** nodes are dim until the character gets near. A persistent counter ("17 / 42 curiosities") is stored in `localStorage`. Some nodes are hidden and unlock only by a specific interaction (the Bruno "secrets" idea).
- **Movement:** click-to-walk or arrow keys. The puppet changes pose by region. SVG draws edges, DOM draws nodes, Canvas handles ambience only.
- **Deep links:** `/mind/atlas/[node]` opens as an intercepted modal, so every node is shareable.

---

## 4. Component architecture

Follows the repo's atomic convention. New code lives in a feature module so the existing home page is untouched.

```
app/mind/
  layout.tsx                 MindProvider, mode switcher shell
  page.tsx                   Threshold
  thread/page.tsx            Guided story
  atlas/page.tsx             Atlas
  atlas/@modal/(.)[node]/    Intercepted node detail
components/mind/
  atoms/        PuppetSprite, GrainOverlay, DepthMeter, QuestionChip
  molecules/    ScenePlate, ExhibitCard, HotspotDot, ChapterRail, ModeSwitch
  organisms/    ThreadStage, ActSection, AtlasCanvas, AtlasNode, AtlasEdge,
                DiscoveryTracker, AmbientCanvas
  templates/    ThreadTemplate, AtlasTemplate
lib/mind/
  assets.ts       Typed manifest of the 28 images (role, pose, size, alpha)
  chapters.ts     Acts, beats, copy, scene and pose per beat
  atlas-nodes.ts  Nodes and edges, derived from thought-graph, case-studies
  choreography.ts Shared durations, easings and timeline factories
contexts/MindContext.tsx   Mode, current act, discovered ids (reducer + localStorage)
hooks/        useAmbientCanvas, usePuppetWalk, useDiscovery
```

- **State:** context and reducer, matching the repo's existing `contexts/` pattern. No new state library.
- **Dependency to add:** `motion` only.
- **Reused:** `LenisProvider`, `CustomCursor`, `usePrefersReducedMotion`, `lib/gsap/scroll-helpers`.

---

## 5. Animation choreography

**Ownership rule:** GSAP owns scroll-scrubbed and pinned timelines. Motion owns component state (presence, hover, drag, layout and shared-element transitions). They never animate the same property on the same element.

| Token | Value |
|---|---|
| Ease out (settle) | `power3.out` / `cubic-bezier(.22,1,.36,1)` |
| Ease in-out (scene change) | `power2.inOut` |
| Micro duration | 150–250 ms |
| Reveal duration | 600–900 ms |
| Scene change | 1.0–1.4 s |
| Puppet stepping | 8–12 fps, stepped easing |

- **Layers per scene (back to front):** background gradient, plate with about 4–8% parallax, Canvas dust, character, foreground SVG framing, grain. Differing rates fake depth without 3D.
- **Colour and depth:** scroll progress drives a CSS custom property, `--depth`. It shifts from aubergine to deeper ink through the engineering acts, then warms to emerald and pink in Act V.
- **Canvas ambience:** one rAF loop and a single canvas. It pauses when offscreen and caps device pixel ratio at 1.5. Particle count scales with device.
- **Transitions:** acts cross-fade with a clip-path wipe. Atlas nodes open with a shared-element expand.

---

## 6. Responsive, accessibility and performance specification

| | Mobile (<640) | Tablet (640–1024) | Desktop (>1024) |
|---|---|---|---|
| Thread | Primary mode. Plate pinned top 55vh, text cards below | Plate left, text right | Full stage with side rail |
| Atlas | Drag-pan plus a **list view** toggle | Pan, pinch and keyboard | Pan, keyboard, cursor effects |
| Puppet | 120–160 px | 160–200 px | up to 200 px |
| Canvas | Fewer particles | Medium | Full |

- **Accessibility:**
  - All copy is real DOM text. Canvas carries decoration only.
  - The Atlas always has an equivalent outline/list view, and nodes use roving tabindex.
  - Skip link and focus management on panels.
  - Text contrast checked at 4.5:1 (pink on aubergine especially).
  - Audio is off by default and opt-in, with no content only in audio.
- **Reduced motion:** disable Lenis hijacking, replace scrubs with cross-fades, stop particles, hold the puppet static.
- **Performance targets (goals, not measurements):**
  - LCP under 2.5 s on mid-range mobile.
  - First act loads about 200 KB of images or less via `next/image` (AVIF/WebP). Later acts lazy-load.
  - Keep three/R3F out of `/mind` by default.
  - Test on a low-end device before sign-off.

---

## 7. Originality guardrails

We borrow mechanics only: depth meter, step-driven stage, relation labels, hotspots and secrets. We do not borrow assets, names, layouts, palettes or copy. Our identity is the aubergine, emerald and pink palette, Space Grotesk and IBM Plex Mono, and the existing illustrated character.

---

## 8. Decisions needed

1. **Asset path:** A plus B, with C for three hero scenes (recommended), or another mix?
2. **Route:** build under `/mind` and promote to `/` later (recommended), or replace the home page?
3. **Creative minds:** which 5–8 people or works go in Act III and the Minds region? No facts about real people will be invented.
4. **Missing scene:** generate a "Studio of Minds" scene, or let the Atlas carry that act?
5. **Audio:** ambient sound as opt-in, or none?
6. **Nomadic Tribe:** is it the Make Me Pulse project assumed above?
7. **Verification pass:** open the references in the browser to verify motion and performance (including Species in Pieces), and review the images once the viewer works?
