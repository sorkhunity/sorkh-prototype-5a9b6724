import React from "react";
import { Sparkles, Heart, ShieldCheck, Zap, Terminal } from "lucide-react";
import { initialUser } from "../data/mockData";

export const Footer: React.FC<{ setActiveTab: (tab: string) => void }> = ({ setActiveTab }) => {
  return (
    <footer className="bg-[#172554] border-t border-[#808080]/30 text-[#FFFFFF] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
        {/* Col 1 */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#808080] to-[#FFFFFF] p-0.5">
              <div className="w-full h-full bg-[#172554] rounded-[10px] flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-[#FFFFFF]" />
              </div>
            </div>
            <span className="font-black text-xl text-white tracking-wide">باروین آکادمی</span>
          </div>
          <p className="text-sm leading-relaxed text-[#808080]/80">
            پلتفرم پیشروی آموزش برنامه‌نویسی با هوش مصنوعی (Vibe Coding)؛ ساخت کامل محصولات بدون نوشتن سینتکس‌های پیچیده برای دانشجویان و خالقان نوآور.
          </p>
          <div className="flex items-center gap-2 text-xs text-[#172554] bg-[#FFFFFF]/10 px-3 py-1.5 rounded-lg border border-[#FFFFFF]/30 w-fit">
            <Terminal className="w-4 h-4" />
            <span>طراحی‌شده ویژه خالقانی مثل آریا در اصفهان</span>
          </div>
        </div>

        {/* Col 2 */}
        <div>
          <h3 className="text-white font-bold text-base mb-4 flex items-center gap-2">
            <Zap className="w-4 h-4 text-[#FFFFFF]" />
            <span>مسیرهای یادگیری</span>
          </h3>
          <ul className="space-y-2.5 text-sm">
            <li>
              <button onClick={() => setActiveTab("catalog")} className="hover:text-[#FFFFFF] transition-colors">
                مقدمات وایب کدینگ (Vibe Coding 101)
              </button>
            </li>
            <li>
              <button onClick={() => setActiveTab("catalog")} className="hover:text-[#FFFFFF] transition-colors">
                ساخت اپلیکیشن SaaS با هوش مصنوعی
              </button>
            </li>
            <li>
              <button onClick={() => setActiveTab("catalog")} className="hover:text-[#FFFFFF] transition-colors">
                اتوماسیون هوشمند و پرامپت‌نویسی پیشرفته
              </button>
            </li>
            <li>
              <button onClick={() => setActiveTab("sandbox")} className="hover:text-[#FFFFFF] transition-colors">
                سندباکس ابری و اجرای زنده پرامپت‌ها
              </button>
            </li>
          </ul>
        </div>

        {/* Col 3 */}
        <div>
          <h3 className="text-white font-bold text-base mb-4 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#FFFFFF]" />
            <span>لینک‌های سریع</span>
          </h3>
          <ul className="space-y-2.5 text-sm">
            <li>
              <button onClick={() => setActiveTab("dashboard")} className="hover:text-[#FFFFFF] transition-colors">
                داشبورد پیشرفت یادگیرنده
              </button>
            </li>
            <li>
              <button onClick={() => setActiveTab("pricing")} className="hover:text-[#FFFFFF] transition-colors">
                مقایسه پلن‌ها و اشتراک‌ها
              </button>
            </li>
            <li>
              <button onClick={() => setActiveTab("player")} className="hover:text-[#FFFFFF] transition-colors">
                پلیر درس و سرفصل‌های تعاملی
              </button>
            </li>
            <li>
              <a href="#support" onClick={(e) => { e.preventDefault(); alert("پشتیبانی آنلاین باروین آکادمی فعال است. پیام شما ثبت شد."); }} className="hover:text-[#FFFFFF] transition-colors">
                پشتیبانی اختصاصی دانشجویان
              </a>
            </li>
          </ul>
        </div>

        {/* Col 4 */}
        <div>
          <h3 className="text-white font-bold text-base mb-4">وضعیت سیستم و امنیت</h3>
          <div className="bg-[#808080]/20 border border-[#808080]/40 p-4 rounded-xl space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span>وضعیت سرور ابری:</span>
              <span className="text-emerald-400 font-bold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>پایدار (۱۰۰٪ آنلاین)</span>
              </span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span>نسخه موتور هوش مصنوعی:</span>
              <span className="text-white font-mono">Barvin-Vibe-v3.5</span>
            </div>
            <div className="text-[11px] text-[#808080]/70 pt-2 border-t border-[#808080]/30">
              ارتباط امن SSL • پشتیبانی از پرداخت شبیه‌سازی‌شده شاپرک
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-[#808080]/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#808080]/70">
        <p>© ۱۴۰۳ باروین آکادمی. تمامی حقوق محفوظ است. خلق شده با عشق برای نسل جدید خالقان ایرانی.</p>
        <div className="flex items-center gap-6">
          <span className="hover:text-white cursor-pointer">حریم خصوصی</span>
          <span className="hover:text-white cursor-pointer">قوانین و مقررات</span>
          <span className="hover:text-white cursor-pointer">ارتباط با ما</span>
        </div>
      </div>
    </footer>
  );
};
