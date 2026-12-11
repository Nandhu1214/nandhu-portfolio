/**
 * Featured projects.
 * ---------------------------------------------------------------------------
 * HOW TO REPLACE ASSETS
 *  - thumbnail: drop a 16:10 (or 16:9) render into /public/images/projects/
 *    and update the path. Current files are temporary crops from the design
 *    reference, cleaned up for layout — replace with original renders.
 *  - video: put an .mp4 (H.264) / .webm in /public/videos/ and set
 *    `video: { src: "/videos/file.mp4", webm: "/videos/file.webm" }` (webm optional), OR set
 *    `video: { youtubeId: "xxxxxxxxxxx" }` to embed from YouTube.
 *    While `video` is null the project page shows a clear "video coming soon"
 *    state instead of a fake player.
 *  - duration: shown on the card only when set; keep it in sync with the video.
 *  - The current films are short motion pieces rendered in code (Three.js /
 *    Canvas) for this site. Swap in your own full-length edits when ready.
 *  - description / process copy is draft wording describing the subject of
 *    each film. Edit it to reflect how you actually produced the piece.
 */

const baseProjects = [
  {
    slug: "smartphone-internal-design",
    title: "Smartphone Internal Design",
    category: "3D Product Visualization",
    discipline: "3D",
    services: ["3d"],
    duration: "0:10",
    year: null,
    thumbnail: "/images/projects/smartphone-internal-design-cover.webp",
    thumbnailAlt:
      "Exploded 3D render of a smartphone showing its internal layers and components",
    video: { src: "/videos/smartphone-internal-design.mp4", webm: "/videos/smartphone-internal-design.webm" },
    summary:
      "An exploded-view 3D film that takes a smartphone apart layer by layer to reveal the engineering hidden inside.",
    description: [
      "This piece treats a familiar object as a piece of precision engineering. Each component separates from the chassis in a choreographed sequence, so the viewer can follow how the display, logic board, battery and camera module stack together.",
      "Lighting stays low-key and directional to keep the focus on materials — brushed metal, glass and circuitry — while warm accent light guides the eye through each reveal.",
    ],
    process: [
      { title: "Research", text: "Studying device teardowns to understand the real order and placement of components." },
      { title: "Modelling", text: "Building simplified but believable component models ready for animation." },
      { title: "Choreography", text: "Timing the exploded-view separation so every layer reads clearly." },
      { title: "Look & Delivery", text: "Lighting, rendering and compositing for a premium product-film finish." },
    ],
    tools: ["3D modelling", "Animation", "Lighting", "Compositing"],
    gallery: ["/images/projects/smartphone-internal-design-still-2.webp", "/images/projects/smartphone-internal-design-still-3.webp"],
  },
  {
    slug: "driving-a-50-ton-steel-pile",
    title: "Driving a 50 Ton Steel Pile",
    category: "Technical Explainer (3D)",
    discipline: "3D",
    services: ["3d"],
    duration: "0:11",
    year: null,
    thumbnail: "/images/projects/driving-a-50-ton-steel-pile-cover.webp",
    thumbnailAlt: "Cutaway 3D diorama of a piling rig driving a steel pile through soil layers",
    video: { src: "/videos/driving-a-50-ton-steel-pile.mp4", webm: "/videos/driving-a-50-ton-steel-pile.webm" },
    summary:
      "A technical 3D explainer showing how heavy piling rigs drive massive steel piles deep into the ground.",
    description: [
      "Construction processes are hard to see — most of the action happens underground. This explainer uses 3D to make the invisible visible: the rig, the hammer cycle and the pile's path through soil layers.",
      "Camera moves are kept deliberate and engineering-minded, switching between wide context shots and cutaway views that explain the forces at work.",
    ],
    process: [
      { title: "Research", text: "Breaking down the piling sequence into clear, explainable steps." },
      { title: "Storyboard", text: "Planning wide, close-up and cutaway shots for each stage." },
      { title: "3D Production", text: "Modelling the rig and environment, animating the drive cycle." },
      { title: "Edit & Sound", text: "Pacing, sound design and on-screen labels for clarity." },
    ],
    tools: ["3D animation", "Technical visualization", "Sound design"],
    gallery: ["/images/projects/driving-a-50-ton-steel-pile-still-2.webp", "/images/projects/driving-a-50-ton-steel-pile-still-3.webp"],
  },
  {
    slug: "how-black-holes-work",
    title: "How Black Holes Work",
    category: "Science Storytelling (3D + AI)",
    discipline: "3D + AI",
    services: ["3d", "ai"],
    duration: "0:12",
    year: null,
    thumbnail: "/images/projects/how-black-holes-work-cover.webp",
    thumbnailAlt: "Glowing orange accretion disk of a black hole beside a blue planet horizon",
    video: { src: "/videos/how-black-holes-work.mp4", webm: "/videos/how-black-holes-work.webm" },
    summary:
      "A science story that blends 3D and AI-assisted visuals to explain one of the universe's most extreme objects.",
    description: [
      "Black holes are a perfect subject for cinematic storytelling: impossible to photograph directly, but full of drama. This film combines 3D scenes with AI-assisted imagery to visualize accretion disks, event horizons and gravitational lensing.",
      "The narrative moves from the familiar — a planet's horizon — to the unknown, building wonder while keeping the science approachable.",
    ],
    process: [
      { title: "Concept", text: "Choosing the key ideas a general audience needs to understand." },
      { title: "Script", text: "Writing a narrative arc that moves from familiar to cosmic." },
      { title: "3D + AI Visuals", text: "Combining 3D scenes with AI-assisted concept imagery." },
      { title: "Finishing", text: "Compositing, colour, music and sound for a cinematic finish." },
    ],
    tools: ["3D", "AI-assisted visuals", "Compositing", "Scriptwriting"],
    gallery: ["/images/projects/how-black-holes-work-still-2.webp", "/images/projects/how-black-holes-work-still-3.webp"],
  },
  {
    slug: "how-a-power-grid-works",
    title: "How a Power Grid Works",
    category: "2D Motion Explainer",
    discipline: "2D",
    services: ["2d"],
    duration: "0:12",
    year: null,
    thumbnail: "/images/projects/how-a-power-grid-works-cover.webp",
    thumbnailAlt:
      "Flat illustration of wind turbines, pylons and homes with energy flowing along the power lines",
    video: { src: "/videos/how-a-power-grid-works.mp4", webm: "/videos/how-a-power-grid-works.webm" },
    summary:
      "A motion-graphics explainer following electricity from generation to the plug in your wall.",
    description: [
      "The power grid is a system everyone relies on but few can picture. This explainer follows energy from wind turbines and power stations through substations and transmission lines to homes.",
      "A clean isometric style and colour-coded energy flows keep complex infrastructure easy to follow.",
    ],
    process: [
      { title: "Research", text: "Mapping the grid into a simple, accurate journey." },
      { title: "Style Frames", text: "Defining an isometric look and a clear colour language." },
      { title: "Animation", text: "Animating energy flows, transitions and infographics." },
      { title: "Delivery", text: "Voice, sound design and export for each platform." },
    ],
    tools: ["2D motion graphics", "Infographics", "Illustration"],
    gallery: ["/images/projects/how-a-power-grid-works-still-2.webp", "/images/projects/how-a-power-grid-works-still-3.webp"],
  },
];

