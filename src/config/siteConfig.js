const PHONE_INTL = "8801617225386";
const PHONE_DISPLAY = "01617-225386";

export const siteConfig = {
  // Core Institutional Identity
  academyName: "Ruhans Academy",
  academyNameBn: "রুহানস একাডেমি",
  shortMark: "RA",
  tagline: "IELTS Band 6.5+ & Practical Spoken English",
  taglineBn: "আইইএলটিএস ব্যান্ড ৬.৫+ ও প্র্যাকটিক্যাল স্পোকেন ইংলিশ",
  websiteUrl: "https://ruhansacademy.com",
  logoPath: "/academylogo.jpeg",

  // Physical Address & Location
  address: {
    street: "",
    area: "Habiganj",
    city: "Habiganj",
    district: "Habiganj",
    division: "Sylhet",
    postalCode: "3300",
    country: "Bangladesh",
    display: "Habiganj, Sylhet, Bangladesh · Live Online & Recorded Classes",
    displayBn: "হবিগঞ্জ, সিলেট, বাংলাদেশ · লাইভ অনলাইন ও রেকর্ডেড ক্লাস",
    googleMapsUrl: "",
  },

  // Institutional Contact Details
  contact: {
    phoneDisplay: PHONE_DISPLAY,
    phoneHref: `tel:+${PHONE_INTL}`,
    whatsappDisplay: PHONE_DISPLAY,
    whatsappHref: `https://wa.me/${PHONE_INTL}`,
    email: "",
    hours: "Sat - Thu, 10:00 AM - 10:00 PM (BST)",
    hoursBn: "শনি - বৃহস্পতি, সকাল ১০:০০ - রাত ১০:০০ (বাংলাদেশ সময়)",
  },

  // Official Social Links
  socials: {
    facebook: "https://www.facebook.com/ruhansacademy",
    youtube: "https://www.youtube.com/@ruhansacademy",
  },
};

export default siteConfig;
