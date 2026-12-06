import React, { useState } from "react";
import { Sparkles, Terminal, Cpu, Play, CheckCircle, RefreshCw, Copy, Check } from "lucide-react";
import { initialUser } from "../data/mockData";

export const CloudSandbox: React.FC = () => {
  const [promptText, setPromptText] = useState("یک صفحه فرود SaaS مدرن با هدر گرادیانت، بخش ویژگی‌ها و دکمه ثبت‌نام بساز.");
  const [selectedAiModel, setSelectedAiModel] = useState("Barvin-Vibe-v3.5 (Turbo)");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedOutput, setGeneratedOutput] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promptText.trim()) return;
    setIsGenerating(true);
    setGeneratedOutput(null);

    setTimeout(() => {
      setIsGenerating(false);
      setGeneratedOutput(`// نتیجه تولید شده با هوش مصنوعی باروین برای پرامپت: "${promptText}"
// کاربر: ${initialUser.name} (${initialUser.city}) - وضعیت: اجرا موفق در سندباکس ابری

import { ArrowRight } from 'lucide-react';

export const GeneratedLanding = () => {
  return (
    <div className="min-h-[400px] bg-[#172554] text-white p-8 rounded-3xl border border-[#808080]/50 flex flex-col items-center justify-center text-center space-y-6">
      <div className="bg-[#FFFFFF]/10 text-[#172554] border border-[#FFFFFF]/30 px-4 py-1.5 rounded-full text-xs font-bold flex items-center gap-2">
        <Sparkles className="w-4 h-4" />
        <span>اپلیکیشن ساخته‌شده بدون کد با Vibe Coding</span>
      </div>
      <h2 className="text-3xl font-black tracking-tight max-w-xl">
        محصول رویایی شما در چند ثانیه زنده شد!
      </h2>
      <p className="text-sm text-[#808080] max-w-md">
        این کامپوننت مستقیماً از پرامپت شما در سندباکس ابری باروین آکادمی کامپایل شد.
      </p>
      <button className="bg-[#FFFFFF] hover:bg-[#FFFFFF]/80 text-[#172554] font-bold px-6 py-3 rounded-2xl shadow-xl transition-all flex items-center gap-2">
        <span>مشاهده نسخه زنده</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
};
`);
    }, 1500);
  };

  const handleCopyCode = () => {
    if (!generatedOutput) return;
    navigator.clipboard.writeText(generatedOutput);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8 animate-fadeIn pb-16">
      {/* Header Banner */}
      <div className="bg-[#172554] border border-[#808080]/40 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xl">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs text-[#172554] bg-[#FFFFFF]/10 px-3 py-1 rounded-full border border-[#FFFFFF]/30 w-fit">
            <Cpu className="w-3.5 h-3.5" />
            <span>سندباکس ابری Vibe Coding • محیط زنده اجرا</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white">
            آزمایشگاه پرامپت و ساخت بدون کد
          </h1>
          <p className="text-xs sm:text-sm text-[#808080]">
            ایده خود را بنویسید؛ هوش مصنوعی باروین فوراً کدها و رابط کاربری آن را تولید می‌کند.
          </p>
        </div>

        <div className="bg-[#808080]/20 border border-[#808080]/40 px-4 py-3 rounded-2xl flex items-center gap-3">
          <div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse"></div>
          <div className="text-xs">
            <div className="text-white font-bold">موتور فعال: Barvin AI v3.5</div>
            <div className="text-[#808080]/70">تعداد پرامپت‌های امروز: نامحدود</div>
          </div>
        </div>
      </div>

      {/* Workspace Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Prompt Input Form */}
        <div className="bg-[#172554] border border-[#808080]/40 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl flex flex-col justify-between">
          <form onSubmit={handleGenerate} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-white flex items-center gap-2">
                <Terminal className="w-4 h-4 text-[#FFFFFF]" />
                <span>پرامپت یا ایده محصول خود را وارد کنید:</span>
              </label>
              <textarea
                value={promptText}
                onChange={(e) => setPromptText(e.target.value)}
                placeholder="مثال: یک فرم ثبت‌نام مدرن با اعتبارات ابری و کارت‌های پیشرفته بساز..."
                className="w-full bg-[#172554] border border-[#808080]/40 rounded-2xl p-4 text-sm text-white placeholder-[#808080]/40 focus:outline-none focus:border-[#FFFFFF] h-40 resize-none leading-relaxed shadow-inner"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-[#808080]">انتخاب مدل هوش مصنوعی:</label>
              <div className="grid grid-cols-2 gap-3">
                {["Barvin-Vibe-v3.5 (Turbo)", "Barvin-Fullstack (Advanced)"].map((model) => (
                  <button
                    key={model}
                    type="button"
                    onClick={() => setSelectedAiModel(model)}
                    className={`p-3 rounded-2xl text-xs font-bold border text-start transition-all ${
                      selectedAiModel === model
                        ? "bg-[#FFFFFF] border-[#FFFFFF] text-[#172554] shadow-md"
                        : "bg-[#808080]/10 border-[#808080]/30 text-[#172554] hover:bg-[#808080]/20"
                    }`}
                  >
                    {model}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={isGenerating}
              className="w-full bg-gradient-to-r from-[#808080] to-[#FFFFFF] hover:opacity-90 text-white font-black py-4 rounded-2xl shadow-xl transition-all flex items-center justify-center gap-3 disabled:opacity-50"
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  <span>در حال تولید هوشمند محصول...</span>
                </>
              ) : (
                <>
                  <Play className="w-5 h-5 fill-white" />
                  <span>تولید و اجرای زنده پرامپت (Vibe Coding)</span>
                </>
              )}
            </button>
          </form>

          <div className="bg-[#808080]/10 border border-[#808080]/30 p-4 rounded-2xl text-xs text-[#172554] flex items-start gap-3 mt-4">
            <Sparkles className="w-4 h-4 text-[#FFFFFF] shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-white">نکته برای آریا:</span> در وایب کدینگ نیازی به دانستن سینتکس نیست. کافیست دقیقاً توصیف کنید چه می‌خواهید تا هوش مصنوعی کدهای تمیز تولید کند.
            </div>
          </div>
        </div>

        {/* Output & Preview Box */}
        <div className="bg-[#172554] border border-[#808080]/40 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-emerald-400" />
                <span>خروجی تولیدشده (کد و پیش‌نمایش ابری)</span>
              </h3>
              {generatedOutput && (
                <button
                  onClick={handleCopyCode}
                  className="bg-[#808080]/30 hover:bg-[#808080]/50 text-white text-xs px-3 py-1.5 rounded-xl border border-[#808080]/50 flex items-center gap-1.5 transition-all"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? "کپی شد!" : "کپی کد"}</span>
                </button>
              )}
            </div>

            {isGenerating ? (
              <div className="aspect-video bg-[#172554] rounded-2xl border border-[#808080]/30 flex flex-col items-center justify-center space-y-4">
                <div className="w-12 h-12 rounded-full border-4 border-[#808080] border-t-[#FFFFFF] animate-spin"></div>
                <p className="text-xs text-[#808080] animate-pulse">در حال تحلیل پرامپت و ساخت کامپوننت‌های واکنش‌گرا...</p>
              </div>
            ) : generatedOutput ? (
              <div className="space-y-4">
                <div className="bg-[#172554] border border-[#808080]/40 rounded-2xl p-4 font-mono text-xs text-[#FFFFFF] overflow-x-auto max-h-72 shadow-inner">
                  <pre className="text-[#FFFFFF]">{generatedOutput}</pre>
                </div>
                <div className="bg-emerald-950/20 border border-emerald-500/30 p-4 rounded-2xl flex items-center justify-between text-xs">
                  <span className="text-emerald-300 font-bold">وضعیت: کامپایل موفق و آماده دیپلوی ابری</span>
                  <span className="text-emerald-400">⚡ زمان اجرا: ۰.۸۴ ثانیه</span>
                </div>
              </div>
            ) : (
              <div className="aspect-video bg-[#172554] rounded-2xl border border-[#808080]/30 flex flex-col items-center justify-center text-center p-8 space-y-3">
                <Terminal className="w-12 h-12 text-[#808080]/50" />
                <p className="text-sm font-bold text-white">هنوز پرامپتی اجرا نشده است</p>
                <p className="text-xs text-[#808080]/70 max-w-xs">
                  پرامپت خود را در پنل سمت چپ وارد کرده و دکمه تولید را بزنید تا خروجی را اینجا مشاهده کنید.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
