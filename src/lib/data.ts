// NOTE: Stock photos from Unsplash — replace with real Iron Addicts photography before launch.
export const img = (id: string, w = 1400) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

// Real details from the gym's Google Business listing (Iron Addict, Uttarpara).
export const gym = {
  address: "7, Dhrubesh Chatterjee Lane, beside Gouri Cinema Hall road, Kotrung, Uttarpara, West Bengal 712258",
  shortAddress: "Kotrung, Uttarpara",
  phone: "+91 97486 45839",
  phoneHref: "tel:+919748645839",
  whatsapp: "https://wa.me/919748645839",
  rating: 4.8,
  reviews: 152,
  hours: [
    { days: "Mon – Sat", time: "7:00 AM – 12:30 PM · 4:30 – 9:30 PM" },
    { days: "Sunday", time: "Closed" },
  ],
};

// Opens the exact Google Maps place (and its reviews).
export const MAPS_URL = "https://maps.google.com/?cid=4636429598983000560";

export const photos = {
  heroMain: "1550345332-09e3ac987658",
  pillA: "1517963879433-6ad2b056d712",
  pillB: "1541534741688-6078c6bfb5c5",
  pillC: "1594381898411-846e7d193883",
  floor: "1534438327276-14e5300c3a48",
  rack: "1590487988256-9ed24133863e",
  dumbbells: "1576678927484-cc907957088c",
  women: "1574680096145-d05b474e2155",
  coach: "1571019614242-c5c5dee9f50b",
};

export type ServiceId = "powerlifting" | "strength" | "natural" | "enhanced" | "fatloss" | "lifestyle";

export type Service = {
  id: ServiceId;
  no: string;
  title: string;
  tagline: string;
  blurb: string;
  points: string[];
  photo: string;
  tone: "light" | "dark" | "red";
};

export const services: Service[] = [
  {
    id: "powerlifting",
    no: "01",
    title: "Power Lifting",
    tagline: "Squat. Bench. Deadlift.",
    blurb:
      "Meet-ready programming built around the big three — periodised blocks, peaking cycles and technique reviewed frame by frame.",
    points: ["Competition prep & peaking", "1RM-based periodisation", "Video technique audits"],
    photo: "1605296867304-46d5465a13f1",
    tone: "dark",
  },
  {
    id: "strength",
    no: "02",
    title: "Strength Lifting",
    tagline: "Strong for life.",
    blurb:
      "Progressive overload on the compound lifts, accessory work that fixes weak links, and mobility that keeps joints healthy.",
    points: ["Compound lift progressions", "Weak-point accessory blocks", "Mobility & joint care"],
    photo: "1584466977773-e625c37cdd50",
    tone: "light",
  },
  {
    id: "natural",
    no: "03",
    title: "Natural Bodybuilding",
    tagline: "Drug-free. Built properly.",
    blurb:
      "Evidence-based hypertrophy, precise nutrition and full stage prep — the best natural version of your physique.",
    points: ["Hypertrophy programming", "Macro & meal planning", "Stage prep & posing"],
    photo: "1581009146145-b5ef050c2e1e",
    tone: "red",
  },
  {
    id: "enhanced",
    no: "04",
    title: "Enhanced Bodybuilding",
    tagline: "Advanced. Medically monitored.",
    blurb:
      "Elite physique coaching for advanced athletes, with mandatory bloodwork tracking and medical oversight at every phase.",
    points: ["Regular bloodwork review", "Health-first approach", "Advanced periodisation"],
    photo: "1526506118085-60ce8714f8c5",
    tone: "dark",
  },
  {
    id: "fatloss",
    no: "05",
    title: "Fat Loss",
    tagline: "Lose fat, keep muscle.",
    blurb:
      "Metabolic conditioning, strength retention and calorie strategies that fit real life — no crash diets.",
    points: ["Metabolic conditioning", "Sustainable nutrition", "Weekly body-comp check-ins"],
    photo: "1599058917212-d750089bc07e",
    tone: "light",
  },
  {
    id: "lifestyle",
    no: "06",
    title: "Lifestyle Disorders",
    tagline: "Sugar · Cholesterol · PCOD · PCOS",
    blurb:
      "Structured training and nutrition that works alongside your doctor to manage chronic conditions — exercise as medicine.",
    points: ["Blood-sugar control", "Cholesterol & heart health", "PCOD & PCOS support"],
    photo: "1571019614242-c5c5dee9f50b",
    tone: "red",
  },
];

export const conditions = [
  {
    key: "Sugar",
    full: "Type 2 diabetes & pre-diabetes",
    metric: "HbA1c",
    text: "Strength training improves insulin sensitivity. Paired with glucose-aware meals and post-meal walks.",
    curve: "M0 10 C 30 12, 50 30, 80 42 S 140 60, 200 66",
  },
  {
    key: "Cholesterol",
    full: "High LDL & triglycerides",
    metric: "LDL",
    text: "Zone-2 cardio, lifting and fibre-first eating, tracked against your lipid profile every cycle.",
    curve: "M0 14 C 40 14, 60 40, 100 46 S 160 58, 200 62",
  },
  {
    key: "PCOD",
    full: "Polycystic ovarian disease",
    metric: "Cycle regularity",
    text: "Low-impact strength, stress management and anti-inflammatory nutrition for hormonal balance.",
    curve: "M0 60 C 40 58, 70 40, 110 30 S 170 16, 200 12",
  },
  {
    key: "PCOS",
    full: "Polycystic ovary syndrome",
    metric: "Insulin response",
    text: "Insulin-sensitising training blocks, coordinated with your gynaecologist or endocrinologist.",
    curve: "M0 12 C 50 16, 70 36, 120 48 S 170 60, 200 64",
  },
];

