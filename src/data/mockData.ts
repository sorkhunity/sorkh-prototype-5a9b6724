export const brandTokens = {
  dominantBg: "#120B2E",    // 60% - Deep space background
  secondaryCard: "#7928CA", // 30% - Cards, secondary surfaces, nav
  accentCta: "#FF007A",     // 10% - Primary buttons, badges, highlights
  textLight: "#FF007A",
  textMuted: "#7928CA",
  borderCol: "#7928CA"
};

export interface Course {
  id: string;
  title: string;
  slug: string;
  description: string;
  category: string;
  level: string;
  duration: string;
  lessonsCount: number;
  instructor: string;
  image: string;
  progress: number;
  featured?: boolean;
}

export interface Lesson {
  id: string;
  courseId: string;
  title: string;
  duration: string;
  videoUrl: string;
  completed: boolean;
  checklist: { id: string; text: string; done: boolean }[];
  summary: string;
}

export interface UserProfile {
  name: string;
  age: number;
  city: string;
  role: string;
  streakDays: number;
  completedCoursesCount: number;
  totalXp: number;
  avatar: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  priceToman: number;
  priceLabel: string;
  popular?: boolean;
  features: string[];
  color: string;
}

export const initialUser: UserProfile = {
  name: "آریا",
  age: 22,
  city: "اصفهان",
  role: "دانشجو و طراح محصول بدون کد",
  streakDays: 7,
  completedCoursesCount: 2,
  totalXp: 1420,
  avatar: "/__l5e/assets-v1/98d8ffa5-5795-43d1-9483-36cf17ba7406/prototype-tech.jpg"
};

export const coursesData: Course[] = [
  {
    id: "c1",
    title: "مسترکلاس وایب کدینگ (Vibe Coding) با هوش مصنوعی",
    slug: "vibe-coding-masterclass",
    description: "ساخت اپلیکیشن‌های فول‌استک مدرن فقط با پرامپت‌نویسی دقیق و ابزارهای هوش مصنوعی بدون درگیر شدن با سینتکس‌های پیچیده.",
    category: "هوش مصنوعی و نوکد",
    level: "مقدماتی تا پیشرفته",
    duration: "۸ ساعت",
    lessonsCount: 12,
    instructor: "هوش مصنوعی باروین (AI Mentor)",
    image: "/__l5e/assets-v1/98d8ffa5-5795-43d1-9483-36cf17ba7406/prototype-tech.jpg",
    progress: 45,
    featured: true
  },
  {
    id: "c2",
    title: "ساخت داشبوردهای مالی و استارتاپی بدون کد",
    slug: "no-code-financial-dashboards",
    description: "طراحی و توسعه داشبوردهای تحلیلی حرفه‌ای با اتصال به دیتابیس‌های ابری و ساختار ویبی.",
    category: "توسعه کسب‌وکار",
    level: "متوسط",
    duration: "۵ ساعت",
    lessonsCount: 8,
    instructor: "دکتر سارا مهدوی",
    image: "/__l5e/assets-v1/1976ccb6-1d2e-4dd1-8031-88f332e16f8a/prototype-finance.jpg",
    progress: 10,
    featured: true
  },
  {
    id: "c3",
    title: "اتوماسیون هوشمند و ایجنت‌های چت‌بات بدون کد",
    slug: "ai-agents-automation",
    description: "پیاده‌سازی ایجنت‌های خودکار برای پاسخگویی به مشتریان و مدیریت تسک‌ها با پرامپت‌های پیشرفته.",
    category: "هوش مصنوعی",
    level: "پیشرفته",
    duration: "۶ ساعت",
    lessonsCount: 10,
    instructor: "آراد رادمنش",
    image: "/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg",
    progress: 0
  }
];

