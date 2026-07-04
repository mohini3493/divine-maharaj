import { BookOpen, Flame, HandHeart, Music2, NotebookText, Sparkles, Sun, Users } from "lucide-react";

export const SITE = {
  name: "Shri Hari Dham Sanatan Trust",
  nameHi: "श्री हरि धाम सनातन ट्रस्ट",
  tagline: "Serving Sanatan Dharma with Devotion, Spirituality & Humanity",
  address: "Village Belsara, Gonthi, Prayagraj, Uttar Pradesh, India",
  phone: "+91 00000 00000",
  email: "seva@shriharidham.org",
  upi: "sevashriharidham@upi",
};

export const SOCIALS = {
  instagram: "https://www.instagram.com/mahamandaleshwarvinayanandgiri",
  youtube: "https://www.youtube.com/@mahamndlesvar",
  facebook: "https://www.facebook.com/mahamandaleshwarvinayanandgiri",
};

export const PRAVACHAN_VIDEOS = [
  "h4Ug31S-WOM",
  "3SnMEX9eNlg",
  "lSzbMk4H3pI",
  "orNt722oV8E",
  "JqoQyETl_LQ",
  "6sw8GNwbvwg",
];

export const NAV_LINKS = [
  { label: "About", href: "/#about" },
  { label: "Guru", href: "/#guru" },
  { label: "Events", href: "/#events" },
  { label: "Seva", href: "/#donate" },
  { label: "News", href: "/news" },
  { label: "Blog", href: "/blog" },
  { label: "E-books", href: "/e-books" },
  { label: "Contact Us", href: "/contact" },
];

export const PILLARS = [
  {
    icon: Sparkles,
    title: "Dharma",
    titleHi: "धर्म",
    desc: "Upholding the eternal wisdom of Sanatan values, rituals and virtue.",
  },
  {
    icon: Flame,
    title: "Gyaan",
    titleHi: "ज्ञान",
    desc: "Sharing the timeless wisdom of the Vedas, Upanishads and Bhagavad Gita.",
  },
  {
    icon: HandHeart,
    title: "Seva",
    titleHi: "सेवा",
    desc: "Selfless service through annadaan, education and humanitarian aid.",
  },
  {
    icon: Music2,
    title: "Sadhana",
    titleHi: "साधना",
    desc: "Cultivating inner peace through meditation, bhajan and satsang.",
  },
];

export type EventItem = {
  month: string;
  day: string;
  year: string;
  title: string;
  location: string;
  tag: string;
  date: string;
};

export const EVENTS: EventItem[] = [
  {
    month: "JUL",
    day: "12",
    year: "2026",
    title: "Shri Hari Bhajan Sandhya",
    location: "Belsara, Prayagraj",
    tag: "Bhajan",
    date: "2026-07-12T18:00:00+05:30",
  },
  {
    month: "JUL",
    day: "25",
    year: "2026",
    title: "Bhagavat Katha — 7 Days",
    location: "Shri Hari Dham",
    tag: "Katha",
    date: "2026-07-25T09:00:00+05:30",
  },
  {
    month: "AUG",
    day: "09",
    year: "2026",
    title: "Mahayagna & Purnahuti",
    location: "Trust Premises",
    tag: "Yagna",
    date: "2026-08-09T07:00:00+05:30",
  },
  {
    month: "AUG",
    day: "21",
    year: "2026",
    title: "Satsang & Pravachan",
    location: "Online / Onsite",
    tag: "Satsang",
    date: "2026-08-21T18:30:00+05:30",
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "Attending satsang at Shri Hari Dham awakened a peace I had never known. The energy here is truly divine.",
    name: "Anjali Sharma",
    role: "Devotee, Prayagraj",
  },
  {
    quote:
      "Guruji's pravachans have transformed the way I see life. Every word carries the depth of the shastras.",
    name: "Ramesh Tiwari",
    role: "Devotee, Lucknow",
  },
  {
    quote:
      "The seva initiatives of the trust — annadaan and education — reflect real dharma in action, not just words.",
    name: "Priya Verma",
    role: "Volunteer, Delhi",
  },
  {
    quote:
      "A sacred sanctuary in the truest sense. My family now visits every month for the Bhagavat Katha.",
    name: "Suresh Pandey",
    role: "Devotee, Varanasi",
  },
];

export const BLOG_POSTS = [
  {
    title: "The Essence of Bhakti Yoga in Daily Life",
    excerpt:
      "How devotion, when woven into ordinary routines, becomes the simplest path to the divine — insights from Guruji's satsang.",
    category: "Spirituality",
    date: "2026-06-02",
    icon: Flame,
    variant: "saffron" as const,
  },
  {
    title: "Understanding Sanatan Dharma — Beyond Religion",
    excerpt:
      "Sanatan Dharma as an eternal way of living rather than a fixed doctrine — its roots in the Vedas and relevance today.",
    category: "Dharma",
    date: "2026-05-20",
    icon: Sun,
    variant: "gold" as const,
  },
  {
    title: "The Significance of Seva in Sanatan Tradition",
    excerpt:
      "Why selfless service is considered equal to worship, and how the trust's annadaan initiatives carry this forward.",
    category: "Seva",
    date: "2026-05-05",
    icon: HandHeart,
    variant: "maroon" as const,
  },
  {
    title: "Bhagavad Gita: Lessons on Steady Wisdom",
    excerpt:
      "A reflection on Sthitaprajna — the state of unwavering wisdom described by Lord Krishna to Arjuna.",
    category: "Scripture",
    date: "2026-04-18",
    icon: BookOpen,
    variant: "saffron" as const,
  },
  {
    title: "Why We Celebrate Yagna — Science and Spirit",
    excerpt:
      "Exploring the symbolic and environmental significance of the sacred fire ritual performed at Shri Hari Dham.",
    category: "Rituals",
    date: "2026-04-02",
    icon: Sparkles,
    variant: "gold" as const,
  },
  {
    title: "Satsang: The Company That Transforms",
    excerpt:
      "How gathering in the company of truth-seekers gently reshapes the mind — reflections from recent pravachans.",
    category: "Satsang",
    date: "2026-03-14",
    icon: Users,
    variant: "maroon" as const,
  },
];