export const quiz = {
  goals: [
    { label: "Compete in powerlifting", service: "powerlifting" },
    { label: "Get genuinely strong", service: "strength" },
    { label: "Build muscle naturally", service: "natural" },
    { label: "Advanced physique (enhanced)", service: "enhanced" },
    { label: "Lose fat", service: "fatloss" },
    { label: "Manage sugar / cholesterol / PCOS", service: "lifestyle" },
  ] as { label: string; service: ServiceId }[],
  experience: ["Brand new", "Under 1 year", "1 – 3 years", "3+ years"],
  days: ["2 – 3 days", "4 days", "5 – 6 days"],
};

// Gym membership: these two are the only options.
export const plans = [
  {
    name: "Monthly",
    price: 700,
    per: "/month",
    note: "Pay month by month",
    billing: "Billed every month",
    features: ["Full gym floor access", "All six training programs", "Renew when you want"],
  },
  {
    name: "Yearly",
    price: 4000,
    per: "/year",
    note: "One payment, 12 months",
    billing: "Works out to about ₹333 a month",
    features: ["Full gym floor access", "All six training programs", "Save ₹4,400 over paying monthly"],
    featured: true,
  },
];

// Personal coaching is only for people who train somewhere else. Gym members don't get personal training.
export const outsideCoaching = {
  monthly: 3000,
  whatsapp: `${gym.whatsapp}?text=${encodeURIComponent(
    "Hi, I'd like to request personal coaching outside Iron Addicts. My location / gym is: ",
  )}`,
};

export const reviews = [
  { name: "Arjun M.", tag: "Powerlifting", text: "Added 60kg to my total in one meet cycle. The technique audits changed everything." },
  { name: "Priya S.", tag: "PCOS", text: "My cycles normalised and I lost 14kg. They coordinated with my doctor the whole way." },
  { name: "Rohit K.", tag: "Natural BB", text: "First show, first podium — completely natural. The prep was precise to the gram." },
  { name: "Sneha D.", tag: "Fat loss", text: "No crash diets, no burnout. Down 18kg and stronger than I've ever been." },
  { name: "Vikram R.", tag: "Diabetes", text: "HbA1c from 8.1 to 6.2 in five months. My doctor asked which gym I go to." },
  { name: "Neha P.", tag: "Strength", text: "As a woman lifting for the first time, I never once felt out of place here." },
  { name: "Karan J.", tag: "Enhanced BB", text: "The only coach I've met who takes bloodwork as seriously as training." },
  { name: "Ananya G.", tag: "PCOD", text: "Energy is back, skin cleared, weight steady. It's a lifestyle now, not a program." },
  { name: "Sahil T.", tag: "Cholesterol", text: "LDL down 40 points without meds increasing. Lifting is my medicine." },
];

export const faqs = [
  {
    q: "Is Iron Addicts beginner friendly?",
    a: "Completely. Every new member gets an assessment and a starter program, and the head coach is on the floor during training hours.",
  },
  {
    q: "Do you offer personal training?",
    a: "Not inside our gym. If you live far away or train at another gym, you can request the coach to come to you: ₹3,000 a month plus travel costs.",
  },
  {
    q: "Is it really a unisex gym?",
    a: "Yes — one floor, one standard of respect for everyone, whether you're lifting for the first time or prepping for a meet.",
  },
  {
    q: "Do you work with my doctor for diabetes, cholesterol or PCOS?",
    a: "Yes. Lifestyle programs are built around your reports and run alongside your doctor's treatment, never instead of it.",
  },
  {
    q: "How does the enhanced bodybuilding program work?",
    a: "It is for advanced athletes only, starts with a consultation, and requires regular bloodwork and medical supervision. We do not supply or prescribe any substances.",
  },
  {
    q: "What does the free trial include?",
    a: "A full session with the head coach: movement screen, body-composition scan and a workout matched to your goal.",
  },
];

// ---------------------------------------------------------------------------
// Owner & head coach.
export const coach = {
  name: "Suvodip Ghosh",
  role: "Owner & Head Coach",
  photo: "/images/coach.webp" as string,
  specialties: ["Powerlifting", "Bodybuilding", "PCOD & PCOS", "Fat loss"],
  // From the owner's own Google Business post.
  quote: "Best in PCOD, PCOS and fat loss. Bodybuilding is our strongest part — and in powerlifting, we make champions.",
  // One line for the phone portrait.
  shortQuote: "In powerlifting, we make champions.",
};

// ---------------------------------------------------------------------------
// The gym's own supplement store (HV Nutrition) lives on a separate site.
export const HV_PROTEIN_URL = "https://hv-nutrition.vercel.app/";
