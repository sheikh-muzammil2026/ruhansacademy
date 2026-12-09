const WHATSAPP_NUMBER_INTL = "8801617225386";
const WHATSAPP_DISPLAY = "01617-225386";
const WHATSAPP_PREFILL = encodeURIComponent(
  "Assalamu Alaikum, I would like to know more about IELTS / Spoken English batches at Ruhans Academy."
);

export const siteConfig = {
  // Institution Identity
  academyName: "Ruhans Academy",
  shortMark: "RA",
  tagline: "IELTS Band 6.5+ & Practical Spoken English",
  websiteUrl: "https://ruhansacademy.com",
  logoPath: "/academylogo.jpeg",
  copyrightYear: 2026,

  // Address & Location Data
  address: {
    street: "",
    area: "Habiganj",
    city: "Habiganj",
    district: "Habiganj",
    division: "Sylhet",
    postalCode: "3300",
    country: "Bangladesh",
    display: "Habiganj, Sylhet, Bangladesh · Live Online & Recorded Classes",
    googleMapsUrl: "",
    googleMapsEmbedUrl: "",
    coordinates: {
      lat: null,
      lng: null,
    },
  },

  // Contact Information
  contact: {
    phoneDisplay: WHATSAPP_DISPLAY,
    phoneHref: `tel:+${WHATSAPP_NUMBER_INTL}`,
    whatsappDisplay: WHATSAPP_DISPLAY,
    whatsappHref: `https://wa.me/${WHATSAPP_NUMBER_INTL}?text=${WHATSAPP_PREFILL}`,
    email: "",
    hours: "Sat - Thu, 10:00 AM - 10:00 PM (BST)",
  },

  // Official Social Profiles
  socials: {
    facebook: "https://www.facebook.com/ruhansacademy",
    youtube: "https://www.youtube.com/@ruhansacademy",
  },
};

export default siteConfig;
