import OrganizationServices from "./components/OrganizationServices";
import React, { useState, useEffect } from "react";
import { Sparkles, BookOpen, LayoutDashboard, Terminal, CreditCard, PlayCircle, Shield, Menu, X, Flame, Trophy, MapPin, CheckCircle, Search, ArrowRight, Zap } from "lucide-react";
import { initialUser, coursesData, lessonsData, pricingPlans } from "./data/mockData";
import { HomeHero } from "./components/HomeHero";
import { Dashboard } from "./components/Dashboard";
import { CourseCatalog } from "./components/CourseCatalog";
import { LessonPlayer } from "./components/LessonPlayer";
import { CloudSandbox } from "./components/CloudSandbox";
import { PricingPage } from "./components/PricingPage";
import { Footer } from "./components/Footer";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userProfile, setUserProfile] = useState(initialUser);

  // Sync with URL hash
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace("#", "");
      if (["home", "dashboard", "catalog", "player", "sandbox", "pricing"].includes(hash)) {
        setActiveTab(hash);
      }
    };

    if (window.location.hash) {
      handleHashChange();
    }

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const changeTab = (tab: string) => {
    setActiveTab(tab);
    window.location.hash = tab;
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-dvh bg-[#120B2E] text-[#FF007A] flex flex-col font-sans selection:bg-[#FF007A] selection:text-white" dir="rtl">
      {/* Top Header */}
      <header className="sticky top-0 z-50 bg-[#120B2E]/95 backdrop-blur-xl border-b border-[#7928CA]/30 px-3 sm:px-6 lg:px-8 py-3 transition-all shadow-xl">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-12 items-center gap-4">
          {/* Logo & Brand (Cols 1-2 on mobile, 3 on desktop) */}
          <div className="col-span-1 lg:col-span-3 flex items-center">
            <button
              onClick={() => changeTab("home")}
              className="flex items-center gap-2.5 group text-start focus:outline-none"
            >
              <div className="w-10 h-10 lg:w-11 lg:h-11 rounded-2xl bg-gradient-to-tr from-[#7928CA] to-[#FF007A] p-0.5 shadow-lg group-hover:scale-105 transition-transform flex-shrink-0">
                <div className="w-full h-full bg-[#120B2E] rounded-[14px] flex items-center justify-center">
                  <Sparkles className="w-5 h-5 lg:w-6 lg:h-6 text-[#FF007A] animate-pulse" />
                </div>
              </div>
              <div className="min-w-0">
                <div className="font-black text-sm lg:text-base text-white tracking-wide flex items-center gap-1.5 truncate">
                  <span className="truncate">باروین آکادمی</span>
                  <span className="bg-[#FF007A] text-white text-[9px] px-1.5 py-0.5 rounded-full font-bold shadow-sm hidden sm:inline-block">
                    Vibe AI
                  </span>
                </div>
                <div className="text-[10px] lg:text-[11px] text-[#7928CA]/90 truncate">
                  پلتفرم ساخت بدون کد
                </div>
              </div>
            </button>
          </div>

          {/* Desktop Nav (Cols 6 on desktop) */}
          <nav className="hidden lg:flex lg:col-span-6 items-center justify-center gap-1 bg-[#120B2E]/90 border border-[#7928CA]/40 p-1.5 rounded-2xl shadow-inner">
            <button
              onClick={() => changeTab("home")}
              className={`px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeTab === "home"
                  ? "bg-[#7928CA] text-white shadow-md"
                  : "text-[#7928CA] hover:text-white hover:bg-[#7928CA]/20"
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-[#FF007A]" />
              <span>معرفی محصول</span>
            </button>
            <button
              onClick={() => changeTab("dashboard")}
              className={`px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeTab === "dashboard"
                  ? "bg-[#7928CA] text-white shadow-md"
                  : "text-[#7928CA] hover:text-white hover:bg-[#7928CA]/20"
              }`}
            >
              <LayoutDashboard className="w-3.5 h-3.5 text-[#FF007A]" />
              <span>داشبورد آریا</span>
            </button>
            <button
              onClick={() => changeTab("catalog")}
              className={`px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeTab === "catalog"
                  ? "bg-[#7928CA] text-white shadow-md"
                  : "text-[#7928CA] hover:text-white hover:bg-[#7928CA]/20"
              }`}
            >
              <BookOpen className="w-3.5 h-3.5 text-[#FF007A]" />
              <span>کاتالوگ</span>
            </button>
            <button
              onClick={() => changeTab("player")}
              className={`px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeTab === "player"
                  ? "bg-[#7928CA] text-white shadow-md"
                  : "text-[#7928CA] hover:text-white hover:bg-[#7928CA]/20"
              }`}
            >
              <PlayCircle className="w-3.5 h-3.5 text-[#FF007A]" />
              <span>پلیر درس</span>
            </button>
            <button
              onClick={() => changeTab("sandbox")}
              className={`px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeTab === "sandbox"
                  ? "bg-[#7928CA] text-white shadow-md"
                  : "text-[#7928CA] hover:text-white hover:bg-[#7928CA]/20"
              }`}
            >
              <Terminal className="w-3.5 h-3.5 text-[#FF007A]" />
              <span>سندباکس</span>
            </button>
            <button
              onClick={() => changeTab("pricing")}
              className={`px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeTab === "pricing"
                  ? "bg-[#FF007A] text-white shadow-md"
                  : "text-[#7928CA] hover:text-white hover:bg-[#7928CA]/20"
              }`}
            >
              <CreditCard className="w-3.5 h-3.5 text-white" />
              <span>تعرفه</span>
            </button>
          </nav>

          {/* User Persona Widget & Mobile Menu Toggle (Col 1 on mobile, 3 on desktop) */}
          <div className="col-span-1 lg:col-span-3 flex items-center justify-end gap-2.5">
            <div className="hidden sm:flex items-center gap-2 bg-[#120B2E]/90 border border-[#7928CA]/40 px-3 py-1.5 rounded-2xl shadow-sm">
              <img
                src={userProfile.avatar}
                alt={userProfile.name}
                className="w-7 h-7 rounded-xl object-cover border border-[#FF007A] flex-shrink-0"
              />
              <div className="text-start min-w-0">
                <div className="text-xs font-bold text-white flex items-center gap-1 truncate">
                  <span className="truncate">{userProfile.name}</span>
                  <span className="text-[9px] text-[#120B2E] bg-[#FF007A]/10 px-1 py-0.2 rounded font-mono">
                    {userProfile.city}
                  </span>
                </div>
                <div className="text-[10px] text-[#7928CA] flex items-center gap-1">
                  <Flame className="w-3 h-3 text-[#FF007A] fill-[#FF007A] flex-shrink-0" />
                  <span>{userProfile.streakDays} روز استریک</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2.5 rounded-2xl bg-[#7928CA]/20 border border-[#7928CA]/40 text-white hover:bg-[#7928CA]/40 transition-colors flex items-center justify-center"
              aria-label="منوی موبایل"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-[#FF007A]" /> : <Menu className="w-5 h-5 text-white" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-3 bg-[#120B2E] border border-[#7928CA]/50 rounded-2xl p-4 space-y-2 shadow-2xl animate-fadeIn">
            <div className="flex items-center gap-3 pb-3 mb-2 border-b border-[#7928CA]/30">
              <img src={userProfile.avatar} alt="آریا" className="w-10 h-10 rounded-xl object-cover border border-[#FF007A]" />
              <div>
                <div className="text-sm font-bold text-white">آریا (۲۲ ساله - اصفهان)</div>
                <div className="text-xs text-[#7928CA]">دانشجو و طراح محصول بدون کد</div>
              </div>
            </div>
            <button
              onClick={() => changeTab("home")}
              className={`w-full text-start px-4 py-3 rounded-xl text-xs font-bold flex items-center gap-3 ${
                activeTab === "home" ? "bg-[#7928CA] text-white" : "text-[#7928CA] hover:bg-[#7928CA]/20"
              }`}
            >
              <Sparkles className="w-4 h-4 text-[#FF007A]" />
              <span>معرفی محصول و صفحه اصلی</span>
            </button>
            <button
              onClick={() => changeTab("dashboard")}
              className={`w-full text-start px-4 py-3 rounded-xl text-xs font-bold flex items-center gap-3 ${
                activeTab === "dashboard" ? "bg-[#7928CA] text-white" : "text-[#7928CA] hover:bg-[#7928CA]/20"
              }`}
            >
              <LayoutDashboard className="w-4 h-4 text-[#FF007A]" />
              <span>داشبورد یادگیرنده آریا</span>
            </button>
            <button
              onClick={() => changeTab("catalog")}
              className={`w-full text-start px-4 py-3 rounded-xl text-xs font-bold flex items-center gap-3 ${
                activeTab === "catalog" ? "bg-[#7928CA] text-white" : "text-[#7928CA] hover:bg-[#7928CA]/20"
              }`}
            >
              <BookOpen className="w-4 h-4 text-[#FF007A]" />
              <span>کاتالوگ دوره‌ها</span>
            </button>
            <button
              onClick={() => changeTab("player")}
              className={`w-full text-start px-4 py-3 rounded-xl text-xs font-bold flex items-center gap-3 ${
                activeTab === "player" ? "bg-[#7928CA] text-white" : "text-[#7928CA] hover:bg-[#7928CA]/20"
              }`}
            >
              <PlayCircle className="w-4 h-4 text-[#FF007A]" />
              <span>پلیر درس و سرفصل‌ها</span>
            </button>
            <button
              onClick={() => changeTab("sandbox")}
              className={`w-full text-start px-4 py-3 rounded-xl text-xs font-bold flex items-center gap-3 ${
                activeTab === "sandbox" ? "bg-[#7928CA] text-white" : "text-[#7928CA] hover:bg-[#7928CA]/20"
              }`}
            >
              <Terminal className="w-4 h-4 text-[#FF007A]" />
              <span>سندباکس ابری تمرین</span>
            </button>
            <button
              onClick={() => changeTab("pricing")}
              className={`w-full text-start px-4 py-3 rounded-xl text-xs font-bold flex items-center gap-3 ${
                activeTab === "pricing" ? "bg-[#FF007A] text-white" : "text-[#7928CA] hover:bg-[#7928CA]/20"
              }`}
            >
              <CreditCard className="w-4 h-4 text-white" />
              <span>تعرفه پلن‌ها و ثبت‌نام</span>
            </button>
          </div>
        )}
      <OrganizationServices business={"پلتفرم آموزش برنامه‌نویسی به سبک وایب کد"} />
</header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === "home" && <HomeHero setActiveTab={changeTab} />}
        {activeTab === "dashboard" && <Dashboard setActiveTab={changeTab} onSelectCourse={(courseId) => changeTab("player")} />}
        {activeTab === "catalog" && <CourseCatalog setActiveTab={changeTab} onSelectCourse={(courseId) => changeTab("player")} />}
        {activeTab === "player" && <LessonPlayer setActiveTab={changeTab} />}
        {activeTab === "sandbox" && <CloudSandbox setActiveTab={changeTab} />}
        {activeTab === "pricing" && <PricingPage setActiveTab={changeTab} />}
      </main>

      {/* Footer */}
      <Footer setActiveTab={changeTab} />
    </div>
  );
}
