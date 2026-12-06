import React from "react";
import { Sparkles, ArrowLeft, Play, CheckCircle2, Zap, Terminal, Code2, Shield, Award, MapPin } from "lucide-react";
import { coursesData as courses, initialUser } from "../data/mockData";

export const HomeHero: React.FC<{ setActiveTab: (tab: string) => void }> = ({ setActiveTab }) => {
  return (
    <div className="space-y-16 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 lg:pt-20 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {/* Glowing background shapes */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#808080]/30 rounded-full filter blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-[#FFFFFF]/20 rounded-full filter blur-[100px] pointer-events-none"></div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          <div className="lg:col-span-7 space-y-8 text-start">
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#808080]/30 border border-[#808080]/60 text-white text-xs sm:text-sm font-medium shadow-lg backdrop-blur-md">
              <Sparkles className="w-4 h-4 text-[#FFFFFF] animate-spin" style={{ animationDuration: "6s" }} />
              <span>انقلاب Vibe Coding؛ ساخت اپلیکیشن بدون درگیری با سینتکس</span>
              <span className="bg-[#FFFFFF] text-[#49108B] text-[10px] px-2 py-0.5 rounded-full font-bold">جدید</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-black text-white leading-[1.2] tracking-tight">
              بدون خطی کدنویسی، <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFFFFF] via-[#808080] to-[#808080]">
                محصول رویایی‌ات را خلق کن!
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-[#808080] leading-relaxed max-w-2xl">
              خسته از باگ‌های بی‌پایان و سینتکس‌های طاقت‌فرسا؟ در <strong className="text-white">باروین آکادمی</strong> یاد بگیر چطور با پرامپت‌نویسی دقیق و هوش مصنوعی، سریع‌ترین پروژه‌ها را برای رزومه و استارتاپ خودت بسازی. درست مثل <span className="text-[#FFFFFF] font-semibold">{initialUser.name}</span> عزیز از {initialUser.city}.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button
                onClick={() => setActiveTab("catalog")}
                className="px-8 py-4 rounded-2xl bg-[#FFFFFF] hover:bg-[#FFFFFF]/90 text-[#49108B] font-bold text-lg shadow-xl shadow-[#FFFFFF]/30 transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-3 cursor-pointer group"
              >
                <span>شروع یادگیری رایگان</span>
                <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
              </button>

              <button
                onClick={() => setActiveTab("sandbox")}
                className="px-8 py-4 rounded-2xl bg-[#808080]/40 hover:bg-[#808080]/60 text-white font-bold text-lg border border-[#808080] transition-all flex items-center justify-center gap-3 cursor-pointer"
              >
                <Terminal className="w-5 h-5 text-[#FFFFFF]" />
                <span>ورود به سندباکس ابری</span>
              </button>
            </div>

            {/* Quick stats */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#808080]/30 max-w-xl">
              <div>
                <div className="text-2xl sm:text-3xl font-black text-white">۱۰۰٪</div>
                <div className="text-xs text-[#808080]">بدون نیاز به پایتون یا جاوااسکریپت</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-[#FFFFFF]">۴.۹/۵</div>
                <div className="text-xs text-[#808080]">رضایت دانشجویان اصفهان و سراسر کشور</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-white">۱۰ برابر</div>
                <div className="text-xs text-[#808080]">سرعت بیشتر در ساخت محصول</div>
              </div>
            </div>
          </div>

          {/* Hero Image / Artwork Card */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-[#FFFFFF] to-[#808080] opacity-50 blur-xl"></div>
              <div className="relative rounded-3xl bg-[#49108B] border border-[#808080]/50 overflow-hidden shadow-2xl">
                <div className="relative h-72 sm:h-80 w-full overflow-hidden">
                  <img
                    src="/__l5e/assets-v1/98d8ffa5-5795-43d1-9483-36cf17ba7406/prototype-tech.jpg"
                    alt="باروین آکادمی - Vibe Coding"
                    className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#49108B] via-transparent to-transparent"></div>
                  
                  {/* Floating persona badge */}
                  <div className="absolute top-4 right-4 bg-[#49108B]/90 backdrop-blur-md px-4 py-2 rounded-xl border border-[#808080]/50 shadow-lg flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#FFFFFF] flex items-center justify-center font-bold text-[#49108B] text-sm">
                      آریا
                    </div>
                    <div>
                      <div className="text-xs text-white font-bold">دانشجوی اصفهان</div>
                      <div className="text-[10px] text-emerald-400 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                        <span>پیشرفت ۴۵٪ در دوره</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#808080]/40 text-[#49108B] border border-[#808080]/60">
                      پروژه فعال: پنل هوش مصنوعی
                    </span>
                    <span className="text-xs text-[#FFFFFF] font-bold">استاد: هوش مصنوعی باروین</span>
                  </div>

                  <h3 className="text-xl font-bold text-white">
                    ساخت کامل SaaS بدون یک خط کد سنتی
                  </h3>

                  <div className="space-y-2">
                    <div className="flex justify-between text-xs text-[#808080]">
                      <span>پیشرفت کلی یادگیری آریا</span>
                      <span className="font-bold text-white">۴۵٪</span>
                    </div>
                    <div className="w-full h-2.5 bg-[#808080]/30 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-[#808080] to-[#FFFFFF] rounded-full" style={{ width: "45%" }}></div>
                    </div>
                  </div>

                  <button
                    onClick={() => setActiveTab("dashboard")}
                    className="w-full py-3 rounded-xl bg-[#808080] hover:bg-[#808080]/80 text-white font-bold text-sm transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
                  >
                    <span>مشاهده جزئیات داشبورد آریا</span>
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Courses Teaser */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="text-[#FFFFFF] font-bold text-sm mb-2 flex items-center gap-2">
              <Zap className="w-4 h-4" />
              <span>کاتالوگ برگزیده</span>
            </div>
            <h2 className="text-3xl font-black text-white">پرفروش‌ترین دوره‌های Vibe Coding</h2>
          </div>
          <button
            onClick={() => setActiveTab("catalog")}
            className="text-[#808080] hover:text-white font-bold text-sm flex items-center gap-2 transition-colors self-start md:self-auto cursor-pointer"
          >
            <span>مشاهده همه دوره‌ها ({courses.length})</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {courses.slice(0, 3).map((course) => (
            <div
              key={course.id}
              className="bg-[#808080]/15 border border-[#808080]/40 rounded-3xl overflow-hidden hover:border-[#FFFFFF]/60 transition-all duration-300 flex flex-col group shadow-lg"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#49108B] via-transparent to-transparent"></div>
                <span className="absolute top-4 right-4 bg-[#49108B]/80 backdrop-blur-md text-white text-xs px-3 py-1 rounded-full border border-[#808080]/50 font-medium">
                  {course.category}
                </span>
                <span className="absolute top-4 left-4 bg-[#FFFFFF] text-[#49108B] text-xs px-3 py-1 rounded-full font-bold shadow-md">
                  {course.level}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-white group-hover:text-[#FFFFFF] transition-colors">
                    {course.title}
                  </h3>
                  <p className="text-sm text-[#808080] line-clamp-2 leading-relaxed">
                    {course.description}
                  </p>
                </div>

                <div className="space-y-4 pt-4 border-t border-[#808080]/30">
                  <div className="flex items-center justify-between text-xs text-[#808080]">
                    <span>استاد: {course.instructor}</span>
                    <span className="font-bold text-white">{course.duration}</span>
                  </div>

                  <button
                    onClick={() => setActiveTab("catalog")}
                    className="w-full py-3 rounded-xl bg-[#808080]/40 hover:bg-[#FFFFFF] hover:text-white text-white font-bold text-sm transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer border border-[#808080]"
                  >
                    <span>مشاهده سرفصل‌ها و شروع</span>
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Vibe Coding & Arya's Story */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-gradient-to-br from-[#808080]/20 via-[#49108B] to-[#FFFFFF]/15 border border-[#808080]/50 rounded-3xl p-8 sm:p-12 relative overflow-hidden shadow-2xl">
          <div className="absolute -left-20 -bottom-20 w-80 h-80 bg-[#FFFFFF]/10 rounded-full filter blur-[80px]"></div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFFFFF]/20 text-[#49108B] text-xs font-bold border border-[#FFFFFF]/40">
                <MapPin className="w-4 h-4" />
                <span>داستان موفقیت آریا (دانشجوی اصفهان)</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-black text-white leading-tight">
                چرا آریا و هزاران دانشجوی دیگر Vibe Coding را انتخاب کردند؟
              </h2>

              <p className="text-[#808080] leading-relaxed">
                آریا ۲۲ ساله در اصفهان درس می‌خواند. او می‌خواست برای رزومه‌اش چند پروژه خفن و مدرن بسازد، اما حوصله درگیری با خطاهای عجیب کامپایلر و سینتکس‌های پیچیده را نداشت. با باروین آکادمی، او یاد گرفت ایده‌هایش را با زبان طبیعی به هوش مصنوعی بگوید و در چند ساعت محصول کامل تحویل بگیرد.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-sm">تمرکز روی منطق محصول، نه یادگیری گرامر کد</h4>
                    <p className="text-xs text-[#808080]">شما طراح و کارگردان هستید؛ هوش مصنوعی کدها را می‌نویسد.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-sm">ساخت پورتفولیو و رزومه قدرتمند در کوتاه‌ترین زمان</h4>
                    <p className="text-xs text-[#808080]">پروژه‌های واقعی که بلافاصله قابل ارائه به کارفرما و سرمایه‌گذار است.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-sm">سندباکس ابری بدون نیاز به نصب هیچ ابزاری</h4>
                    <p className="text-xs text-[#808080]">همین الان در مرورگر گوشی یا لپ‌تاپ خود کد بزنید و خروجی بگیرید.</p>
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <button
                  onClick={() => setActiveTab("dashboard")}
                  className="px-6 py-3.5 rounded-xl bg-[#FFFFFF] hover:bg-[#FFFFFF]/90 text-[#49108B] font-bold text-sm transition-all shadow-lg shadow-[#FFFFFF]/30 flex items-center gap-2 cursor-pointer"
                >
                  <span>مشاهده داشبورد و پیشرفت آریا</span>
                  <ArrowLeft className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="bg-[#49108B]/90 border border-[#808080]/50 rounded-2xl p-6 space-y-6 shadow-2xl">
              <div className="flex items-center justify-between pb-4 border-b border-[#808080]/30">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#808080] to-[#FFFFFF] flex items-center justify-center text-white font-black text-lg">
                    آ
                  </div>
                  <div>
                    <div className="text-white font-bold">آریا (کاربر ویژه باروین)</div>
                    <div className="text-xs text-[#808080]">اصفهان، ایران • اشتراک فعال نقره‌ای</div>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold border border-emerald-500/30">
                  فعال در پلتفرم
                </span>
              </div>

              <div className="space-y-4">
                <div className="bg-[#808080]/20 p-4 rounded-xl border border-[#808080]/40 space-y-2">
                  <div className="text-xs text-[#808080]">دوره در حال یادگیری:</div>
                  <div className="text-white font-bold text-sm">وایب کدینگ پیشرفته: ساخت SaaS با هوش مصنوعی</div>
                  <div className="flex justify-between text-xs pt-2">
                    <span className="text-[#808080]">پیشرفت فعلی:</span>
                    <span className="text-[#FFFFFF] font-black">۴۵٪</span>
                  </div>
                  <div className="w-full h-2 bg-[#49108B] rounded-full overflow-hidden">
                    <div className="h-full bg-[#FFFFFF] rounded-full" style={{ width: "45%" }}></div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-[#808080]/15 p-4 rounded-xl border border-[#808080]/30 text-center">
                    <div className="text-2xl font-black text-white">۱۲ روز</div>
                    <div className="text-xs text-[#808080] mt-1">استریکس یادگیری مداوم</div>
                  </div>
                  <div className="bg-[#808080]/15 p-4 rounded-xl border border-[#808080]/30 text-center">
                    <div className="text-2xl font-black text-[#FFFFFF]">۴ پروژه</div>
                    <div className="text-xs text-[#808080] mt-1">ساخته شده در سندباکس</div>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setActiveTab("player")}
                className="w-full py-3 rounded-xl bg-[#808080] hover:bg-[#808080]/80 text-white font-bold text-sm transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <Play className="w-4 h-4 fill-white" />
                <span>ادامه درس فعلی آریا (درس ۳)</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
