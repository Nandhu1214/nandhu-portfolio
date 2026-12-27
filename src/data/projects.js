/**
 * Featured projects.
 * ---------------------------------------------------------------------------
 * HOW TO ADD OR REPLACE A PROJECT
 *  - thumbnail: a cover image in /public/images/projects/. `vertical: true`
 *    shows it as a 9:16 card and player (Shorts); leave it out for 16:10 / 16:9.
 *  - video: `{ youtubeId: "xxxxxxxxxxx" }` plays from YouTube (loads only on
 *    click), OR put files in /public/videos/ and set
 *    `{ src: "/videos/file.mp4", webm: "/videos/file.webm" }` (webm optional).
 *    `hasAudio: true` waits for a click and plays with sound; without it the
 *    film loops silently. `preview: { src, webm }` is the card hover clip.
 *  - share image: /public/og/<slug>.jpg (1200×630).
 *  - duration: shown on the card; keep it in sync with the video.
 *  - views / originalTitle / reel / credits / process / gallery: optional.
 */

/** A vertical 3D "What If?" short from the CURIOFILM YouTube channel. */
const whatIf = ({ youtubeId, uploadDate, ...project }) => ({
  category: "3D What-If",
  discipline: "3D",
  services: ["3d"],
  year: 2026,
  vertical: true,
  thumbnail: `/images/projects/${project.slug}-cover.webp`,
  video: { youtubeId, uploadDate },
  tools: ["3D animation"],
  ...project,
});

const DISCLAIMER = "Fan-made 3D animation for entertainment. Not affiliated with or endorsed by Marvel Studios or Disney.";

/** A narrated 3D film from the CurioBuild 3D Instagram page, hosted with the site. */
const howItWorks = ({ uploadDate, reel, ...project }) => ({
  category: "3D How It Works",
  discipline: "3D",
  services: ["3d"],
  year: 2026,
  vertical: true,
  thumbnail: `/images/projects/${project.slug}-cover.webp`,
  video: {
    src: `/videos/${project.slug}.mp4`,
    hasAudio: true,
    uploadDate,
    preview: { src: `/videos/${project.slug}-preview.mp4`, webm: `/videos/${project.slug}-preview.webm` },
  },
  source: { label: "Watch on Instagram", href: `https://www.instagram.com/reel/${reel}/` },
  tools: ["3D animation", "Malayalam narration", "On-screen labels"],
  gallery: [1, 2, 3, 4].map((n) => `/images/projects/${project.slug}-still-${n}.webp`),
  ...project,
});

