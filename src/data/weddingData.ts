/**
 * ============================================================================
 *  CENTRALIZED WEDDING CONFIGURATION
 * ============================================================================
 *  Confirmed Bride, Groom, both sets of parents, auspicious dates, sacred
 *  Sanatan traditions, and background song configuration.
 */

export interface WeddingEvent {
  id: string;
  name: string;
  sanskritTitle: string;
  date: string;
  shortDate: string;
  significance: string;
  dressCode?: string;
  blessing?: string;
}

export interface SaptapadiVow {
  step: number;
  devanagariStep: string;
  sanskrit: string;
  title: string;
  meaning: string;
}

export interface Mangalashtak {
  shloka: string;
  translation: string;
}

export interface GalleryPhoto {
  src: string;
  alt: string;
  caption?: string;
}

export interface WeddingConfig {
  bride: string;
  brideFullName: string;
  groom: string;
  groomFullName: string;
  coupleInitials: string;
  displayCoupleLine: string;
  brideMother: string;
  brideFather: string;
  groomMother: string;
  groomFather: string;
  dateLabel: string;
  shortDateLabel: string;
  dayOfWeek: string;
  dayNumber: string;
  monthYear: string;
  weddingDateIso: string;
  mantraTop: string;
  blessing: string;
  hosts: string;
  familyName: string;
  groomFamilyName: string;
  invitation: string;
  brideParent: string;
  groomParentPrefix: string;
  groomParent: string;
  coupleQuote: string;
  closingQuote: string;
  brideImage: string;
  groomImage: string;
  musicAsset: string;
  contacts: { label: string; number: string }[];
  whatsappNumber: string;
  mangalashtak: Mangalashtak;
  saptapadiVows: SaptapadiVow[];
  events: WeddingEvent[];
  gallery: GalleryPhoto[];
}

export const weddingData: WeddingConfig = {
  bride: "Shweta",
  brideFullName: "Shweta Tiwari",
  groom: "Raghav",
  groomFullName: "Raghav Mishra",
  coupleInitials: "S & R",
  displayCoupleLine: "Shweta & Raghav",

  brideMother: "Smt. Rekha Kiran Tiwari",
  brideFather: "Shri Yogendra Tiwari",
  groomMother: "Smt. Bimla Mishra",
  groomFather: "Shri Kamla Shankar Mishra",

  dateLabel: "29th January 2027",
  shortDateLabel: "29 January 2027",
  dayOfWeek: "Friday",
  dayNumber: "29",
  monthYear: "January 2027",
  weddingDateIso: "2027-01-29T00:00:00+05:30",

  mantraTop: "॥ श्री गणेशाय नमः ॥",
  blessing:
    "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ, निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥",
  hosts: "Smt. Rekha Kiran Tiwari & Shri Yogendra Tiwari",
  familyName: "Tiwari Family",
  groomFamilyName: "Mishra Family",
  invitation:
    "Cordially invite you to grace the auspicious wedding of their beloved daughter",
  brideParent: "D/o Smt. Rekha Kiran Tiwari & Shri Yogendra Tiwari",
  groomParentPrefix: "Beloved Son of",
  groomParent: "Smt. Bimla Mishra & Shri Kamla Shankar Mishra",

  coupleQuote:
    "“Two hearts, one beautiful journey — tied with a sacred thread and a garland of jasmine.”",
  closingQuote: "“Two souls, one heart, one beautiful journey.”",

  brideImage: "/assets/couple-bride.webp",
  groomImage: "/assets/couple-groom.webp",
  musicAsset: "/assets/wedding-music.mp3",

  contacts: [{ label: "7906449586", number: "+917906449586" }],
  whatsappNumber: "917906449586",

  mangalashtak: {
    shloka:
      "मंगलं भगवान विष्णुः, मंगलं गरुडध्वजः।\nमंगलं पुण्डरीकाक्षः, मंगलाय तनो हरिः॥",
    translation:
      "May Lord Vishnu, Lord Ganesha, and Maa Lakshmi shower eternal auspiciousness, peace, and divine grace upon this sacred union.",
  },

  saptapadiVows: [
    {
      step: 1,
      devanagariStep: "१",
      sanskrit: "प्रथम पद",
      title: "Nourishment & Prosperity",
      meaning:
        "May we walk together in abundance, sharing nourishment and gratitude in every season of life.",
    },
    {
      step: 2,
      devanagariStep: "२",
      sanskrit: "द्वितीय पद",
      title: "Strength & Vitality",
      meaning:
        "May we nurture physical, mental, and spiritual strength to protect and uplift one another.",
    },
    {
      step: 3,
      devanagariStep: "३",
      sanskrit: "तृतीय पद",
      title: "Dharma & Wealth",
      meaning:
        "May we uphold righteous living (Dharma) and prosper with grace, honesty, and devotion.",
    },
    {
      step: 4,
      devanagariStep: "४",
      sanskrit: "चतुर्थ पद",
      title: "Harmony & Family Joy",
      meaning:
        "May our home radiate warmth, mutual respect, and the timeless love of both families.",
    },
    {
      step: 5,
      devanagariStep: "५",
      sanskrit: "पंचम पद",
      title: "Noble Lineage & Sanskar",
      meaning:
        "May we be blessed with noble virtues, compassionate hearts, and enduring Sanatan values.",
    },
    {
      step: 6,
      devanagariStep: "६",
      sanskrit: "षष्ठ पद",
      title: "Health & Companionship",
      meaning:
        "May we cherish every joy and weather every tide hand in hand with peace and longevity.",
    },
    {
      step: 7,
      devanagariStep: "७",
      sanskrit: "सप्तम पद",
      title: "Eternal Friendship",
      meaning:
        "May we remain lifelong companions and soulmates, united in devotion across every birth.",
    },
  ],

  events: [
    {
      id: "matmangra-haldi",
      name: "Matmangra & Haldi",
      sanskritTitle: "मटमंगरा एवं हल्दी",
      date: "27 January 2027",
      shortDate: "27 Jan 2027",
      significance: "Sacred Earth & Auspicious Turmeric Blessings",
      dressCode: "Yellow & Marigold Festive",
    },
    {
      id: "bhatvaan-mehndi",
      name: "Bhatvaan & Mehndi",
      sanskritTitle: "भतवान एवं मेहंदी",
      date: "28 January 2027",
      shortDate: "28 Jan 2027",
      significance: "Devotional Folk Melodies & Sacred Henna",
      dressCode: "Green & Festive Traditional",
    },
    {
      id: "shadi",
      name: "Shadi",
      sanskritTitle: "शुभ पाणिग्रहण एवं विवाह",
      date: "29 January 2027",
      shortDate: "29 Jan 2027",
      significance: "Varmala, Sacred Agni & Saptapadi Vows",
      dressCode: "Royal Traditional / Ethnic Wear",
    },
  ],

  gallery: [
    { src: "/assets/gallery-1.webp", alt: "Varmala garland exchange moment", caption: "Varmala" },
    { src: "/assets/bride.webp", alt: "Illustrated portrait of Shweta Tiwari", caption: "Shweta" },
    { src: "/assets/gallery-2.webp", alt: "Joyful Haldi ceremony illustration", caption: "Haldi Joy" },
    { src: "/assets/gallery-3.webp", alt: "Bride admiring ornate Mehndi illustration", caption: "Mehndi" },
    { src: "/assets/groom.webp", alt: "Illustrated portrait of Raghav Mishra", caption: "Raghav" },
    { src: "/assets/mandap-banner.webp", alt: "Pastel royal floral wedding mandap", caption: "Sacred Mandap" },
  ],
};