// Pieces made with Claude in code (Three.js / Canvas), with voiceover and music
// generated in ElevenLabs. Brands in the promo and logo pack are fictional.
const studioPieces = [
  {
    slug: "showreel-2026",
    title: "Showreel 2026",
    category: "Reel · 3D / 2D / AI",
    discipline: "3D · 2D · AI",
    services: ["3d", "2d", "ai"],
    duration: "0:32",
    year: 2026,
    thumbnail: "/images/projects/showreel-2026-title.webp",
    thumbnailAlt: "Showreel title card with the Nandhu wordmark",
    video: { src: "/videos/showreel-2026.mp4", webm: "/videos/showreel-2026.webm", hasAudio: true },
    summary: "Thirty-two seconds of 3D, 2D motion and data storytelling, cut on the beat.",
    description: [
      "A fast tour through the portfolio: product visualization, technical explainers, science storytelling, kinetic typography, logo animation and data-driven infographics.",
      "Every cut lands on the beat of the score, moving from cinematic 3D to flat 2D design and back.",
    ],
    process: [
      { title: "Selection", text: "Picking the strongest two seconds from each film." },
      { title: "Beat map", text: "Mapping the music's tempo so every cut lands on a beat." },
      { title: "Edit", text: "Ordering shots for contrast: 3D, 2D, light, dark." },
      { title: "Finish", text: "Title, end card and a clean audio fade." },
    ],
    tools: ["Editing", "Music sync", "Motion design"],
    gallery: ["/images/projects/showreel-2026-still-2.webp", "/images/projects/showreel-2026-still-3.webp"],
  },
  {
    slug: "ember-and-oak-promo",
    title: "Ember & Oak — Brand Promo",
    category: "Kinetic Typography (2D)",
    discipline: "2D",
    services: ["2d", "ai"],
    duration: "0:15",
    year: 2026,
    thumbnail: "/images/projects/ember-and-oak-promo-cover.webp",
    thumbnailAlt: "Ember & Oak coffee roasters logo lockup with a flame badge",
    video: { src: "/videos/ember-and-oak-promo.mp4", webm: "/videos/ember-and-oak-promo.webm", hasAudio: true, captions: "/captions/ember-and-oak-promo.vtt" },
    summary: "A punchy kinetic-typography spot for a fictional coffee roaster, synced word-for-word to the voiceover.",
    description: [
      "A self-initiated concept spot for an imaginary brand. Every word animates exactly when it is spoken, and each scene shifts the visual language: drawn hills, stretching type, a hard flip to cream for “BOLD.”",
      "It ends on a full logo lockup with a flame badge and floating embers. The whole spot runs fifteen seconds, the length of a social ad.",
    ],
    process: [
      { title: "Script", text: "Writing a five-line script built for rhythm." },
      { title: "Voice & music", text: "Recording an AI voiceover and an upbeat score." },
      { title: "Word sync", text: "Timing every word's entrance to the voiceover." },
      { title: "Brand lockup", text: "Designing the badge, wordmark and tagline reveal." },
    ],
    tools: ["Kinetic typography", "2D motion", "AI voiceover", "Brand design"],
    gallery: ["/images/projects/ember-and-oak-promo-still-2.webp", "/images/projects/ember-and-oak-promo-still-3.webp"],
  },
  {
    slug: "solar-system-in-numbers",
    title: "The Solar System in Numbers",
    category: "Data Infographic (2D)",
    discipline: "2D",
    services: ["2d", "ai"],
    duration: "0:31",
    year: 2026,
    thumbnail: "/images/projects/solar-system-in-numbers-earths.webp",
    thumbnailAlt: "Eleven blue Earths lined up across the width of Jupiter",
    video: { src: "/videos/solar-system-in-numbers.mp4", webm: "/videos/solar-system-in-numbers.webm", hasAudio: true, captions: "/captions/solar-system-in-numbers.vtt" },
    summary: "A narrated infographic that turns three space facts into visuals you can feel.",
    description: [
      "Light takes 8 minutes 20 seconds to reach Earth and over four hours to reach Neptune. Eleven Earths fit across Jupiter. A day on Venus lasts 243 Earth days. Each fact gets its own animated chart: travel-time counters, a scale line, size comparison and day-length bars.",
      "All figures come from NASA's planetary fact sheets, and every visual is timed to the documentary-style narration.",
    ],
    process: [
      { title: "Research", text: "Choosing three facts and checking each one against NASA data." },
      { title: "Narration", text: "Writing and voicing a 27-second documentary script." },
      { title: "Chart design", text: "One visual idea per fact: counter, scale, size, bars." },
      { title: "Sync & score", text: "Timing every animation to the narration over an ambient score." },
    ],
    tools: ["Data visualization", "2D motion", "AI narration", "Research"],
    gallery: ["/images/projects/solar-system-in-numbers-still-2.webp", "/images/projects/solar-system-in-numbers-still-3.webp"],
  },
  {
    slug: "logo-animation-pack",
    title: "Logo Animation Pack",
    category: "Logo Reveals (2D + 3D)",
    discipline: "2D + 3D",
    services: ["2d", "3d"],
    duration: "0:21",
    year: 2026,
    thumbnail: "/images/projects/logo-animation-pack-cover.webp",
    thumbnailAlt: "Brushed copper 3D version of the Nandhu N monogram",
    video: { src: "/videos/logo-animation-pack.mp4", webm: "/videos/logo-animation-pack.webm", hasAudio: true },
    summary: "Three logo reveals in three styles: clean minimal, 3D metallic and glitch.",
    description: [
      "A clean orbit reveal for a fictional data company, a brushed-copper 3D version of the Nandhu monogram, and a high-energy glitch reveal for a fictional energy drink.",
      "Each one lasts seven seconds and every hit lands on the beat, so the reveals are ready to use as intros or outros.",
    ],
    process: [
      { title: "Concepts", text: "One personality per logo: calm, premium, loud." },
      { title: "Build", text: "2D vector animation and an extruded 3D monogram." },
      { title: "Light & texture", text: "Light sweeps, RGB splits and scanlines." },
      { title: "Beat sync", text: "Locking every reveal to the music." },
    ],
    tools: ["Logo animation", "3D", "2D motion", "Glitch FX"],
    gallery: ["/images/projects/logo-animation-pack-still-2.webp", "/images/projects/logo-animation-pack-still-3.webp"],
  },
];

const ORDER = [
  "showreel-2026",
  "smartphone-internal-design",
  "ember-and-oak-promo",
  "how-black-holes-work",
  "solar-system-in-numbers",
  "logo-animation-pack",
  "driving-a-50-ton-steel-pile",
  "how-a-power-grid-works",
];

const all = [...baseProjects, ...studioPieces];

/** Every project, in display order (used by /work and project pages). */
export const projects = ORDER.map((slug) => all.find((p) => p.slug === slug)).filter(Boolean);

/** The four films shown on the homepage, as in the design reference. Edit to change the selection. */
export const FEATURED = [
  "smartphone-internal-design",
  "driving-a-50-ton-steel-pile",
  "how-black-holes-work",
  "how-a-power-grid-works",
];
export const featuredProjects = FEATURED.map((slug) => projects.find((p) => p.slug === slug)).filter(Boolean);


export function getProject(slug) {
  return projects.find((p) => p.slug === slug) || null;
}

export function getAdjacentProject(slug) {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
}
