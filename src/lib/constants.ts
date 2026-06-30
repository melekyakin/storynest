export const APP_NAME = "StoryNest";
export const APP_TAGLINE = "Create Safe AI Animated Stories for Your Child";
export const APP_DESCRIPTION =
  "AI-powered personalized educational animations for children. Safe, fun, and tailored to your child's learning goals.";

export const STORY_TEMPLATES = [
  { slug: "bedtime", name: "Bedtime Stories", nameTr: "Uyku Masalları", icon: "🌙", category: "routine" },
  { slug: "brushing-teeth", name: "Brushing Teeth", nameTr: "Diş Fırçalama", icon: "🦷", category: "health" },
  { slug: "healthy-eating", name: "Healthy Eating", nameTr: "Sağlıklı Beslenme", icon: "🥗", category: "health" },
  { slug: "potty-training", name: "Potty Training", nameTr: "Tuvalet Eğitimi", icon: "🚽", category: "routine" },
  { slug: "sharing", name: "Sharing", nameTr: "Paylaşma", icon: "🤝", category: "social" },
  { slug: "kindness", name: "Kindness", nameTr: "Nezaket", icon: "💝", category: "social" },
  { slug: "school-prep", name: "School Preparation", nameTr: "Okula Hazırlık", icon: "🎒", category: "education" },
  { slug: "emotions", name: "Emotions", nameTr: "Duygular", icon: "😊", category: "emotional" },
  { slug: "confidence", name: "Confidence", nameTr: "Özgüven", icon: "⭐", category: "emotional" },
  { slug: "friendship", name: "Friendship", nameTr: "Arkadaşlık", icon: "👫", category: "social" },
  { slug: "animals", name: "Animals", nameTr: "Hayvanlar", icon: "🐾", category: "nature" },
  { slug: "nature", name: "Nature", nameTr: "Doğa", icon: "🌿", category: "nature" },
  { slug: "science", name: "Science", nameTr: "Bilim", icon: "🔬", category: "education" },
  { slug: "english", name: "English Learning", nameTr: "İngilizce Öğrenme", icon: "🇬🇧", category: "language" },
  { slug: "math", name: "Mathematics", nameTr: "Matematik", icon: "🔢", category: "education" },
  { slug: "quran-moral", name: "Quran & Moral Stories", nameTr: "Kuran & Ahlak Hikayeleri", icon: "📖", category: "values" },
  { slug: "safety", name: "Safety Rules", nameTr: "Güvenlik Kuralları", icon: "🛡️", category: "safety" },
  { slug: "daily-routine", name: "Daily Routine", nameTr: "Günlük Rutin", icon: "⏰", category: "routine" },
] as const;

export const LEARNING_GOALS = [
  { id: "colors", label: "Learn Colors", labelTr: "Renkleri Öğren", icon: "🎨" },
  { id: "numbers", label: "Learn Numbers", labelTr: "Sayıları Öğren", icon: "🔢" },
  { id: "english", label: "Learn English Words", labelTr: "İngilizce Kelimeler", icon: "🇬🇧" },
  { id: "alphabet", label: "Alphabet", labelTr: "Alfabe", icon: "🔤" },
  { id: "shapes", label: "Shapes", labelTr: "Şekiller", icon: "⬡" },
  { id: "manners", label: "Good Manners", labelTr: "Güzel Davranışlar", icon: "🙏" },
  { id: "emotional", label: "Emotional Intelligence", labelTr: "Duygusal Zeka", icon: "💭" },
  { id: "memory", label: "Memory", labelTr: "Hafıza", icon: "🧠" },
  { id: "problem-solving", label: "Problem Solving", labelTr: "Problem Çözme", icon: "🧩" },
  { id: "creativity", label: "Creativity", labelTr: "Yaratıcılık", icon: "✨" },
] as const;

export const VOICE_TYPES = [
  { id: "FEMALE", label: "Female", labelTr: "Kadın", icon: "👩" },
  { id: "MALE", label: "Male", labelTr: "Erkek", icon: "👨" },
  { id: "GRANDMA", label: "Grandma", labelTr: "Büyükanne", icon: "👵" },
  { id: "GRANDPA", label: "Grandpa", labelTr: "Büyükbaba", icon: "👴" },
  { id: "FAIRY", label: "Fairy", labelTr: "Peri", icon: "🧚" },
  { id: "ROBOT", label: "Robot", labelTr: "Robot", icon: "🤖" },
  { id: "ANIMAL", label: "Animal", labelTr: "Hayvan", icon: "🐱" },
] as const;

export const LANGUAGES = [
  { id: "TURKISH", label: "Turkish", labelTr: "Türkçe", flag: "🇹🇷" },
  { id: "ENGLISH", label: "English", labelTr: "İngilizce", flag: "🇬🇧" },
  { id: "GERMAN", label: "German", labelTr: "Almanca", flag: "🇩🇪" },
  { id: "ARABIC", label: "Arabic", labelTr: "Arapça", flag: "🇸🇦" },
  { id: "FRENCH", label: "French", labelTr: "Fransızca", flag: "🇫🇷" },
  { id: "SPANISH", label: "Spanish", labelTr: "İspanyolca", flag: "🇪🇸" },
] as const;

export const STORY_LENGTHS = [
  { value: 2, label: "2 min", labelTr: "2 dk" },
  { value: 4, label: "4 min", labelTr: "4 dk" },
  { value: 6, label: "6 min", labelTr: "6 dk" },
  { value: 8, label: "8 min", labelTr: "8 dk" },
  { value: 10, label: "10 min", labelTr: "10 dk" },
] as const;

export const PLAN_LIMITS = {
  FREE: { storiesPerDay: 3, resolution: "720p", watermark: true, premiumVoices: false },
  PREMIUM: { storiesPerDay: Infinity, resolution: "1080p", watermark: false, premiumVoices: true },
} as const;

export const PRICING = {
  free: {
    name: "Free",
    price: 0,
    period: "forever",
    features: [
      "3 stories per day",
      "720p video quality",
      "Basic voices",
      "Story library",
      "Watermark on videos",
    ],
  },
  premium: {
    name: "Premium",
    price: 9.99,
    period: "month",
    features: [
      "Unlimited stories",
      "HD 1080p videos",
      "Premium voices",
      "Character memory",
      "Family accounts",
      "No watermark",
      "Priority generation",
    ],
  },
} as const;

export const FAQ_ITEMS = [
  {
    question: "Is StoryNest safe for my child?",
    answer:
      "Absolutely. Every story goes through our AI safety system that filters violence, scary content, and inappropriate themes. We replace unsafe elements with child-friendly alternatives before any content reaches your child.",
  },
  {
    question: "What ages is StoryNest designed for?",
    answer:
      "StoryNest is designed for children ages 2-10. Our AI adapts vocabulary, complexity, and themes based on your child's age and learning goals.",
  },
  {
    question: "Can I create stories in Turkish?",
    answer:
      "Yes! We support Turkish, English, German, Arabic, French, and Spanish. Stories can be generated and narrated in any of these languages.",
  },
  {
    question: "How does the free plan work?",
    answer:
      "The free plan lets you create 3 stories per day at 720p quality. Premium unlocks unlimited stories, HD quality, premium voices, and more.",
  },
  {
    question: "Can teachers use StoryNest?",
    answer:
      "Yes! Teachers, preschool educators, and child therapists can use StoryNest to create personalized educational content for their students and clients.",
  },
  {
    question: "How long does story generation take?",
    answer:
      "Most stories are ready in 2-5 minutes. Premium users get priority processing for faster generation.",
  },
] as const;