export const lessonsData: Lesson[] = [
  {
    id: "l1",
    courseId: "c1",
    title: "مفهوم Vibe Coding و فلسفه حذف سینتکس‌های سخت",
    duration: "۱۵ دقیقه",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    completed: true,
    checklist: [
      { id: "cl1", text: "درک تفاوت برنامه‌نویسی سنتی با وایب کدینگ", done: true },
      { id: "cl2", text: "نصب و راه‌اندازی دستیار هوش مصنوعی در محیط ابری", done: true }
    ],
    summary: "در این درس یاد می‌گیریم چطور بدون نوشتن خط به خط کدهای جاوااسکریپت یا پایتون، با دستورات زبانی منظومه‌ساری کنیم."
  },
  {
    id: "l2",
    courseId: "c1",
    title: "طراحی پرامپت‌های ساختاریافته برای تولید کامپوننت",
    duration: "۲۲ دقیقه",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    completed: true,
    checklist: [
      { id: "cl3", text: "فرمول نوشتن پرامپت چهار مرحله‌ای (نقش، زمینه، وظیفه، خروجی)", done: true },
      { id: "cl4", text: "ساخت اولین کارت محصول واکنش‌گرا با یک پرامپت", done: true }
    ],
    summary: "آشنایی با مهندسی پرامپت پیشرفته ویژه توسعه‌دهندگان نوکد و طراحان محصول."
  },
  {
    id: "l3",
    courseId: "c1",
    title: "اتصال دیتابیس ابری و مدیریت State بدون کد",
    duration: "۳۰ دقیقه",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    completed: false,
    checklist: [
      { id: "cl5", text: "ایجاد جداول داده با فرمت JSON و ساختار ابری", done: false },
      { id: "cl6", text: "برقراری ارتباط دوطرفه بین فرم ثبت‌نام و دیتابیس", done: false }
    ],
    summary: "چگونه دیتابیس‌های امن را با راهنمایی هوش مصنوعی به اپلیکیشن خود متصل کنیم."
  },
  {
    id: "l4",
    courseId: "c1",
    title: "دیپلوی آنی و ارائه محصول به دنیا",
    duration: "۱۸ دقیقه",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    completed: false,
    checklist: [
      { id: "cl7", text: "آماده‌سازی پروژه برای انتشار روی بستر ابری", done: false },
      { id: "cl8", text: "اشتراک‌گذاری لینک محصول در رزومه و شبکه‌های اجتماعی", done: false }
    ],
    summary: "مراحل نهایی انتشار و تست کارایی نرم‌افزار ساخته‌شده."
  }
];

export const pricingPlans: PricingPlan[] = [
  {
    id: "bronze",
    name: "پلن برنزی",
    priceToman: 1000000,
    priceLabel: "۱,۰۰۰,۰۰۰ تومان",
    popular: false,
    features: [
      "دسترسی کامل به دوره‌های مقدماتی وایب کدینگ",
      "گواهی پایان دوره رسمی باروین",
      "دسترسی به سندباکس تمرینی ابری محدود",
      "پشتیبانی انجمن کاربران"
    ],
    color: "#7928CA"
  },
  {
    id: "silver",
    name: "پلن نقره‌ای",
    priceToman: 2000000,
    priceLabel: "۲,۰۰0,۰۰۰ تومان",
    popular: true,
    features: [
      "دسترسی به تمام دوره‌های فعلی و آینده",
      "سندباکس ابری نامحدود با هوش مصنوعی اختصاصی",
      "بررسی پروژه‌ها توسط منتورهای ارشد",
      "عضویت در گروه ویژه کارآموزان اصفهان و سراسر کشور"
    ],
    color: "#FF007A"
  },
  {
    id: "gold",
    name: "پلن طلایی VIP",
    priceToman: 2500000,
    priceLabel: "۲,۵۰۰,۰۰۰ تومان",
    popular: false,
    features: [
      "تمام امکانات پلن نقره‌ای بدون محدودیت",
      "جلسات مشاوره و رفع اشکال خصوصی هفتگی با اساتید",
      "معرفی مستقیم به استارتاپ‌ها برای جذب پروژه و کارآموزی",
      "تضمین یادگیری ساخت ۳ محصول واقعی برای رزومه"
    ],
    color: "#7928CA"
  }
];
