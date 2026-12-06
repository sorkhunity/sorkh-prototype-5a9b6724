import React from "react";
import { 
  Sparkles, Flame, Award, BookOpen, CheckCircle2, PlayCircle, 
  MapPin, User, ChevronLeft, ArrowRight, Zap, Target, BarChart2 
} from "lucide-react";
import { initialUser, coursesData, Course } from "../data/mockData";

interface DashboardProps {
  setActiveTab: (tab: string) => void;
  onSelectCourse: (course: Course) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ setActiveTab, onSelectCourse }) => {
  const user = initialUser;
  const activeCourse = coursesData.find(c => c.id === "c1") || coursesData[0];

  return (
    <div className="space-y-8 animate-fadeIn pb-16">
      {/* Welcome Banner */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#808080]/40 via-[#49108B] to-[#FFFFFF]/20 border border-[#808080]/50 p-6 sm:p-10 shadow-2xl">
        <div className="absolute top-0 left-0 w-96 h-96 bg-[#808080]/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="relative">
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border-2 border-[#FFFFFF] shadow-xl bg-[#49108B]">
                <img 
                  src={user.avatar} 
                  alt={user.name} 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-2 -right-2 bg-[#FFFFFF] text-[#49108B] p-1 rounded-full text-xs shadow-lg flex items-center justify-center">
                <Sparkles className="w-4 h-4" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="bg-[#808080]/50 text-[#49108B] text-xs font-bold px-3 py-1 rounded-full border border-[#808080]">
                  {user.role}
                </span>
                <span className="text-xs text-[#808080] flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#FFFFFF]" />
                  {user.city}، ایران
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-white">
                سلام، {user.name} عزیز! خوش برگشتی 👋
              </h1>
              <p className="text-sm text-[#808080] mt-1">
                امروز آماده‌ایم بدون نوشتن کدهای پیچیده، پروژه بعدی وایب‌کدینگ رو جلو ببریم.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button 
              onClick={() => { onSelectCourse?.(activeCourse); setActiveTab?.("player"); }}
              className="bg-[#FFFFFF] hover:bg-[#FFFFFF]/90 text-[#49108B] font-bold px-6 py-3 rounded-xl shadow-lg shadow-[#FFFFFF]/30 flex items-center gap-2 transition-all hover:scale-105"
            >
              <PlayCircle className="w-5 h-5" />
              <span>ادامه یادگیری (درس فعلی)</span>
            </button>
            <button 
              onClick={() => setActiveTab?.("sandbox")}
              className="bg-[#808080]/60 hover:bg-[#808080] text-white font-medium px-5 py-3 rounded-xl border border-[#808080] flex items-center gap-2 transition-all"
            >
              <Zap className="w-5 h-5 text-amber-300" />
              <span>سندباکس ابری</span>
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
        <div className="bg-[#49108B]/80 backdrop-blur border border-[#808080]/30 rounded-2xl p-5 shadow-lg">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs text-[#808080]">استریکس یادگیری</span>
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Flame className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-white">{user.streakDays} روز</div>
          <p className="text-xs text-amber-400 mt-1 flex items-center gap-1 font-medium">
            <span>🔥 ریتم عالی یادگیری مداوم</span>
          </p>
        </div>

        <div className="bg-[#49108B]/80 backdrop-blur border border-[#808080]/30 rounded-2xl p-5 shadow-lg">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs text-[#808080]">دوره‌های تکمیل‌شده</span>
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <CheckCircle2 className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-white">{user.completedCoursesCount} دوره</div>
          <p className="text-xs text-emerald-400 mt-1 flex items-center gap-1 font-medium">
            <span>✨ گواهی رسمی صادر شده</span>
          </p>
        </div>

        <div className="bg-[#49108B]/80 backdrop-blur border border-[#808080]/30 rounded-2xl p-5 shadow-lg">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs text-[#808080]">امتیاز تجربه (XP)</span>
            <div className="w-10 h-10 rounded-xl bg-[#FFFFFF]/10 border border-[#FFFFFF]/30 flex items-center justify-center text-[#49108B]">
              <Award className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-white">{user.totalXp} XP</div>
          <p className="text-xs text-[#FFFFFF] mt-1 flex items-center gap-1 font-medium">
            <span>🚀 سطح: خالق حرفه‌ای نوکد</span>
          </p>
        </div>

        <div className="bg-[#49108B]/80 backdrop-blur border border-[#808080]/30 rounded-2xl p-5 shadow-lg">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs text-[#808080]">وضعیت اشتراک</span>
            <div className="w-10 h-10 rounded-xl bg-[#808080]/30 border border-[#808080]/50 flex items-center justify-center text-white">
              <Sparkles className="w-5 h-5" />
            </div>
          </div>
          <div className="text-lg font-black text-white">پلن نقره‌ای VIP</div>
          <p className="text-xs text-[#808080] mt-1">
            <span>فعال در اصفهان • دسترسی کامل</span>
          </p>
        </div>
      </div>

      {/* Main Content Layout: Active Course & Getting Started Checklist */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Enrolled Active Course Card (2 cols) */}
        <div className="lg:col-span-2 bg-[#49108B] border border-[#808080]/40 rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="bg-[#FFFFFF]/10 text-[#49108B] text-xs font-bold px-3 py-1 rounded-full border border-[#FFFFFF]/30">
                دوره در حال یادگیری
              </span>
              <span className="text-xs text-[#808080] font-medium">پیشرفت کلی: ۴۵٪</span>
            </div>

            <div className="flex flex-col sm:flex-row gap-6 items-start">
              <div className="w-full sm:w-48 h-36 rounded-2xl overflow-hidden border border-[#808080]/50 relative flex-shrink-0">
                <img 
                  src={activeCourse.image} 
                  alt={activeCourse.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#49108B] via-transparent to-transparent opacity-80"></div>
              </div>
              <div className="space-y-2 flex-1">
                <h3 className="text-xl font-bold text-white hover:text-[#FFFFFF] transition-colors cursor-pointer" onClick={() => { onSelectCourse?.(activeCourse); setActiveTab?.("player"); }}>
                  {activeCourse.title}
                </h3>
                <p className="text-sm text-[#808080] line-clamp-2">
                  {activeCourse.description}
                </p>
                <div className="pt-2 flex items-center gap-4 text-xs text-[#808080]">
                  <span>مدرس: {activeCourse.instructor}</span>
                  <span>•</span>
                  <span>{activeCourse.duration}</span>
                  <span>•</span>
                  <span>۱۲ درس</span>
                </div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mt-6 space-y-2">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-[#808080]">پیشرفت در سرفصل‌ها</span>
                <span className="text-[#FFFFFF]">۴۵٪ انجام شده</span>
              </div>
              <div className="w-full h-3 bg-[#808080]/20 rounded-full overflow-hidden p-0.5 border border-[#808080]/40">
                <div className="h-full bg-gradient-to-r from-[#808080] to-[#FFFFFF] rounded-full transition-all duration-500" style={{ width: "45%" }}></div>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-[#808080]/20 flex items-center justify-between">
            <span className="text-xs text-[#808080]">درس بعدی: اتصال دیتابیس ابری و مدیریت State بدون کد</span>
            <button 
              onClick={() => { onSelectCourse?.(activeCourse); setActiveTab?.("player"); }}
              className="bg-[#808080] hover:bg-[#808080]/80 text-white font-medium px-5 py-2.5 rounded-xl text-sm transition-all flex items-center gap-2"
            >
              <span>ادامه درس</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Getting Started Checklist & Streak Action */}
        <div className="bg-[#49108B] border border-[#808080]/40 rounded-3xl p-6 shadow-xl flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
              <Target className="w-5 h-5 text-[#FFFFFF]" />
              <span>چک‌لیست هدفمندی آریا</span>
            </h3>
            <p className="text-xs text-[#808080] mb-6">
              مراحل ساخت رزومه بدون کد با روش Vibe Coding
            </p>

            <div className="space-y-3.5">
              <div className="flex items-start gap-3 bg-[#808080]/10 p-3 rounded-xl border border-[#808080]/30">
                <div className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center text-xs mt-0.5 flex-shrink-0">✓</div>
                <div>
                  <div className="text-sm font-bold text-white line-through opacity-70">آشنایی با وایب‌کدینگ مقدماتی</div>
                  <div className="text-xs text-[#808080]">تکمیل‌شده در اولین روز حضور در اصفهان</div>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-[#808080]/10 p-3 rounded-xl border border-[#808080]/30">
                <div className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center text-xs mt-0.5 flex-shrink-0">✓</div>
                <div>
                  <div className="text-sm font-bold text-white line-through opacity-70">نوشتن پرامپت‌های ساختاریافته</div>
                  <div className="text-xs text-[#808080]">انجام تمرین عملی کارت محصول</div>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-[#FFFFFF]/10 p-3 rounded-xl border border-[#FFFFFF]/40">
                <div className="w-5 h-5 rounded-full bg-[#FFFFFF] text-[#49108B] flex items-center justify-center text-xs mt-0.5 font-bold flex-shrink-0">3</div>
                <div>
                  <div className="text-sm font-bold text-white">اتصال دیتابیس ابری در سندباکس</div>
                  <div className="text-xs text-[#FFFFFF]">در حال انجام توسط آریا</div>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-[#808080]/5 p-3 rounded-xl border border-[#808080]/20 opacity-70">
                <div className="w-5 h-5 rounded-full bg-[#808080]/30 text-white flex items-center justify-center text-xs mt-0.5 font-bold flex-shrink-0">4</div>
                <div>
                  <div className="text-sm font-bold text-white">انتشار اولین پروژه در رزومه</div>
                  <div className="text-xs text-[#808080]">قفل‌شده - نیازمند اتمام درس ۳</div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-[#808080]/20">
            <button 
              onClick={() => setActiveTab?.("catalog")}
              className="w-full py-3 bg-[#808080]/30 hover:bg-[#808080]/50 text-white text-sm font-bold rounded-xl border border-[#808080]/50 transition-all flex items-center justify-center gap-2"
            >
              <span>مشاهده همه دوره‌های باروین</span>
              <ChevronLeft className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
