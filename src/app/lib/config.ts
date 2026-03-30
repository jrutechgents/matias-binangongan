// ========================================
// SITE CONFIGURATION TYPES
// ========================================

export interface HeroConfig {
  title: string;
  subtitle: string;
  backgroundImage: string;
  showIcon: boolean;
}

export interface SectionConfig {
  title: string;
  description: string;
  buttonText?: string;
  buttonLink?: string;
}

export interface EventConfig {
  id: string;
  date: string;
  time: string;
  title: string;
  location: string;
  description: string;
  type: string;
}

export interface TraditionConfig {
  id: string;
  title: string;
  shortDescription: string;
  content: string;
  highlights: string[];
}

export interface StoryConfig {
  mainTitle: string;
  subtitle: string;
  sections: {
    title: string;
    content: string;
    year: string;
  }[];
}

export interface ContactConfig {
  email: string;
  phone?: string;
  location: string;
  parish: string;
  facebookUrl: string;
  instagramUrl: string;
}

export interface FiestaConfig {
  date: string;
  year: string;
  countdownTitle: string;
  showCountdown: boolean;
  events: EventConfig[];
}

export interface PrayerConfig {
  novenaStart: string;
  fiestaDate: string;
  dailyPrayers: {
    day: number;
    title: string;
    prayer: string;
  }[];
}

export interface AnnouncementConfig {
  enabled: boolean;
  text: string;
  type: "info" | "warning" | "celebration";
  showOnHome: boolean;
}

export interface SiteConfig {
  // General
  siteName: string;
  tagline: string;

  // Announcement
  announcement: AnnouncementConfig;

  // Hero Section
  hero: HeroConfig;

  // About/Story Section
  about: SectionConfig;
  story: StoryConfig;

  // Traditions
  traditions: TraditionConfig[];

  // Fiesta
  fiesta: FiestaConfig;

  // Prayers
  prayers: PrayerConfig;

  // Contact
  contact: ContactConfig;

  // Social Media
  socialMedia: {
    facebook: string;
    instagram: string;
    youtube?: string;
  };

  // SEO
  seo: {
    metaTitle: string;
    metaDescription: string;
    keywords: string;
  };

  // Page Images
  pageImages: {
    heroBackground: string;
    angKwentoHero: string;
    tradisyonHero: string;
    fiestaHero: string;
    panalanginHero: string;
    communityHero: string;
    galleryHero: string;
    homeFeature1: string;
    homeFeature2: string;
    homeFeature3: string;
    homeEvent1: string;
    homeEvent2: string;
    homeEvent3: string;
    homeEvent4: string;
    homeEvent5: string;
    homeEvent6: string;
    homeEvent7: string;
    tradisyonGallery1: string;
    tradisyonGallery2: string;
    tradisyonGallery3: string;
    tradisyonGallery4: string;
    tradisyonGallery5: string;
  };
}

// ========================================
// DEFAULT CONFIGURATION
// ========================================

