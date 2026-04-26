export const SITE = {
  name: "Aiimers Dance & Yoga Studio",
  tagline: "Dance. Yoga. Wellness under Certified Experts",
  headline: "Transform Your Body & Mind",
  phoneDisplay: "+91 8079044424",
  phoneTel: "+918079044424",
  whatsappNumber: "918079044424",
  address: {
    streetAddress: "97, Balaji Vihar, Opp. Care International School",
    addressLocality: "Hathoj",
    addressRegion: "Rajasthan",
    postalCode: "302012",
    addressCountry: "IN",
    full: "97, Balaji Vihar, Opp. Care International School, Hathoj, Jaipur, Rajasthan 302012",
  },
  geo: {
    latitude: 26.9482,
    longitude: 75.7479,
  },
  trainer: {
    name: "Ravish Malhotra",
    title: "Certified Yoga & Fitness Trainer",
    bio: "With years of hands-on experience, Ravish blends classical yoga alignment with modern movement science—so you progress safely, confidently, and sustainably.",
  },
  keywords: [
    "Yoga classes in Jaipur",
    "Dance classes in Hathoj Jaipur",
    "Weight loss yoga Jaipur",
    "Aiimers Dance & Yoga Studio",
    "yoga studio Hathoj",
    "dance studio Jaipur",
  ],
} as const;

export type ServiceItem = {
  title: string;
  description: string;
  icon: string;
};

export const SERVICES: ServiceItem[] = [
  {
    title: "Disease-Specific Yoga",
    description:
      "Therapeutic sessions for knee pain, back pain, sciatica, thyroid support, and more—personalized to your doctor’s guidance.",
    icon: "HeartPulse",
  },
  {
    title: "Weight Loss Programs",
    description:
      "Structured movement, breathwork, and lifestyle cues designed for sustainable fat loss and better energy.",
    icon: "Flame",
  },
  {
    title: "Stress & Depression Management",
    description:
      "Calming sequences, pranayama, and mindfulness tools to regulate the nervous system and uplift mood.",
    icon: "Brain",
  },
  {
    title: "Strength & Flexibility",
    description:
      "Build resilient joints, core stability, and graceful mobility—ideal for desk workers and active lifestyles.",
    icon: "Dumbbell",
  },
  {
    title: "Pregnancy Yoga",
    description:
      "Safe, supportive prenatal flows to ease discomfort, improve breath capacity, and prepare for birth.",
    icon: "Baby",
  },
  {
    title: "Pranayama & Meditation",
    description:
      "Foundational breath training and guided meditation for clarity, sleep, and deep recovery.",
    icon: "Wind",
  },
];

export const WHY_US = [
  {
    title: "Fully Equipped Studio",
    description: "Spacious practice floor, mirrors, props, and a calm ambience designed for focus.",
    icon: "Building2",
  },
  {
    title: "Certified Trainer",
    description: "Learn under Ravish Malhotra—structured progressions, corrections, and accountability.",
    icon: "BadgeCheck",
  },
  {
    title: "2 Days Free Demo",
    description: "Experience the vibe, coaching style, and community before you commit.",
    icon: "Gift",
  },
  {
    title: "Special Discount",
    description: "Limited offer for the first 10 members—ask us on WhatsApp or at the studio.",
    icon: "Sparkles",
  },
] as const;

export type ClassCell = {
  type: "yoga" | "dance" | "mixed" | "empty";
  label: string;
};

export const CLASS_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;

export const CLASS_ROWS: { time: string; cells: ClassCell[] }[] = [
  {
    time: "6:00 – 7:00 AM",
    cells: [
      { type: "yoga", label: "Power Yoga" },
      { type: "yoga", label: "Hatha Flow" },
      { type: "dance", label: "Bollywood" },
      { type: "yoga", label: "Stretch & Core" },
      { type: "dance", label: "Freestyle" },
      { type: "mixed", label: "Dance + Yoga" },
    ],
  },
  {
    time: "7:15 – 8:15 AM",
    cells: [
      { type: "yoga", label: "Therapeutic" },
      { type: "dance", label: "Hip-Hop Basics" },
      { type: "yoga", label: "Weight Loss" },
      { type: "yoga", label: "Pranayama" },
      { type: "dance", label: "Contemporary" },
      { type: "yoga", label: "Weekend Reset" },
    ],
  },
  {
    time: "5:30 – 6:30 PM",
    cells: [
      { type: "dance", label: "Kids Dance" },
      { type: "yoga", label: "Office Yoga" },
      { type: "dance", label: "Bollywood" },
      { type: "yoga", label: "Back Care" },
      { type: "dance", label: "Choreo Lab" },
      { type: "yoga", label: "Prenatal" },
    ],
  },
  {
    time: "6:45 – 7:45 PM",
    cells: [
      { type: "yoga", label: "Strength Yoga" },
      { type: "mixed", label: "Dance Cardio" },
      { type: "yoga", label: "Meditation" },
      { type: "dance", label: "Performance Prep" },
      { type: "yoga", label: "Flexibility" },
      { type: "empty", label: "—" },
    ],
  },
];

