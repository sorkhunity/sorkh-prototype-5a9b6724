export interface Course {
  id: string;
  title: string;
  category: "ai_nocode" | "business" | "ai_advanced";
  duration: string;
  lessonsCount: number;
  instructor: string;
  image: string;
  progress: number;
  description: string;
  featured?: boolean;
}

export interface Lesson {
  id: string;
  courseId: string;
  title: string;
  duration: string;
  completed: boolean;
  videoUrl: string;
  summary: string;
  keyTakeaways: string[];
}

export interface UserProfile {
  name: string;
  role: string;
  city: string;
  avatar: string;
  streakDays: number;
  xpPoints: number;
  completedLessonsCount: number;
  activeProjects: number;
}

export interface PricingPlan {
  id: string;
  name: string;
  priceMonthly: string;
  priceAnnual: string;
  popular?: boolean;
  description: string;
  features: string[];
}

export const initialUser: UserProfile = {
  name: "آریا کریمی",
  role: "طراح محصول و مشتاق هوش مصنوعی",
  city: "اصفهان",
  avatar: "/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg",
  streakDays: 14,
  xpPoints: 2450,
  completedLessonsCount: 18,
  activeProjects: 3,
};

export const coursesData: Course[] = [
  {
    id: "c1",
    title: "مسترکلاس ساخت اپلیکیشن با هوش مصنوعی و وایب‌کدینگ",
    category: "ai_nocode",
    duration: "۴ ساعت و ۳۰ دقیقه",
    lessonsCount: 12,
    instructor: "دکتر سهراب باروین",
    image: "/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg",
    progress: 75,
    description: "یاد بگیرید چگونه با پرامپت‌نویسی پیشرفته و ابزارهای بدون کد، برنامه‌های فول‌استک تمام‌عیار بسازید بدون اینکه خطی کد بنویسید.",
    featured: true,
  },
  {
    id: "c2",
    title: "مهندسی پرامپت و اتوماسیون هوشمند کسب‌وکار",
    category: "ai_advanced",
    duration: "۳ ساعت",
    lessonsCount: 8,
    instructor: "نیما رضایی",
    image: "/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg",
    progress: 30,
    description: "تکنیک‌های حرفه‌ای ساخت ایجنت‌های هوش مصنوعی، خودکارسازی بازاریابی و تحلیل داده‌های مالی با مدل‌های زبانی بزرگ.",
    featured: true,
  },
  {
    id: "c3",
    title: "استارتاپ ناب با هوش مصنوعی و وایب‌کدینگ",
    category: "business",
    duration: "۵ ساعت",
    lessonsCount: 15,
    instructor: "سارا مهدوی",
    image: "/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg",
    progress: 0,
    description: "از ایده تا جذب سرمایه: چگونه با ابزارهای No-Code و AI محصول خود را در کمتر از دو هفته اعتبارسنجی و لانچ کنید.",
    featured: false,
  },
  {
    id: "c4",
    title: "طراحی UI/UX با الهام از هوش مصنوعی و طراحی مدرن",
    category: "ai_nocode",
    duration: "۳ ساعت و ۱۵ دقیقه",
    lessonsCount: 10,
    instructor: "آرمان صادقی",
    image: "/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg",
    progress: 0,
    description: "آشنایی با اصول روانشناسی رنگ‌ها، دیزاین‌سیستم‌های تاریک (Dark Mode) و بهینه‌سازی تجربه‌کاربری با کمک ابزارهای مولد.",
    featured: false,
  }
];

export const lessonsData: Lesson[] = [
  {
    id: "l1",
    courseId: "c1",
    title: "مقدمه بر وایب‌کدینگ و فلسفه هوش مصنوعی مولد",
    duration: "۱۸ دقیقه",
    completed: true,
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    summary: "در این درس یاد می‌گیرید که چگونه زبان طبیعی انسان جایگزین کدهای پیچیده می‌شود و نقش شما از برنامه‌نویس به کارگردان محصول تغییر می‌کند.",
    keyTakeaways: [
      "آشنایی با مفهوم Vibe Coding و سرعت توسعه x10",
      "شناخت قابلیت‌های مدل‌های زبانی در تولید ساختار اپلیکیشن",
      "تنظیم ذهنیت برای حل مسئله بدون نیاز به نحو دستوری (Syntax)"
    ]
  },
  {
    id: "l2",
    courseId: "c1",
    title: "ساختاردهی پرامپت‌های چندمرحله‌ای برای کامپوننت‌های واکنش‌گرا",
    duration: "۲۵ دقیقه",
    completed: true,
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    summary: "چگونه به هوش مصنوعی دستور دهیم دقیقاً آنچه را که در ذهن داریم با پالت رنگی و استانداردهای واکنش‌گرا پیاده‌سازی کند.",
    keyTakeaways: [
      "اصول نوشتن پرامپت‌های متنی ساختاریافته (Context + Task + Output)",
      "تعیین دیزاین‌سیستم، پالت رنگ و فونت در پرامپت اولیه",
      "مدیریت خطاهای رایج تولید کد توسط هوش مصنوعی"
    ]
  },
  {
    id: "l3",
    courseId: "c1",
    title: "اتصال پایگاه داده ابری و مدیریت ایجنت‌ها در سندباکس",
    duration: "۳۲ دقیقه",
    completed: false,
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    summary: "پیاده‌سازی پایگاه داده بومی، ذخیره‌سازی اطلاعات کاربران و تست تعاملات بلادرنگ بدون نیاز به تنظیم سرورهای پیچیده.",
    keyTakeaways: [
      "کار با دیتابیس ابری داخلی برای اپلیکیشن‌های وب",
      "مدیریت توکن‌ها و درخواست‌های ایجنت‌های هوش مصنوعی",
      "تست و عیب‌یابی آنی در محیط سندباکس"
    ]
  }
];

