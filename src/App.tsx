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
      <header className="sticky top-0 z-40 bg-[#120B2E]/90 backdrop-blur-md border-b border-[#7928CA]/30 px-4 sm:px-8 py-3.5 transition-all">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo & Brand */}
          <button
            onClick={() => changeTab("home")}
            className="flex items-center gap-3 group text-start focus:outline-none"
          >
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-[#7928CA] to-[#FF007A] p-0.5 shadow-lg group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-[#120B2E] rounded-[14px] flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-[#FF007A] animate-pulse" />
              </div>
            </div>
            <div>
              <div className="font-black text-lg text-white tracking-wide flex items-center gap-1.5">
                <span>باروین آکادمی</span>
                <span className="bg-[#FF007A] text-white text-[10px] px-2 py-0.5 rounded-full font-bold shadow-sm">
                  Vibe AI
                </span>
              </div>
              <div className="text-[11px] text-[#7928CA]/80 flex items-center gap-1">
                <span>پلتفرم ساخت بدون کد</span>
              </div>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1 bg-[#120B2E]/80 border border-[#7928CA]/40 p-1.5 rounded-2xl shadow-inner">
            <button
              onClick={() => changeTab("home")}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                activeTab === "home"
                  ? "bg-[#7928CA] text-white shadow-md"
                  : "text-[#7928CA] hover:text-white hover:bg-[#7928CA]/20"
              }`}
            >
              <Sparkles className="w-4 h-4 text-[#FF007A]" />
              <span>معرفی محصول</span>
            </button>
            <button
              onClick={() => changeTab("dashboard")}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                activeTab === "dashboard"
                  ? "bg-[#7928CA] text-white shadow-md"
                  : "text-[#7928CA] hover:text-white hover:bg-[#7928CA]/20"
              }`}
            >
              <LayoutDashboard className="w-4 h-4 text-[#FF007A]" />
              <span>داشبورد آریا</span>
            </button>
            <button
              onClick={() => changeTab("catalog")}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                activeTab === "catalog"
                  ? "bg-[#7928CA] text-white shadow-md"
                  : "text-[#7928CA] hover:text-white hover:bg-[#7928CA]/20"
              }`}
            >
              <BookOpen className="w-4 h-4 text-[#FF007A]" />
              <span>کاتالوگ دوره‌ها</span>
            </button>
            <button
              onClick={() => changeTab("player")}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                activeTab === "player"
                  ? "bg-[#7928CA] text-white shadow-md"
                  : "text-[#7928CA] hover:text-white hover:bg-[#7928CA]/20"
              }`}
            >
              <PlayCircle className="w-4 h-4 text-[#FF007A]" />
              <span>پلیر درس</span>
            </button>
            <button
              onClick={() => changeTab("sandbox")}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                activeTab === "sandbox"
                  ? "bg-[#7928CA] text-white shadow-md"
                  : "text-[#7928CA] hover:text-white hover:bg-[#7928CA]/20"
              }`}
            >
              <Terminal className="w-4 h-4 text-[#FF007A]" />
              <span>سندباکس ابری</span>
            </button>
            <button
              onClick={() => changeTab("pricing")}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                activeTab === "pricing"
                  ? "bg-[#FF007A] text-white shadow-md"
                  : "text-[#7928CA] hover:text-white hover:bg-[#7928CA]/20"
              }`}
            >
              <CreditCard className="w-4 h-4 text-white" />
              <span>تعرفه پلن‌ها</span>
            </button>
          </nav>

          {/* User Persona Widget & Mobile Menu Toggle */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2.5 bg-[#120B2E] border border-[#7928CA]/40 px-3.5 py-2 rounded-2xl shadow-sm">
              <img
                src={userProfile.avatar}
                alt={userProfile.name}
                className="w-8 h-8 rounded-xl object-cover border border-[#FF007A]"
              />
              <div className="text-start">
                <div className="text-xs font-bold text-white flex items-center gap-1">
                  <span>{userProfile.name}</span>
                  <span className="text-[10px] text-[#120B2E] bg-[#FF007A]/10 px-1.5 py-0.5 rounded-md font-mono">
                    {userProfile.city}
                  </span>
                </div>
                <div className="text-[10px] text-[#7928CA] flex items-center gap-1">
                  <Flame className="w-3 h-3 text-[#FF007A] fill-[#FF007A]" />
                  <span>{userProfile.streakDays} روز استریک</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl bg-[#7928CA]/20 border border-[#7928CA]/40 text-white hover:bg-[#7928CA]/40 transition-colors"
              aria-label="منوی موبایل"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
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
