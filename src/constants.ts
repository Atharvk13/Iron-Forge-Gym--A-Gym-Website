export const GYM_CONFIG = {
  name: "IRON FORGE GYM",
  tagline: "TRAIN HARD. LIVE STRONG.",
  city: "NEW YORK",
  phone: "+1234567890",
  email: "contact@ironforgegym.com",
  address: "123 Power Street, Fitness District, New York, NY 10001",
  whatsappNumber: "1234567890", // Without + for wa.me
  social: {
    instagram: "https://instagram.com/ironforgegym",
    youtube: "https://youtube.com/ironforgegym",
    facebook: "https://facebook.com/ironforgegym"
  }
};

export const CLASSES = [
  {
    id: "yoga",
    name: "Zen Yoga",
    category: "Yoga",
    duration: "60 min",
    intensity: "Low",
    trainer: "Sarah Chen",
    description: "A calming flow to improve flexibility and mental clarity.",
    whatToBring: "Yoga mat, water bottle, comfortable clothes.",
    icon: "Wind"
  },
  {
    id: "hiit",
    name: "Power HIIT",
    category: "HIIT",
    duration: "45 min",
    intensity: "High",
    trainer: "Mike Ross",
    description: "High-intensity interval training to torch calories and build endurance.",
    whatToBring: "Towel, water bottle, athletic shoes.",
    icon: "Zap"
  },
  {
    id: "strength",
    name: "Iron Strength",
    category: "Strength",
    duration: "60 min",
    intensity: "High",
    trainer: "Alex Thorne",
    description: "Focus on compound movements and heavy lifting to build raw power.",
    whatToBring: "Lifting belt (optional), water, chalk.",
    icon: "Dumbbell"
  },
  {
    id: "cardio",
    name: "Cardio Blast",
    category: "Cardio",
    duration: "50 min",
    intensity: "Medium",
    trainer: "Elena Rodriguez",
    description: "Get your heart rate up with a mix of running, cycling, and plyometrics.",
    whatToBring: "Running shoes, water, heart rate monitor.",
    icon: "Activity"
  },
  {
    id: "crossfit",
    name: "Forge CrossFit",
    category: "CrossFit",
    duration: "60 min",
    intensity: "Extreme",
    trainer: "David 'Tank' Miller",
    description: "The ultimate test of fitness. WODs that push you to your limits.",
    whatToBring: "CrossFit shoes, grips, high energy.",
    icon: "Flame"
  },
  {
    id: "zumba",
    name: "Rhythm Zumba",
    category: "Zumba",
    duration: "55 min",
    intensity: "Medium",
    trainer: "Sofia Garcia",
    description: "Dance your way to fitness with high-energy Latin rhythms.",
    whatToBring: "Dance shoes, water, a smile.",
    icon: "Music"
  }
];

export const TRAINERS = [
  {
    id: "alex",
    name: "Alex Thorne",
    specialization: "Strength & Conditioning",
    experience: "10+ Years",
    certifications: ["NASM CPT", "CSCS", "Precision Nutrition L1"],
    photo: "https://picsum.photos/seed/trainer1/600/800",
    instagram: "alex_lifts"
  },
  {
    id: "elena",
    name: "Elena Rodriguez",
    specialization: "Cardio & Weight Loss",
    experience: "7 Years",
    certifications: ["ACE CPT", "Spinning Instructor", "Yoga Alliance RYT-200"],
    photo: "https://picsum.photos/seed/trainer2/600/800",
    instagram: "elena_fit"
  },
  {
    id: "tank",
    name: "David 'Tank' Miller",
    specialization: "CrossFit & Powerlifting",
    experience: "12 Years",
    certifications: ["CrossFit L3", "USAW L2", "RKC Kettlebell"],
    photo: "https://picsum.photos/seed/trainer3/600/800",
    instagram: "tank_miller"
  }
];

export const MEMBERSHIPS = [
  {
    id: "basic",
    name: "BASIC",
    monthlyPrice: 29,
    annualPrice: 279,
    features: [
      { name: "Gym Floor Access", included: true },
      { name: "Locker Room & Showers", included: true },
      { name: "1 Fitness Assessment", included: true },
      { name: "Group Classes", included: false },
      { name: "Personal Training", included: false },
      { name: "Sauna & Steam", included: false }
    ]
  },
  {
    id: "pro",
    name: "PRO",
    monthlyPrice: 59,
    annualPrice: 569,
    popular: true,
    features: [
      { name: "Gym Floor Access", included: true },
      { name: "Locker Room & Showers", included: true },
      { name: "Unlimited Group Classes", included: true },
      { name: "Monthly Fitness Review", included: true },
      { name: "Sauna & Steam Access", included: true },
      { name: "Personal Training", included: false }
    ]
  },
  {
    id: "elite",
    name: "ELITE",
    monthlyPrice: 99,
    annualPrice: 949,
    features: [
      { name: "All Pro Features", included: true },
      { name: "2 Personal Training Sessions/mo", included: true },
      { name: "Nutrition Coaching", included: true },
      { name: "Guest Passes (2/mo)", included: true },
      { name: "Priority Booking", included: true },
      { name: "Towel Service", included: true }
    ]
  }
];

export const SCHEDULE = [
  { time: "06:00 AM", mon: "Power HIIT", tue: "Zen Yoga", wed: "Iron Strength", thu: "Cardio Blast", fri: "Forge CrossFit", sat: "Rhythm Zumba", sun: "Rest" },
  { time: "08:00 AM", mon: "Iron Strength", tue: "Cardio Blast", wed: "Forge CrossFit", thu: "Rhythm Zumba", fri: "Zen Yoga", sat: "Power HIIT", sun: "Zen Yoga" },
  { time: "10:00 AM", mon: "Zen Yoga", tue: "Power HIIT", wed: "Cardio Blast", thu: "Iron Strength", fri: "Rhythm Zumba", sat: "Forge CrossFit", sun: "Iron Strength" },
  { time: "04:00 PM", mon: "Cardio Blast", tue: "Iron Strength", wed: "Zen Yoga", thu: "Power HIIT", fri: "Forge CrossFit", sat: "Rest", sun: "Rest" },
  { time: "06:00 PM", mon: "Forge CrossFit", tue: "Rhythm Zumba", wed: "Power HIIT", thu: "Cardio Blast", fri: "Iron Strength", sat: "Zen Yoga", sun: "Rest" },
  { time: "08:00 PM", mon: "Rhythm Zumba", tue: "Forge CrossFit", wed: "Iron Strength", thu: "Zen Yoga", fri: "Power HIIT", sat: "Rest", sun: "Rest" }
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: "John Doe",
    rating: 5,
    quote: "Iron Forge changed my life. The trainers are top-notch and the community is so supportive.",
    photo: "https://picsum.photos/seed/user1/100/100"
  },
  {
    id: 2,
    name: "Jane Smith",
    rating: 5,
    quote: "Best gym in the city! The equipment is always clean and the atmosphere is electric.",
    photo: "https://picsum.photos/seed/user2/100/100"
  },
  {
    id: 3,
    name: "Mike Johnson",
    rating: 4,
    quote: "Great facilities and even better people. I've seen amazing results in just 3 months.",
    photo: "https://picsum.photos/seed/user3/100/100"
  }
];