export const NEWS = [
  {
    image: "/images/news/news-17.jpg",
    source: "युनाइटेड भारत",
    headline: "महामंडलेश्वर स्वामी विनयानंद गिरी जी महाराज ने कहा कन्यादान सबसे बड़ा पुण्य",
  },
  {
    image: "/images/news/news-01.jpg",
    source: "स्वतंत्र प्रभात",
    headline: "गंगा महोत्सव में 5 कन्याओं का सामूहिक विवाह सम्पन्न",
  },
  {
    image: "/images/news/news-02.jpg",
    source: "दैनिक समाचार पत्र, लखनऊ",
    headline: "श्री हरिधाम सनातन सेवा ट्रस्ट के तत्वावधान में पांच कन्याओं का सामूहिक विवाह सम्पन्न",
  },
  {
    image: "/images/news/news-03.jpg",
    source: "इलाहाबाद एक्सप्रेस",
    headline: "सामूहिक विवाह में पाँच निर्धन कन्याओं का वैदिक रीति-रिवाजों के सहित हुआ सम्पन्न",
  },
  {
    image: "/images/news/news-04.jpg",
    source: "दैनिक जागरण",
    headline: "निर्धन परिवार की पांच कन्याओं का कराया सामूहिक विवाह",
  },
  {
    image: "/images/news/news-05.jpg",
    source: "प्रयाग भारत",
    headline: "सामूहिक विवाह में पांच निर्धन कन्याओं का वैदिक रीति-रिवाजो के सहित हुआ संपन्न",
  },
  {
    image: "/images/news/news-06.jpg",
    source: "हिन्दुस्तान",
    headline: "कौंधियारा में गूंजी शहनाई, कन्याओं का हुआ विवाह",
  },
  {
    image: "/images/news/news-07.jpg",
    source: "परफेक्ट मिशन",
    headline: "गंगा महोत्सव में पांच निर्धन कन्याओं के हाथ हुए पीले",
  },
  {
    image: "/images/news/news-08.jpg",
    source: "अमर उजाला",
    headline: "सामूहिक विवाह में एक-दूजे के हुए पांच जोड़े",
  },
  {
    image: "/images/news/news-16.jpg",
    source: "आदर्श सत्यांकित खबरें",
    headline: "सेवा ही सच्चा धर्म है, और कन्यादान सबसे बड़ा पुण्य — महामंडलेश्वर विनयानंद गिरी",
  },
  {
    image: "/images/news/news-12.jpg",
    source: "रीडर्स मैसेंजर नेटवर्क",
    headline: "पीएम मोदी की अपील पर अखाड़ा परिषद का बड़ा फैसला — संत अब ट्रेन से करेंगे सफर",
  },
  {
    image: "/images/news/news-14.jpg",
    source: "ओजस्वी किरण",
    headline: "अखाड़ा परिषद ने प्रधानमंत्री मोदी की अपील का किया समर्थन, वाहनों का इस्तेमाल करेंगे कम",
  },
  {
    image: "/images/news/news-15.jpg",
    source: "लोकमित्र",
    headline: "अखाड़ा परिषद ने प्रधानमंत्री मोदी की अपील का किया समर्थन",
  },
  {
    image: "/images/news/news-10.jpg",
    source: "ओजस्वी किरण",
    headline: "वट सावित्री व्रत 16 को, शनि जयंती का शुभ संयोग — स्वामी विनयानन्द गिरी",
  },
  {
    image: "/images/news/news-11.jpg",
    source: "लोकमित्र ब्यूरो",
    headline: "वट सावित्री व्रत 16 को, शनि जयंती का शुभ संयोग",
  },
  {
    image: "/images/news/news-09.jpg",
    source: "स्थानीय समाचार पत्र",
    headline: "वट सावित्री व्रत 16 को, शनि जयंती का शुभ संयोग — स्वामी विनयानन्द गिरी",
  },
  {
    image: "/images/news/news-13.jpg",
    source: "लोकमित्र ब्यूरो",
    headline: "वट सावित्री व्रत 16 को, शनि जयंती का शुभ संयोग",
  },
];

export const EBOOKS = [
  {
    title: "Bhagavad Gita Saar",
    description: "A concise, devotional summary of the Bhagavad Gita's eighteen chapters for daily reading.",
    language: "Hindi",
    icon: BookOpen,
    variant: "saffron" as const,
  },
  {
    title: "Sanatan Dharma Parichay",
    description: "An introductory guide to the philosophy, values and practices of Sanatan Dharma.",
    language: "Hindi / English",
    icon: NotebookText,
    variant: "gold" as const,
  },
  {
    title: "Nitya Puja Vidhi",
    description: "A simple daily worship guide with mantras for home puja, compiled for devotees.",
    language: "Hindi",
    icon: Flame,
    variant: "maroon" as const,
  },
  {
    title: "Guruji's Pravachan Sangrah — Vol. 1",
    description: "A collection of transcribed pravachans by Mahamandaleshwar Vinayanand Giri Ji.",
    language: "Hindi",
    icon: Sparkles,
    variant: "saffron" as const,
  },
];