export const defaultConfig: SiteConfig = {
  siteName: "San Matias Apostol",
  tagline: "Ipagdiwang ang pananampalataya kasama ang komunidad",

  announcement: {
    enabled: true,
    text: "Malapit na ang Kapistahan ni San Matias - Pebrero 24, 2027!",
    type: "celebration",
    showOnHome: true,
  },

  hero: {
    title: "San Matias Apostol",
    subtitle: "Ipagdiwang ang pananampalataya kasama ang komunidad",
    backgroundImage:
      "https://images.unsplash.com/photo-1758960291769-43a13dd65822?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    showIcon: true,
  },

  about: {
    title: "Angon Kwento",
    description: "Mga kwento at pagpapahalaga ng Pamilya Ceñidoza sa imahen ni San Matias Apostol",
    buttonText: "Alamin ang Kwento",
    buttonLink: "/kwento",
  },

  story: {
    mainTitle: "Ang Kwento",
    subtitle: "Sa gitna ng isang simpleng tahanan sa Barangay Calumpang, Binangonan, Rizal",
    sections: [
      {
        title: "Ang Simula ng Pagtanggap",
        content:
          "Noong taong 2023, ang imahen ni San Matias ay opisyal na ipinagkatiwala sa Pamilya Ceñidoza. Hindi ito isang simpleng pagtatago ng isang relihiyosong bagay — ito ay isang buong pusong pagtanggap ng isang misyon.",
        year: "2023",
      },
      {
        title: "Ang Unang Paglahok sa Prusisyon",
        content:
          "Isang makasaysayang sandali para sa pamilya Ceñidoza ang taong 2024, nang una nilang isama ang imahen ni San Matias sa taunang prusisyon ng Sta. Ursula Parish sa Binangonan, Rizal.",
        year: "2024",
      },
      {
        title: "Ang Ikatlong Paglahok",
        content:
          "Ngayong taong, 2026, ipinagdiriwang ng pamilya Ceñidoza ang ikatlong paglahok ng imahen ni San Matias sa taunang prusisyon. Bawat taon na lumilipas ay patunay ng kanilang walang sawang pagmamahal at debosyon.",
        year: "2026",
      },
    ],
  },

  traditions: [
    {
      id: "t1",
      title: "Prusisyon",
      shortDescription: "Taunang prusisyon tuwing kapistahan ni San Matias",
      content:
        "Ang prusisyon ay ang pinakamahalagang bahagi ng aming kapistahan. Tuwing Pebrero 24, dinadala ang imahen ni San Matias sa buong barangay.",
      highlights: ["Araw ng Kapistahan", "Dala ang Santo", "Kandila at Awit"],
    },
    {
      id: "t2",
      title: "Pagdadasal ng Nobena",
      shortDescription: "Siyam na araw na panalangin bago ang kapistahan",
      content:
        "Ang nobena ay siyam na araw na panalangin na nagsisimula noong Pebrero 15 at nagtatapos noong Pebrero 23.",
      highlights: ["Pebrero 15-23", "9 na Gabing Panalangin", "Bawat Gabi may Tema"],
    },
    {
      id: "t3",
      title: "Pagpapalot",
      shortDescription: "Pagsusumite ng mga kahilingan at pasasalamat",
      content:
        "Ang pagpapalot ay ang pag-aalay ng mga sulat na naglalaman ng mga kahilingan at pasasalamat sa santo.",
      highlights: ["Sulat ng Kahilingan", "Alay sa Altar", "Binabasa sa Misa"],
    },
    {
      id: "t4",
      title: "Misa Mayor",
      shortDescription: "Espesyal na misa tuwing Pebrero 24",
      content:
        "Ang Misa Mayor o Misa ng Pistang Bayan ay ang pangunahing selebrasyon ng kapistahan.",
      highlights: ["Sa Sta. Ursula Parish", "Araw ng Kapistahan", "Kasama ang Pari"],
    },
    {
      id: "t5",
      title: "Salo-salo",
      shortDescription: "Komunidad na handaan pagkatapos ng misa",
      content: "Pagkatapos ng misa at prusisyon, ang komunidad ay nagtatipon ng salo-salo.",
      highlights: ["Paghahanda", "Pagkakaisa", "Pagdiriwang"],
    },
    {
      id: "t6",
      title: "Pag-aalay ng Bulaklak",
      shortDescription: "Pag-aalay ng mga bulaklak sa altar",
      content: "Mga deboto ang nag-aalay ng bulaklak sa altar ni San Matias.",
      highlights: ["Bulaklak na Alay", "Kandila ng Pag-asa", "Araw-araw sa Nobena"],
    },
    {
      id: "t7",
      title: "Mahal na Entierro",
      shortDescription: "Pagsama sa prusisyon tuwing Biyernes Santo",
      content: "Nagsimula din ang tradisyon ng pamilya sa pagsama sa Mahal na Entierro tuwing Biyernes Santo. Ang Mahal na Entierro ay ang prusisyon ng sepulkro ni Kristo na ipinagdiriwang tuwing Semana Santa. Ito ay isang sagradong tradisyon kung saan ipinapaalala ang pagkabayani ni Hesus at Kanyang paghihirap.",
      highlights: ["Biyernes Santo", "Prusisyon ng Sepulkro", "Pagpapakabanal"],
    },
    {
      id: "t8",
      title: "Pagsasali sa Simbahan",
      shortDescription: "Kaugnayan ng pamilya sa mga gawaing simbahan",
      content: "Ilan sa mga miyembro ng Pamilya Ceñidoza ay talagang deboto at matitinding sumasama sa mga gawaing simbahan. Ang iba naman ay kabilang sa mga ministryo tulad ng choir, lectors, at altar servers. Sa madaling salita, hindi nalalayo ang pamilya sa kung ano man ang mga gawain ng simbahan — laging handang tumugon sa tawag ng paglilingkod.",
      highlights: ["Choir Ministry", "Lectors & Servers", "Debosyon sa Simbahan"],
    },
  ],

  fiesta: {
    date: "2026-02-24",
    year: "2026",
    countdownTitle: "Susunod na Kapistahan",
    showCountdown: true,
    events: [
      {
        id: "e1",
        date: "Feb 15",
        time: "6:00 PM",
        title: "Simula ng Nobena",
        location: "Bahay ng Pamilya",
        description: "Unang gabi ng siyam na araw na panalangin",
        type: "Nobena",
      },
      {
        id: "e2",
        date: "Feb 16-22",
        time: "6:00 PM",
        title: "Patuloy na Nobena",
        location: "Bahay ng Pamilya",
        description: "Pagpapatuloy ng banal na panalangin",
        type: "Nobena",
      },
      {
        id: "e3",
        date: "Feb 23",
        time: "6:00 PM",
        title: "Huling Gabi ng Nobena",
        location: "Bahay ng Pamilya",
        description: "Pagtatapos ng nobena at paghahanda para sa prusisyon",
        type: "Nobena",
      },
      {
        id: "e4",
        date: "Feb 24",
        time: "6:00 AM",
        title: "Misa de Alba",
        location: "Sta. Ursula Parish",
        description: "Umaga ng banal na misa",
        type: "Misa",
      },
      {
        id: "e5",
        date: "Feb 24",
        time: "3:00 PM",
        title: "Prusisyon",
        location: "Sta. Ursula Parish",
        description: "Prosesyon kasama ang imahen ni San Matias",
        type: "Prusisyon",
      },
      {
        id: "e6",
        date: "Feb 24",
        time: "5:00 PM",
        title: "Misa Mayor",
        location: "Sta. Ursula Parish",
        description: "Pangunahing selebrasyon ng misa",
        type: "Misa",
      },
      {
        id: "e7",
        date: "Feb 24",
        time: "7:00 PM",
        title: "Salo-salo",
        location: "Bahay ng Pamilya",
        description: "Komunidad na handaan at pagdiriwang",
        type: "Celebration",
      },
      // Semana Santa / Holy Week 2026
      {
        id: "e8",
        date: "Mar 29",
        time: "8:00 AM",
        title: "Palm Sunday - Blessing ng Palaspas",
        location: "Sta. Ursula Parish",
        description: "Prusisyon ng mga Palaspas at Misa",
        type: "Semana Santa",
      },
      {
        id: "e9",
        date: "Mar 30 - Abr 1",
        time: "6:00 AM / 6:00 PM",
        title: "Lunes - Miyerkules Santo",
        location: "Sta. Ursula Parish",
        description: "Kumpisal, Misa sa umaga at gabi",
        type: "Semana Santa",
      },
      {
        id: "e10",
        date: "Abr 2",
        time: "5:00 PM",
        title: "Holy Wednesday Prusisyon",
        location: "Sta. Ursula Parish",
        description: "Prusisyon sa pagpapakabanal",
        type: "Semana Santa",
      },
      {
        id: "e11",
        date: "Abr 2",
        time: "6:00 PM",
        title: "Maundy Thursday",
        location: "Sta. Ursula Parish",
        description: "Mass of the Lord's Supper, Paglalaba ng Paa, Reposisyon, Visita Iglesia",
        type: "Semana Santa",
      },
      {
        id: "e12",
        date: "Abr 3",
        time: "12:00 NN - 3:00 PM",
        title: "Good Friday - Siete Palabras",
        location: "Sta. Ursula Parish",
        description: "Pasyon, Via Crucis, Senakulo, Prusisyon ng Pabasa",
        type: "Semana Santa",
      },
      {
        id: "e13",
        date: "Abr 3",
        time: "5:00 PM",
        title: "Good Friday - Prusisyon",
        location: "Sta. Ursula Parish",
        description: "Prusisyon ng Santo Entierro",
        type: "Semana Santa",
      },
      {
        id: "e14",
        date: "Abr 4",
        time: "8:00 PM",
        title: "Black Saturday - Easter Vigil",
        location: "Sta. Ursula Parish",
        description: "Binyag at Easter Vigil Mass",
        type: "Semana Santa",
      },
      {
        id: "e15",
        date: "Abr 5",
        time: "4:00 AM",
        title: "Easter Sunday - Salubong",
        location: "Sta. Ursula Parish",
        description: "Salubong at Misa ng Pagkabuhay",
        type: "Semana Santa",
      },
    ],
  },

  prayers: {
    novenaStart: "2027-02-15",
    fiestaDate: "2027-02-24",
    dailyPrayers: [
      {
        day: 1,
        title: "Unang Araw - Panalangin para sa Pag-asa",
        prayer:
          "O Banal na San Matias, ikaw na napili ng Diyos upang punan ang puwesto ng nagkanulo, ipakita sa amin ang daan tungo sa pag-asa kahit sa mga panahon ng kawalan ng katiyakan. Nawa'y matutunan naming magtiwala sa plano ng Diyos para sa amin.",
      },
      {
        day: 2,
        title: "Ikalawang Araw - Panalangin para sa Katapatan",
        prayer:
          "Mahal naming San Matias, ikaw ay naging tapat hanggang kamatayan. Turuan mo kaming maging matapat sa aming mga tungkulin at responsibilidad. Bigyan mo kami ng tapang upang manatiling matatag sa aming pananampalataya.",
      },
      {
        day: 3,
        title: "Ikatlong Araw - Panalangin para sa Paglilingkod",
        prayer:
          "San Matias, ikaw ay naglingkod nang walang pag-iimbot sa kaharian ng Diyos. Gabayan mo kami upang maging mga lingkod na may pagmamahal at kabaitan.",
      },
      {
        day: 4,
        title: "Ikaapat na Araw - Panalangin para sa Pamilya",
        prayer:
          "Banal na San Matias, protektahan at gabayan ang aming pamilya. Nawa'y maghari ang pagmamahal at pagkakaisa sa aming tahanan.",
      },
      {
        day: 5,
        title: "Ikalimang Araw - Panalangin para sa Komunidad",
        prayer:
          "San Matias, ikaw ay naging bahagi ng isang komunidad ng mga apostol. Ipanalangin mo ang aming komunidad at parokya.",
      },
      {
        day: 6,
        title: "Ikaanim na Araw - Panalangin para sa Pasasalamat",
        prayer:
          "Mahal naming San Matias, nagpapasalamat kami sa lahat ng biyayang natanggap namin mula sa Diyos.",
      },
      {
        day: 7,
        title: "Ikapitong Araw - Panalangin para sa Patnubay",
        prayer:
          "San Matias, ikaw na ginabayan ng Espiritu Santo, ipanalangin mo kami upang makarinig ng tinig ng Diyos sa aming buhay.",
      },
      {
        day: 8,
        title: "Ikawalong Araw - Panalangin para sa Kapayapaan",
        prayer:
          "Banal na San Matias, ipanalangin mo ang kapayapaan sa aming buhay, pamilya, at sa buong mundo.",
      },
      {
        day: 9,
        title: "Ikasiyam na Araw - Panalangin para sa Lakas",
        prayer:
          "San Matias, bigyan mo kami ng lakas na harapin ang bawat araw. Nawa'y hindi kami sumuko sa mga pagsubok at hamon.",
      },
    ],
  },

  contact: {
    email: "sanmatias@example.com",
    phone: "",
    location: "Barangay Calumpang, Binangonan, Rizal",
    parish: "Sta. Ursula Parish",
    facebookUrl: "https://facebook.com",
    instagramUrl: "https://instagram.com",
  },

  socialMedia: {
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    youtube: "",
  },

  seo: {
    metaTitle: "San Matias Apostol - Binangonan, Rizal",
    metaDescription:
      "Pamilya Ceñidoza - Barangay Calumpang, Binangonan, Rizal. Ipagdiwang ang pananampalataya kasama ang komunidad.",
    keywords: "San Matias, Binangonan, Rizal, Katoliko, Fiesta, Novena",
  },

  // ========================================
  // PAGE IMAGES CONFIGURATION
  // ========================================
  pageImages: {
    // Hero Section
    heroBackground:
      "https://images.unsplash.com/photo-1758960291769-43a13dd65822?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",

    // Page Hero Backgrounds
    angKwentoHero:
      "https://images.unsplash.com/photo-1609052226921-56067ed8ed80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    tradisyonHero:
      "https://images.unsplash.com/photo-1767990373921-1a3c6af66f57?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    fiestaHero:
      "https://images.unsplash.com/photo-1758960291769-43a13dd65822?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    panalanginHero:
      "https://images.unsplash.com/photo-1651774031266-867983eccc83?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    communityHero:
      "https://images.unsplash.com/photo-1767990375163-6b0b5243da6d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    galleryHero:
      "https://images.unsplash.com/photo-1767990375163-6b0b5243da6d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",

    // Home Page Feature Cards
    homeFeature1:
      "https://images.unsplash.com/photo-1647232050153-2184c3a33c58?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    homeFeature2:
      "https://images.unsplash.com/photo-1767990373921-1a3c6af66f57?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    homeFeature3:
      "https://images.unsplash.com/photo-1758960291769-43a13dd65822?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",

    // Home Page Event Cards
    homeEvent1: "https://images.unsplash.com/photo-1438232992991-99b9056b7859?w=500&q=80",
    homeEvent2: "https://images.unsplash.com/photo-1528700941717-0ac6b5d4312?w=500&q=80",
    homeEvent3: "https://images.unsplash.com/photo-1511632777035-a9a2682ca5fc?w=500&q=80",
    homeEvent4: "https://images.unsplash.com/photo-1548407266-da7a7be72a3e?w=500&q=80",
    homeEvent5: "https://images.unsplash.com/photo-1548625361-bcc8926082a6?w=500&q=80",
    homeEvent6: "https://images.unsplash.com/photo-1511632777035-a9a2682ca5fc?w=500&q=80",
    homeEvent7: "https://images.unsplash.com/photo-1511798454213-7b7fe2d52e86?w=500&q=80",

    // Tradisyon Gallery Strip
    tradisyonGallery1: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    tradisyonGallery2: "https://images.unsplash.com/photo-1438232992991-99b9056b7859?w=400&q=80",
    tradisyonGallery3: "https://images.unsplash.com/photo-1528700941717-0ac6b5d4312?w=400&q=80",
    tradisyonGallery4: "https://images.unsplash.com/photo-1511632777035-a9a2682ca5fc?w=400&q=80",
    tradisyonGallery5: "https://images.unsplash.com/photo-1548407266-da7a7be72a3e?w=400&q=80",
  }
};

// ========================================
// CONFIG KEYS FOR LOCALSTORAGE
// ========================================

export const CONFIG_KEY = "sanMatiasSiteConfig";
export const AUTH_KEY = "sanMatiasAdminAuth";