export const pricingPlans: PricingPlan[] = [
  {
    id: "starter",
    name: "پلن پایه وایب",
    priceMonthly: "۲۹۰,۰۰۰",
    priceAnnual: "۲,۴۰۰,۰۰۰",
    popular: false,
    description: "مناسب برای دانشجویان و علاقه‌مندان شروع یادگیری هوش مصنوعی و وایب‌کدینگ.",
    features: [
      "دسترسی به کاتالوگ دوره‌های مقدماتی",
      "۵۰ درخواست رایگان سندباکس هوش مصنوعی",
      "عضویت در انجمن خصوصی دانشجویان",
      "پشتیبانی تیکتی"
    ]
  },
  {
    id: "pro",
    name: "پلن حرفه‌ای سازنده",
    priceMonthly: "۶۹۰,۰۰۰",
    priceAnnual: "۵,۹۰۰,۰۰۰",
    popular: true,
    description: "مناسب برای طراحان، فریلنسرها و استارتاپ‌هایی که می‌خواهند سریع محصول بسازند.",
    features: [
      "دسترسی کامل به تمام دوره‌ها و مسترکلاس‌ها",
      "درخواست نامحدود در سندباکس ابری هوش مصنوعی",
      "گواهینامه معتبر پایان دوره باروین",
      "پشتیبانی اختصاصی و جلسات پرسش و پاسخ هفتگی",
      "دسترسی زودهنگام به ماژول‌های پیشرفته"
    ]
  },
  {
    id: "enterprise",
    name: "پلن تیم‌ها و سازمان‌ها",
    priceMonthly: "۱,۸۹۰,۰۰۰",
    priceAnnual: "۱۵,۹۰۰,۰۰۰",
    popular: false,
    description: "ویژه شرکت‌ها و تیم‌های محصول که به دنبال ارتقای مهارت تیم خود هستند.",
    features: [
      "اکانت اختصاصی گروهی با داشبورد مدیریتی",
      "پروژه‌های اختصاصی سفارشی‌سازی شده",
      "مشاوره مستقیم با دکتر سهراب باروین",
      "گواهینامه سازمانی و تضمین مهارت"
    ]
  }
];

export interface N8nWorkflow {
  id: string;
  name: string;
  triggerEvent: "user_signup" | "course_enroll" | "subscription_purchase" | "sandbox_execute";
  triggerLabel: string;
  status: "active" | "paused" | "testing";
  executionsCount: number;
  lastRun: string;
  description: string;
  targetWebhookNode: string;
}

export const initialN8nWorkflows: N8nWorkflow[] = [
  {
    id: "wf-1",
    name: "خوش‌آمدگویی و صدور دسترسی ثبت‌نام",
    triggerEvent: "user_signup",
    triggerLabel: "ثبت‌نام کاربر جدید",
    status: "active",
    executionsCount: 1420,
    lastRun: "۲ دقیقه پیش",
    description: "ارسال ایمیل و پیامک خوش‌آمدگویی، تخصیص توکن‌های رایگان سندباکس و ثبت در CRM داخلی.",
    targetWebhookNode: "Webhook -> SendGrid -> Telegram Bot"
  },
  {
    id: "wf-2",
    name: "تکمیل ثبت‌نام و فعال‌سازی دوره",
    triggerEvent: "course_enroll",
    triggerLabel: "شروع دوره جدید",
    status: "active",
    executionsCount: 890,
    lastRun: "۱۵ دقیقه پیش",
    description: "ایجاد کانال اختصاصی یادگیری، ارسال پکیج تمرینی و یادآور استریکس روزانه.",
    targetWebhookNode: "Webhook -> Airtable -> Discord Notification"
  },
  {
    id: "wf-3",
    name: "پردازش پرداخت و ارتقای پلن اشتراک",
    triggerEvent: "subscription_purchase",
    triggerLabel: "خرید یا ارتقای اشتراک",
    status: "active",
    executionsCount: 312,
    lastRun: "۱ ساعت پیش",
    description: "صدور فاکتور رسمی، باز کردن دسترسی کامل به مسترکلاس‌ها و به‌روزرسانی وضعیت حساب کاربر.",
    targetWebhookNode: "Webhook -> Stripe/Zarinpal -> DB Update"
  },
  {
    id: "wf-4",
    name: "اتوماسیون اجرای پرامپت سندباکس ابری",
    triggerEvent: "sandbox_execute",
    triggerLabel: "اجرای کد هوش مصنوعی",
    status: "testing",
    executionsCount: 4560,
    lastRun: "چند لحظه پیش",
    description: "بررسی امنیت کد تولیدی، بهینه‌سازی توکن‌های مصرفی و گزارش‌دهی خودکار به پنل مربی.",
    targetWebhookNode: "Webhook -> OpenAI Proxy -> Logger"
  }
];
