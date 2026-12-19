/**
 * ============================================================================
 *  CENTRALIZED WEDDING CONFIGURATION
 * ============================================================================
 *  TO PERSONALIZE THE MISSING NAMES:
 *  Update `bride`, `groom`, `coupleInitials`, `brideParent`, and `groomParent`
 *  below once confirmed. All confirmed dates, timings, venues, notes, and
 *  contact numbers are taken directly from the handwritten wedding itinerary.
 */

export interface WeddingVenue {
  id: "home" | "shadi";
  label: string;
  shortTitle: string;
  address: string;
  landmark?: string;
  lat: number;
  lng: number;
  googleMapsUrl: string;
}

export interface WeddingEvent {
  id: string;
  name: string;
  date: string;
  shortDate: string;
  time: string;
  venueId: "home" | "shadi";
  venue: string;
  dressCode: string;
  note?: string;
  googleMapsUrl: string;
}

export interface GalleryPhoto {
  src: string;
  alt: string;
  caption?: string;
}

export interface WeddingConfig {
  bride: string;
  groom: string;
  coupleInitials: string;
  displayCoupleLine: string;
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
  venues: Record<"home" | "shadi", WeddingVenue>;
  primaryVenueSummary: string;
  events: WeddingEvent[];
  gallery: GalleryPhoto[];
}

const homeVenue: WeddingVenue = {
  id: "home",
  label: "Home Ceremonies",
  shortTitle: "Seur Tiwaran, Seur",
  address: "Seur Tiwaran, Seur Post Office (Yogendra Tiwari)",
  landmark: "Mariahu, Jaunpur, Uttar Pradesh",
  lat: 25.5585,
  lng: 82.589,
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Seur+Post+Office+Mariahu+Jaunpur+Uttar+Pradesh",
};

const shadiVenue: WeddingVenue = {
  id: "shadi",
  label: "Shadi Venue",
  shortTitle: "Hotel Haripal Palace",
  address:
    "Katghar, Near Navodaya Vidyalaya, Mariahu · Hotel Haripal Palace, Near Baba Dhaba, Hanumant Nagar",
  landmark: "Mariahu, Jaunpur, Uttar Pradesh",
  lat: 25.5667,
  lng: 82.6,
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Hotel+Haripal+Palace+Katghar+Navodaya+Vidyalaya+Mariahu+Jaunpur",
};

export const weddingData: WeddingConfig = {
  // Update these placeholder labels once exact Bride, Groom & Parents names are confirmed
  bride: "Bride",
  groom: "Groom",
  coupleInitials: "B & G",
  displayCoupleLine: "Bride & Groom",

  dateLabel: "29th January 2027",
  shortDateLabel: "29 January 2027",
  dayOfWeek: "Friday",
  dayNumber: "29",
  monthYear: "January 2027",
  weddingDateIso: "2027-01-29T15:00:00+05:30",

  mantraTop: "॥ श्री गणेशाय नमः ॥",
  blessing:
    "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ, निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥",
  hosts: "Yogendra Tiwari",
  familyName: "Tiwari Family",
  invitation:
    "Cordially request the honour of your gracious presence and blessings at the auspicious wedding celebrations",
  brideParent: "With the blessings of Yogendra Tiwari & Family",
  groomParentPrefix: "Hosted with love by",
  groomParent: "Tiwari Family · Seur Tiwaran, Mariahu",

  coupleQuote:
    "“Two hearts, one beautiful journey — tied with a sacred thread and a garland of jasmine.”",
  closingQuote: "“Two souls, one heart, one beautiful journey.”",

  brideImage: "/assets/bride.jpg",
  groomImage: "/assets/groom.jpg",
  musicAsset: "/assets/wedding-music.m4a",

  contacts: [
    { label: "7906449586", number: "+917906449586" },
    { label: "8279579175", number: "+918279579175" },
  ],
  whatsappNumber: "917906449586",

  venues: {
    home: homeVenue,
    shadi: shadiVenue,
  },
  primaryVenueSummary:
    "Seur Tiwaran, Seur Post Office (Yogendra Tiwari) · Hotel Haripal Palace, Katghar, Mariahu",

  events: [
    {
      id: "matmangra-haldi",
      name: "Matmangra & Haldi",
      date: "27 January 2027",
      shortDate: "27 Jan 2027",
      time: "3:00 PM – 9:00 PM",
      venueId: "home",
      venue: homeVenue.address,
      dressCode: "Yellow & Marigold Festive",
      googleMapsUrl: homeVenue.googleMapsUrl,
    },
    {
      id: "bhatvaan-mehndi",
      name: "Bhatvaan & Mehndi",
      date: "28 January 2027",
      shortDate: "28 Jan 2027",
      time: "5:00 PM – 8:00 PM",
      venueId: "home",
      venue: homeVenue.address,
      dressCode: "Green & Festive Traditional",
      googleMapsUrl: homeVenue.googleMapsUrl,
    },
    {
      id: "shadi",
      name: "Shadi",
      date: "29 January 2027",
      shortDate: "29 Jan 2027",
      time: "3:00 PM",
      venueId: "shadi",
      venue: shadiVenue.address,
      dressCode: "Royal Traditional / Ethnic Wear",
      googleMapsUrl: shadiVenue.googleMapsUrl,
    },
    {
      id: "vidai",
      name: "Vidai",
      date: "3 February 2027",
      shortDate: "3 Feb 2027",
      time: "11:00 AM – 1:00 PM",
      venueId: "home",
      venue: homeVenue.address,
      dressCode: "Traditional / Ethnic Wear",
      note: "Vidai ka Muhurat sirf 1 bje tak hai",
      googleMapsUrl: homeVenue.googleMapsUrl,
    },
  ],

  gallery: [
    { src: "/assets/gallery-1.jpg", alt: "Varmala garland exchange moment", caption: "Varmala" },
    { src: "/assets/bride.jpg", alt: "Illustrated portrait of the Bride", caption: "The Bride" },
    { src: "/assets/gallery-2.jpg", alt: "Joyful Haldi ceremony illustration", caption: "Haldi Joy" },
    { src: "/assets/gallery-3.jpg", alt: "Bride admiring ornate Mehndi illustration", caption: "Mehndi" },
    { src: "/assets/groom.jpg", alt: "Illustrated portrait of the Groom", caption: "The Groom" },
    { src: "/assets/mandap-banner.jpg", alt: "Pastel royal floral wedding mandap", caption: "Sacred Mandap" },
  ],
};