export const TESTIMONIALS = [
  {
    name: "Priya Sharma",
    area: "Vaishali Nagar, Jaipur",
    quote:
      "I searched for yoga classes in Jaipur and found Aiimers—my back pain has eased within weeks. Ravish sir explains every posture clearly.",
    rating: 5,
  },
  {
    name: "Anjali Gupta",
    area: "Mansarovar",
    quote:
      "The energy here is amazing. Dance classes in Hathoj Jaipur finally feel professional—fun choreography and a supportive batch.",
    rating: 5,
  },
  {
    name: "Rahul Meena",
    area: "Hathoj",
    quote:
      "I joined for weight loss yoga Jaipur style—no crash diets, just consistent training. Lost inches and sleep is deeper.",
    rating: 5,
  },
  {
    name: "Kavita Joshi",
    area: "Jhotwara",
    quote:
      "Stress relief sessions + pranayama changed my routine. The studio is clean, calm, and never overcrowded.",
    rating: 5,
  },
  {
    name: "Neha Verma",
    area: "Vidhyadhar Nagar",
    quote:
      "Two free demo days helped me decide. Trainers correct alignment gently—perfect for beginners and working professionals.",
    rating: 5,
  },
] as const;

export const GALLERY_IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1200&q=80",
    thumb: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&q=80",
    alt: "Yoga class stretching in a bright studio",
    width: 1200,
    height: 800,
  },
  {
    src: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=1200&q=80",
    thumb: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&q=80",
    alt: "Group dance practice in a mirrored studio",
    width: 1200,
    height: 800,
  },
  {
    src: "https://images.unsplash.com/photo-1599447421416-3414500d18a5?w=1200&q=80",
    thumb: "https://images.unsplash.com/photo-1599447421416-3414500d18a5?w=600&q=80",
    alt: "Instructor guiding a yoga pose alignment",
    width: 1200,
    height: 800,
  },
  {
    src: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f17b?w=1200&q=80",
    thumb: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f17b?w=600&q=80",
    alt: "Personal training session with dumbbells",
    width: 1200,
    height: 800,
  },
  {
    src: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=1200&q=80",
    thumb: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&q=80",
    alt: "Meditation and breathwork in a calm space",
    width: 1200,
    height: 800,
  },
  {
    src: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?w=1200&q=80",
    thumb: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?w=600&q=80",
    alt: "Contemporary dance movement rehearsal",
    width: 1200,
    height: 800,
  },
  {
    src: "https://images.unsplash.com/photo-1593811167562-9cef47bfc4d7?w=1200&q=80",
    thumb: "https://images.unsplash.com/photo-1593811167562-9cef47bfc4d7?w=600&q=80",
    alt: "Yoga warrior pose demonstration",
    width: 1200,
    height: 800,
  },
  {
    src: "https://images.unsplash.com/photo-1549576490-b0b4831ef60a?w=1200&q=80",
    thumb: "https://images.unsplash.com/photo-1549576490-b0b4831ef60a?w=600&q=80",
    alt: "Partner stretch and flexibility training",
    width: 1200,
    height: 800,
  },
  {
    src: "https://images.unsplash.com/photo-1552196563-55cd4e45efb3?w=1200&q=80",
    thumb: "https://images.unsplash.com/photo-1552196563-55cd4e45efb3?w=600&q=80",
    alt: "Dance cardio session with energetic movement",
    width: 1200,
    height: 800,
  },
  {
    src: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=1200&q=80",
    thumb: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=600&q=80",
    alt: "Healthy lifestyle and mindful movement",
    width: 1200,
    height: 800,
  },
] as const;

export const GOAL_OPTIONS = [
  "Weight loss / inch loss",
  "Stress relief & better sleep",
  "Dance fitness / choreography",
  "Therapeutic yoga (pain, thyroid, etc.)",
  "Pregnancy yoga",
  "General fitness & flexibility",
  "Other",
] as const;
