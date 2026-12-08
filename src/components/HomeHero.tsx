import React from "react";
import { Sparkles, ArrowLeft, Play, CheckCircle2, Zap, Terminal, Code2, Shield, Award, MapPin } from "lucide-react";
import { coursesData as courses, initialUser } from "../data/mockData";

export const HomeHero: React.FC<{ setActiveTab: (tab: string) => void }> = ({ setActiveTab }) => {
  return (
    <div className="space-y-16 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 lg:pt-20 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {/* Glowing background shapes */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#7928CA]/30 rounded-full filter blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-[#FF007A]/20 rounded-full filter blur-[100px] pointer-events-none"></div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          <div className="lg:col-span-7 space-y-8 text-start">
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#7928CA]/30 border border-[#7928CA]/60 text-white text-xs sm:text-sm font-medium shadow-lg backdrop-blur-md">
              <Sparkles className="w-4 h-4 text-[#FF007A] animate-spin" style={{ animationDuration: "6s" }} />
              <span>انقلاب Vibe Coding؛ ساخت اپلیکیشن بدون درگیری با سینتکس</span>
              <span className="bg-[#FF007A] text-white text-[10px] px-2 py-0.5 rounded-full font-bold">جدید</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-black text-white leading-[1.2] tracking-tight">
              بدون خطی کدنویسی، <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF007A] via-[#7928CA] to-[#7928CA]">
                محصول رویایی‌ات را خلق کن!
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-[#7928CA] leading-relaxed max-w-2xl">
              خسته از باگ‌های بی‌پایان و سینتکس‌های طاقت‌فرسا؟ در <strong className="text-white">باروین آکادمی</strong> یاد بگیر چطور با پرامپت‌نویسی دقیق و هوش مصنوعی، سریع‌ترین پروژه‌ها را برای رزومه و استارتاپ خودت بسازی. درست مثل <span className="text-[#FF007A] font-semibold">{initialUser.name}</span> عزیز از {initialUser.city}.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button
                onClick={() => setActiveTab("catalog")}
                className="px-8 py-4 rounded-2xl bg-[#FF007A] hover:bg-[#FF007A]/90 text-white font-bold text-lg shadow-xl shadow-[#FF007A]/30 transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-3 cursor-pointer group"
              >
                <span>شروع یادگیری رایگان</span>
                <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
              </button>

              <button
                onClick={() => setActiveTab("sandbox")}
                className="px-8 py-4 rounded-2xl bg-[#7928CA]/40 hover:bg-[#7928CA]/60 text-white font-bold text-lg border border-[#7928CA] transition-all flex items-center justify-center gap-3 cursor-pointer"
              >
                <Terminal className="w-5 h-5 text-[#FF007A]" />
                <span>ورود به سندباکس ابری</span>
              </button>
            </div>

            {/* Quick stats */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#7928CA]/30 max-w-xl">
              <div>
                <div className="text-2xl sm:text-3xl font-black text-white">۱۰۰٪</div>
                <div className="text-xs text-[#7928CA]">بدون نیاز به پایتون یا جاوااسکریپت</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-[#FF007A]">۴.۹/۵</div>
                <div className="text-xs text-[#7928CA]">رضایت دانشجویان اصفهان و سراسر کشور</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-white">۱۰ برابر</div>
                <div className="text-xs text-[#7928CA]">سرعت بیشتر در ساخت محصول</div>
              </div>
            </div>
          </div>

          {/* Hero Image / Artwork Card */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-[#FF007A] to-[#7928CA] opacity-50 blur-xl"></div>
              <div className="relative rounded-3xl bg-[#120B2E] border border-[#7928CA]/50 overflow-hidden shadow-2xl">
                <div className="relative h-72 sm:h-80 w-full overflow-hidden">
                  <img
                    src="/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg"
                    alt="باروین آکادمی - Vibe Coding"
                    className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#120B2E] via-transparent to-transparent"></div>
                  
                  {/* Floating persona badge */}
                  <div className="absolute top-4 right-4 bg-[#120B2E]/90 backdrop-blur-md px-4 py-2 rounded-xl border border-[#7928CA]/50 shadow-lg flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#FF007A] flex items-center justify-center font-bold text-white text-sm">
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
                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#7928CA]/40 text-[#120B2E] border border-[#7928CA]/60">
                      پروژه فعال: پنل هوش مصنوعی
                    </span>
                    <span className="text-xs text-[#FF007A] font-bold">استاد: هوش مصنوعی باروین</span>
                  </div>

                  <h3 className="text-xl font-bold text-white">
                    ساخت کامل SaaS بدون یک خط کد سنتی
                  </h3>

                  <div className="space-y-2">
                    <div className="flex justify-between text-xs text-[#7928CA]">
                      <span>پیشرفت کلی یادگیری آریا</span>
                      <span className="font-bold text-white">۴۵٪</span>
                    </div>
                    <div className="w-full h-2.5 bg-[#7928CA]/30 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-[#7928CA] to-[#FF007A] rounded-full" style={{ width: "45%" }}></div>
                    </div>
                  </div>

                  <button
                    onClick={() => setActiveTab("dashboard")}
                    className="w-full py-3 rounded-xl bg-[#7928CA] hover:bg-[#7928CA]/80 text-white font-bold text-sm transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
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
            <div className="text-[#FF007A] font-bold text-sm mb-2 flex items-center gap-2">
              <Zap className="w-4 h-4" />
              <span>کاتالوگ برگزیده</span>
            </div>
            <h2 className="text-3xl font-black text-white">پرفروش‌ترین دوره‌های Vibe Coding</h2>
          </div>
          <button
            onClick={() => setActiveTab("catalog")}
            className="text-[#7928CA] hover:text-white font-bold text-sm flex items-center gap-2 transition-colors self-start md:self-auto cursor-pointer"
          >
            <span>مشاهده همه دوره‌ها ({courses.length})</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {courses.slice(0, 3).map((course) => (
            <div
              key={course.id}
              className="bg-[#7928CA]/15 border border-[#7928CA]/40 rounded-3xl overflow-hidden hover:border-[#FF007A]/60 transition-all duration-300 flex flex-col group shadow-lg"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#120B2E] via-transparent to-transparent"></div>
                <span className="absolute top-4 right-4 bg-[#120B2E]/80 backdrop-blur-md text-white text-xs px-3 py-1 rounded-full border border-[#7928CA]/50 font-medium">
                  {course.category}
                </span>
                <span className="absolute top-4 left-4 bg-[#FF007A] text-white text-xs px-3 py-1 rounded-full font-bold shadow-md">
                  {course.level}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-white group-hover:text-[#FF007A] transition-colors">
                    {course.title}
                  </h3>
                  <p className="text-sm text-[#7928CA] line-clamp-2 leading-relaxed">
                    {course.description}
                  </p>
                </div>

                <div className="space-y-4 pt-4 border-t border-[#7928CA]/30">
                  <div className="flex items-center justify-between text-xs text-[#7928CA]">
                    <span>استاد: {course.instructor}</span>
                    <span className="font-bold text-white">{course.duration}</span>
                  </div>

                  <button
                    onClick={() => setActiveTab("catalog")}
                    className="w-full py-3 rounded-xl bg-[#7928CA]/40 hover:bg-[#FF007A] hover:text-white text-white font-bold text-sm transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer border border-[#7928CA]"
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
        <div className="bg-gradient-to-br from-[#7928CA]/20 via-[#120B2E] to-[#FF007A]/15 border border-[#7928CA]/50 rounded-3xl p-8 sm:p-12 relative overflow-hidden shadow-2xl">
          <div className="absolute -left-20 -bottom-20 w-80 h-80 bg-[#FF007A]/10 rounded-full filter blur-[80px]"></div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FF007A]/20 text-[#120B2E] text-xs font-bold border border-[#FF007A]/40">
                <MapPin className="w-4 h-4" />
                <span>داستان موفقیت آریا (دانشجوی اصفهان)</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-black text-white leading-tight">
                چرا آریا و هزاران دانشجوی دیگر Vibe Coding را انتخاب کردند؟
              </h2>

              <p className="text-[#7928CA] leading-relaxed">
                آریا ۲۲ ساله در اصفهان درس می‌خواند. او می‌خواست برای رزومه‌اش چند پروژه خفن و مدرن بسازد، اما حوصله درگیری با خطاهای عجیب کامپایلر و سینتکس‌های پیچیده را نداشت. با باروین آکادمی، او یاد گرفت ایده‌هایش را با زبان طبیعی به هوش مصنوعی بگوید و در چند ساعت محصول کامل تحویل بگیرد.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-sm">تمرکز روی منطق محصول، نه یادگیری گرامر کد</h4>
                    <p className="text-xs text-[#7928CA]">شما طراح و کارگردان هستید؛ هوش مصنوعی کدها را می‌نویسد.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-sm">ساخت پورتفولیو و رزومه قدرتمند در کوتاه‌ترین زمان</h4>
                    <p className="text-xs text-[#7928CA]">پروژه‌های واقعی که بلافاصله قابل ارائه به کارفرما و سرمایه‌گذار است.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-sm">سندباکس ابری بدون نیاز به نصب هیچ ابزاری</h4>
                    <p className="text-xs text-[#7928CA]">همین الان در مرورگر گوشی یا لپ‌تاپ خود کد بزنید و خروجی بگیرید.</p>
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <button
                  onClick={() => setActiveTab("dashboard")}
                  className="px-6 py-3.5 rounded-xl bg-[#FF007A] hover:bg-[#FF007A]/90 text-white font-bold text-sm transition-all shadow-lg shadow-[#FF007A]/30 flex items-center gap-2 cursor-pointer"
                >
                  <span>مشاهده داشبورد و پیشرفت آریا</span>
                  <ArrowLeft className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="bg-[#120B2E]/90 border border-[#7928CA]/50 rounded-2xl p-6 space-y-6 shadow-2xl">
              <div className="flex items-center justify-between pb-4 border-b border-[#7928CA]/30">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#7928CA] to-[#FF007A] flex items-center justify-center text-white font-black text-lg">
                    آ
                  </div>
                  <div>
                    <div className="text-white font-bold">آریا (کاربر ویژه باروین)</div>
                    <div className="text-xs text-[#7928CA]">اصفهان، ایران • اشتراک فعال نقره‌ای</div>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold border border-emerald-500/30">
                  فعال در پلتفرم
                </span>
              </div>

              <div className="space-y-4">
                <div className="bg-[#7928CA]/20 p-4 rounded-xl border border-[#7928CA]/40 space-y-2">
                  <div className="text-xs text-[#7928CA]">دوره در حال یادگیری:</div>
                  <div className="text-white font-bold text-sm">وایب کدینگ پیشرفته: ساخت SaaS با هوش مصنوعی</div>
                  <div className="flex justify-between text-xs pt-2">
                    <span className="text-[#7928CA]">پیشرفت فعلی:</span>
                    <span className="text-[#FF007A] font-black">۴۵٪</span>
                  </div>
                  <div className="w-full h-2 bg-[#120B2E] rounded-full overflow-hidden">
                    <div className="h-full bg-[#FF007A] rounded-full" style={{ width: "45%" }}></div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-[#7928CA]/15 p-4 rounded-xl border border-[#7928CA]/30 text-center">
                    <div className="text-2xl font-black text-white">۱۲ روز</div>
                    <div className="text-xs text-[#7928CA] mt-1">استریکس یادگیری مداوم</div>
                  </div>
                  <div className="bg-[#7928CA]/15 p-4 rounded-xl border border-[#7928CA]/30 text-center">
                    <div className="text-2xl font-black text-[#FF007A]">۴ پروژه</div>
                    <div className="text-xs text-[#7928CA] mt-1">ساخته شده در سندباکس</div>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setActiveTab("player")}
                className="w-full py-3 rounded-xl bg-[#7928CA] hover:bg-[#7928CA]/80 text-white font-bold text-sm transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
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
