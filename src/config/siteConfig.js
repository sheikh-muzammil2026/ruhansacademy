const WHATSAPP_NUMBER_INTL = "8801617225386";
const WHATSAPP_DISPLAY = "01617-225386";
const WHATSAPP_PREFILL = encodeURIComponent(
  "Assalamu Alaikum, I would like to know more about IELTS / Spoken English batches at Ruhans Academy."
);

export const siteConfig = {
  academyName: "Ruhans Academy",
  shortMark: "RA",
  copyrightYear: 2026,
  tagline: "IELTS Band 6.5+ & Practical Spoken English",
  description:
    "Step-by-step IELTS and Spoken English coaching led by Mehedi Alam Ruhan, explained clearly in Bengali for students across Bangladesh.",
  logoPath: "/academylogo.jpeg",

  instructor: {
    name: "Mehedi Alam Ruhan",
    role: "Founder & Lead IELTS Instructor",
    bio: "Helping Bangladeshi students move steadily from Band 4.5-5.0 foundations to Band 6.5+ and fluent spoken confidence through clear Bengali instruction.",
  },

  contact: {
    phoneDisplay: WHATSAPP_DISPLAY,
    phoneHref: `tel:+${WHATSAPP_NUMBER_INTL}`,
    whatsappDisplay: WHATSAPP_DISPLAY,
    whatsappHref: `https://wa.me/${WHATSAPP_NUMBER_INTL}?text=${WHATSAPP_PREFILL}`,
    location: "Dhaka, Bangladesh · Live Online & Recorded Classes",
    hours: "Sat - Thu, 10:00 AM - 10:00 PM (BST)",
  },

  socials: {
    facebook: "https://www.facebook.com/ruhansacademy",
    youtube: "https://www.youtube.com/@ruhansacademy",
  },

  navigation: [
    { label: "Home", href: "#home" },
    { label: "Courses", href: "#courses" },
    { label: "Results", href: "#results" },
    { label: "Gallery", href: "#gallery" },
  ],

  authRoutes: {
    login: "/login",
    register: "/register",
    dashboard: "/admin",
  },

  authLabels: {
    login: "Login",
    register: "Register",
    dashboard: "Dashboard",
    logout: "Logout",
  },

  authCookieName: "ra_auth_token",
  legacyAuthCookieName: "ra_admin_token",

  layout: {
    container: "max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8",
    sectionPadding: "py-14 sm:py-16 lg:py-20",
    cardRadius: "rounded-xl",
  },

  defaults: {
    hero: {
      badgeText: "IELTS & Spoken English · Taught in Clear Bengali",
      heading:
        "Structured IELTS Band 6.5+ & Spoken English With Mehedi Alam Ruhan",
      subheading:
        "Learn IELTS Writing, Speaking, Reading, Listening, and everyday Spoken English step by step in clear Bengali—built specifically for Bangladeshi students.",
      instructorName: "Mehedi Alam Ruhan",
      instructorRole: "Founder & Lead IELTS Instructor",
      primaryCtaLabel: "Watch Free Classes",
      primaryCtaHref: "#courses",
      secondaryCtaLabel: "Enroll via WhatsApp",
      secondaryCtaHref: `https://wa.me/${WHATSAPP_NUMBER_INTL}?text=${WHATSAPP_PREFILL}`,
      trustHighlights: [
        "Clear Bengali-to-English explanations for every rule",
        "Practical IELTS Writing Task 1 & 2 structures",
        "Direct speaking practice & feedback with Ruhan",
      ],
      introVideoUrl: "",
      introVideoId: "",
      introVideoEmbedUrl: "",
      introVideoThumbnail: "",
    },

    stats: [
      {
        label: "Band 6.5+ Achievers",
        value: "450+",
        sublabel: "Verified IELTS scores",
        order: 1,
      },
      {
        label: "Active Students",
        value: "2,800+",
        sublabel: "Bangladesh & overseas",
        order: 2,
      },
      {
        label: "Video Lessons",
        value: "180+",
        sublabel: "IELTS & Spoken modules",
        order: 3,
      },
      {
        label: "Batches Completed",
        value: "45+",
        sublabel: "Small-group coaching",
        order: 4,
      },
    ],

    categories: [
      { _id: "default-writing", name: "IELTS Writing", slug: "ielts-writing" },
      { _id: "default-speaking", name: "IELTS Speaking", slug: "ielts-speaking" },
      { _id: "default-spoken", name: "Spoken English", slug: "spoken-english" },
      { _id: "default-grammar", name: "Academic Grammar", slug: "academic-grammar" },
    ],

    videos: [],

    testimonials: [
      {
        _id: "sample-1",
        studentName: "Tanvir Ahmed",
        courseOrScoreTag: "IELTS Academic · Band 4.5 to 6.5",
        comment:
          "Before joining Ruhan bhai's batch, Writing Task 2 felt impossible. Breaking down body paragraphs in clear Bengali helped me jump from 4.5 to 6.5 in two months.",
      },
      {
        _id: "sample-2",
        studentName: "Nusrat Jahan Mim",
        courseOrScoreTag: "IELTS General · Overall Band 7.0",
        comment:
          "The mock speaking drills removed my hesitation completely. Every correction was direct, practical, and easy to apply on exam day.",
      },
      {
        _id: "sample-3",
        studentName: "Rakibul Hasan",
        courseOrScoreTag: "Spoken English Batch",
        comment:
          "I understood English before but froze whenever I had to speak. Practicing sentence patterns daily in class gave me real confidence for job interviews.",
      },
      {
        _id: "sample-4",
        studentName: "Farhana Islam",
        courseOrScoreTag: "IELTS Writing & Speaking · Band 6.5",
        comment:
          "No unnecessary jargon or memorized essays. Ruhan sir teaches how examiners actually grade coherence, grammar accuracy, and pronunciation.",
      },
    ],

    gallery: [],
  },
};

export default siteConfig;
