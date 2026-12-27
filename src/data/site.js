/**
 * Central site configuration.
 * ---------------------------------------------------------------------------
 * Every piece of personal / contact information lives here.
 * Values marked `placeholder: true` are NOT real yet — replace them with your
 * actual details before publishing, then flip `placeholder` to false.
 */

export const site = {
  name: "Nandhu",
  // <title> and social-card title for the homepage
  title: "Nandhu | 3D Animation, 2D Motion Graphics & AI Video Creator",
  role: "Independent Visual Creator & Motion Designer",
  tagline: "Cinematic visuals. Powerful stories.",
  description:
    "Explore Nandhu's creative portfolio featuring cinematic 3D animation, 2D motion graphics, AI-assisted video production and visual storytelling.",
  // Public origin comes from src/lib/site-url.js (NEXT_PUBLIC_SITE_URL → Vercel production URL).
  locale: "en_US",
  ogImage: "/og-image.jpg",
};

export const navigation = [
  { label: "Work", href: "/#work" },
  { label: "Services", href: "/#services" },
  { label: "Process", href: "/#process" },
  { label: "About", href: "/#about" },
];

export const hireCta = { label: "Hire me", href: "/#contact" };

export const specializations = [
  { label: "3D Animation", icon: "box" },
  { label: "2D Motion Graphics", icon: "layers" },
  { label: "AI Video Production", icon: "sparkles" },
  { label: "Visual Storytelling", icon: "play" },
];

/**
 * Contact channels. `display` is what visitors see, `href` is where the link goes.
 * Entries with `placeholder: true` are hidden on the site until filled in.
 */
export const contact = {
  email: {
    label: "Email",
    display: "nandhu799470@gmail.com",
    href: "mailto:nandhu799470@gmail.com",
    placeholder: false,
  },
  instagram: {
    label: "Instagram",
    display: "@nandhu__14_",
    href: "https://instagram.com/nandhu__14_",
    placeholder: false,
  },
  youtube: {
    label: "YouTube",
    display: "@curiofilm3d",
    href: "https://youtube.com/@curiofilm3d",
    placeholder: false,
  },
  whatsapp: {
    label: "WhatsApp",
    display: "",
    // Add your number as https://wa.me/<countrycode><number>, e.g. https://wa.me/919876543210
    href: "",
    placeholder: true,
  },
};

/** The Instagram page the how-it-works films come from. */
export const curioBuild = { label: "CurioBuild 3D", href: "https://www.instagram.com/curiobuild.3d/" };

/** The YouTube channel the "What If?" shorts come from. */
export const filmChannel = { label: "CURIOFILM", href: contact.youtube.href };

/**
 * Public, view-only Google Drive folder, sorted by category. Hidden until it
 * holds the films shown on the site; set `hidden: false` to link it again.
 */
export const driveArchive = {
  hidden: true,
  label: "Full archive on Google Drive",
  href: "https://drive.google.com/drive/folders/1WOlzhtVJTszIZ8UuU4H0E295sd8M9KyB",
};

export const projectCta = {
  label: "Start a project",
  href: `${contact.email.href}?subject=${encodeURIComponent("New project enquiry")}`,
};