/** Every project, in display order (used by /work and project pages): most-watched first. */
export const projects = [
  howItWorks({
    slug: "tapping-coconut-toddy",
    title: "Tapping Coconut Toddy",
    duration: "1:18",
    uploadDate: "2026-12-26",
    views: "2.2M+",
    reel: "DhaMz6shOrs",
    originalTitle: "കള്ള് ചെത്തുമ്പോൾ തെങ്ങിനെ തല്ലുന്നത് എന്തിന്?",
    thumbnailAlt: "A 3D clay pot hanging from a coconut palm, catching sap from the tied flower stalk",
    summary: "Why do toddy tappers beat the coconut palm? A 3D look at how the sap is coaxed out and collected.",
    description: [
      "The film opens up the young flower spathe to show what’s inside, then follows the tapper: working it with a bone, trimming the tip, binding it and waiting for the sap.",
      "Drop by drop the sap runs into a clay pot, where it becomes toddy.",
    ],
  }),
  howItWorks({
    slug: "why-rubber-is-cut-at-a-slant",
    title: "Why Rubber Is Cut at a Slant",
    duration: "1:12",
    uploadDate: "2026-12-25",
    views: "440K+",
    reel: "DhXo2G5uPk3",
    originalTitle: "റബ്ബർ മരം ചരിച്ച് വെട്ടുന്നത് എന്തിന്?",
    thumbnailAlt: "A see-through 3D rubber trunk showing spiralling latex vessels crossed by a slanted cut",
    summary: "Why is a rubber tree tapped with a slanting cut? The angle decides how many latex vessels the blade opens.",
    description: [
      "The bark turns see-through to show latex vessels spiralling up the trunk. A slanted cut crosses them, and the latex runs down the groove, along a small spout and into the cup.",
      "Over the following days the cut moves down the trunk, with tapping done early in the morning.",
    ],
  }),
  whatIf({
    slug: "thors-hammer-on-your-car",
    title: "Thor’s Hammer on Your Car",
    duration: "0:26",
    youtubeId: "tP9Eo4SsX0c",
    uploadDate: "2026-12-18",
    thumbnailAlt: "Cover reading “Not worthy” over a man straining to pull Thor’s hammer off a car roof",
    summary: "What if Thor’s hammer landed on your car? You can’t lift Mjolnir, because you’re not worthy.",
    description: [
      "The tow truck isn’t worthy either. So you cut a hole in the roof, and that’s when it gets expensive.",
    ],
    credits: { note: `${DISCLAIMER} All prices in the film are made up.` },
  }),
  whatIf({
    slug: "doctor-doom-vs-the-hammer",
    title: "Doom vs the Hammer",
    duration: "0:30",
    youtubeId: "rr1bV3qAbT4",
    uploadDate: "2026-12-24",
    thumbnailAlt: "Cover reading “Doom worthy?” over Doctor Doom, Thor’s hammer and arcs of lightning on a city street",
    summary: "Doctor Doom finds Thor’s hammer on your car. Every hero failed to lift it, and Doom says that’s because they weren’t Doom.",
    description: [
      "First he tries science: every thruster in his armor at full power, and your car folds in half.",
      "Then he tries magic and lifts the whole street. Every car, every taxi, everything except the hammer.",
    ],
    tools: ["3D animation", "AI voiceover (ElevenLabs)", "Original music"],
    credits: {
      models: [
        "“Dr Doom V2” by VisiionLovesYou",
        "“Incredible HULK (Textured) (Rigged)” by 3D MODELS",
        "“Mjolnir (Thor’s hammer)” by TheDevilsEye",
        "“Taxi NYC 1980” by zhe_kan",
        "“Brooklyn Street Row Buildings Low Poly” by B0rn2D13",
        "“Business Man - Low Polygon game character” by manoeldarochadeoliveira",
      ],
      note: DISCLAIMER,
    },
  }),
  whatIf({
    slug: "hulks-biggest-jump",
    title: "Hulk’s Biggest Jump",
    duration: "0:27",
    youtubeId: "GWMOQNSl_cI",
    uploadDate: "2026-12-25",
    thumbnailAlt: "Cover reading “Lost in space” over Hulk shouting in front of the Moon",
    summary: "What if Hulk jumped as hard as he could? The street breaks first, and one second later he’s higher than airplanes.",
    description: [
      "Ten seconds in, he’s in space. But he jumped too hard: at 11.2 km per second Earth can’t pull him back (ignoring air resistance).",
      "Two days later he passes the Moon, with nothing left to smash and nothing to push against.",
    ],
    credits: {
      models: [
        "“Incredible HULK (Textured) (Rigged)” by 3D MODELS",
        "“Taxi NYC 1980” by zhe_kan",
        "“Brooklyn Street Row Buildings Low Poly” by B0rn2D13",
        "“Business Man - Low Polygon game character” by manoeldarochadeoliveira",
      ],
      note: DISCLAIMER,
    },
  }),
  whatIf({
    slug: "hulk-punches-thors-hammer",
    title: "Hulk Punches the Hammer",
    duration: "0:31",
    youtubeId: "34D7kEz5vD4",
    uploadDate: "2026-12-22",
    thumbnailAlt: "Cover reading “Hulk punched Thor’s hammer” over Hulk kneeling beside the hammer on a city street",
    summary: "Hulk just punched Thor’s hammer. It didn’t move one inch, so all that force went back into Hulk.",
    description: [
      "Then he got angry. Punch two blew out every window on the street, and punch three threw the cars into the air.",
      "And the hammer still hasn’t moved.",
    ],
    tools: ["3D animation", "AI voiceover (ElevenLabs)", "Original music"],
    credits: { note: `3D models (Hulk, Thor’s hammer, NYC taxi, city street) are used under their authors’ licences. ${DISCLAIMER}` },
  }),
  whatIf({
    slug: "thor-vs-doctor-doom",
    title: "Thor vs Doctor Doom",
    duration: "0:29",
    youtubeId: "_km_V_iFWDY",
    uploadDate: "2026-12-26",
    thumbnailAlt: "Cover reading “No damage?” over Doctor Doom wrapped in lightning on his throne",
    summary: "What if Thor hit Doctor Doom with his full power? Lightning takes the easy way: around the metal suit, never through the man inside.",
    description: [
      "So Thor hits harder. Then he uses the whole sky, and Doom doesn’t even stand up.",
      "But when Thor gets tired, every light in Doom’s castle goes out. Watch the cable.",
    ],
    credits: {
      models: [
        "“Thor (Textured) (No Rig)” by 3D MODELS",
        "“Dr Doom V2” by VisiionLovesYou",
        "“Mjolnir (Thor’s hammer)” by TheDevilsEye",
      ],
      note: DISCLAIMER,
    },
  }),
  howItWorks({
    slug: "latex-to-rubber-sheet",
    title: "Latex to Rubber Sheet",
    duration: "1:24",
    uploadDate: "2026-12-25",
    reel: "DhXpbPYynMd",
    originalTitle: "റബ്ബർ പാൽ ഷീറ്റാകുന്നത് ഇങ്ങനെ",
    thumbnailAlt: "A 3D hand-cranked roller pressing white rubber into a sheet in a plantation",
    summary: "How white latex turns into a rubber sheet: set with acid, rolled flat, then dried and smoked.",
    description: [
      "A splash of acid sets the latex into a soft slab in a shallow tray. Hand-cranked rollers then squeeze it into a thin sheet.",
      "The sheets hang up to dry before curing in a smoke house over a fire.",
    ],
  }),
  whatIf({
    slug: "hulk-in-your-taxi",
    title: "Hulk in Your Taxi",
    duration: "0:23",
    youtubeId: "wmKUjyykLq0",
    uploadDate: "2026-12-20",
    thumbnailAlt: "Cover reading “Hulk stopped my taxi” over Hulk beside a yellow taxi flying off the road",
    summary: "Hulk weighs as much as eight people, and he just got in your taxi.",
    description: [
      "The car hits the road and won’t move, so you ask him to push. He pushes too hard.",
      "Now you’re doing 200 mph with your brakes on fire, and the only thing that can stop you is Hulk, with one hand.",
    ],
    credits: { note: DISCLAIMER },
  }),
  howItWorks({
    slug: "pressing-coconut-oil",
    title: "Pressing Coconut Oil",
    duration: "1:20",
    uploadDate: "2026-12-27",
    reel: "DhdAKpFisoe",
    originalTitle: "ചക്കിൽ വെളിച്ചെണ്ണ ആട്ടുന്നത് ഇങ്ങനെ",
    thumbnailAlt: "A 3D ox turning a traditional wooden oil mill beside coconut palms",
    summary: "Coconut oil made the old way, in a wooden mill turned by an ox.",
    description: [
      "Coconuts are halved and dried, and the dried kernel goes into a wooden chekku, where a heavy pestle pulled round by an ox crushes it.",
      "The oil drains into a brass pot and then settles clear.",
    ],
  }),
];

/** The films shown on the homepage. Edit to change the selection. */
export const FEATURED = [
  "tapping-coconut-toddy",
  "why-rubber-is-cut-at-a-slant",
  "thors-hammer-on-your-car",
  "doctor-doom-vs-the-hammer",
];
export const featuredProjects = FEATURED.map((slug) => projects.find((p) => p.slug === slug)).filter(Boolean);

export function getProject(slug) {
  return projects.find((p) => p.slug === slug) || null;
}

export function getAdjacentProject(slug) {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
}
