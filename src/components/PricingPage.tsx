import React, { useState } from "react";
import { Sparkles, CheckCircle2, Shield, ArrowRight, Zap, CreditCard, AlertCircle, X, Check } from "lucide-react";
import { pricingPlans, initialUser, PricingPlan } from "../data/mockData";

export const PricingPage: React.FC<{ setActiveTab: (tab: string) => void }> = ({ setActiveTab }) => {
  const [selectedPlan, setSelectedPlan] = useState<PricingPlan | null>(null);
  const [isSimulating, setIsSimulating] = useState(false);
  const [simResult, setSimResult] = useState<"success" | "error" | null>(null);
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("yearly");

  const handleOpenCheckout = (plan: PricingPlan) => {
    setSelectedPlan(plan);
    setSimResult(null);
  };

  const handleProcessPayment = (success: boolean) => {
    setIsSimulating(true);
    setSimResult(null);

    setTimeout(() => {
      setIsSimulating(false);
      setSimResult(success ? "success" : "error");
    }, 1200);
  };

  const getDiscountedPrice = (price: number) => {
    if (billingCycle === "yearly") {
      return Math.round(price * 0.8); // 20% off
    }
    return price;
  };

  return (
    <div className="space-y-12 animate-fadeIn pb-16">
      {/* Hero Section */}
      <div className="text-center max-w-3xl mx-auto space-y-4 pt-6">
        <div className="inline-flex items-center gap-2 bg-[#FFFFFF]/10 border border-[#FFFFFF]/30 text-[#172554] px-4 py-1.5 rounded-full text-xs font-bold shadow-sm">
          <Sparkles className="w-4 h-4" />
          <span>سرمایه‌گذاری روی آینده حرفه‌ای در دنیای Vibe Coding</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
          پلن‌های اشتراک باروین آکادمی
        </h1>
        <p className="text-sm sm:text-base text-[#808080] leading-relaxed">
          با کمترین هزینه و بدون نیاز به سال‌ها یادگیری سینتکس‌های پیچیده، به یک سازنده حرفه‌ای محصولات ابری تبدیل شوید.
        </p>

        {/* Billing Toggle */}
        <div className="pt-4 flex items-center justify-center gap-3">
          <span className={`text-xs font-bold ${billingCycle === "monthly" ? "text-white" : "text-[#808080]"}`}>
            پرداخت ماهانه
          </span>
          <button
            onClick={() => setBillingCycle(billingCycle === "monthly" ? "yearly" : "monthly")}
            className="w-14 h-8 rounded-full bg-[#808080]/40 p-1 relative border border-[#808080]/60 transition-colors"
          >
            <div
              className={`w-6 h-6 rounded-full bg-[#FFFFFF] shadow-md transition-transform ${
                billingCycle === "yearly" ? "translate-x-0" : "-translate-x-6"
              }`}
            ></div>
          </button>
          <span className={`text-xs font-bold flex items-center gap-1.5 ${billingCycle === "yearly" ? "text-white" : "text-[#808080]"}`}>
            <span>سالانه</span>
            <span className="bg-[#FFFFFF]/20 text-[#172554] border border-[#FFFFFF]/40 text-[10px] px-2 py-0.5 rounded-full font-black">
              ۲۰٪ تخفیف ویژه
            </span>
          </span>
        </div>
      </div>

      {/* Pricing Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch">
        {pricingPlans.map((plan) => {
          const finalPrice = getDiscountedPrice(plan.priceToman);
          const formattedPrice = (finalPrice / 1000000).toFixed(1) + " میلیون تومان";

          return (
            <div
              key={plan.id}
              className={`relative bg-[#172554] rounded-3xl p-8 border flex flex-col justify-between shadow-2xl transition-all hover:scale-[1.02] ${
                plan.popular ? "border-[#FFFFFF] ring-2 ring-[#FFFFFF]/30 shadow-[#FFFFFF]/10" : "border-[#808080]/40"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#FFFFFF] text-[#172554] text-xs font-black px-4 py-1.5 rounded-full shadow-lg flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 fill-white" />
                  <span>انتخاب محبوب آریا و دانشجویان برتر</span>
                </div>
              )}

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-black text-white mb-2">{plan.name}</h3>
                  <p className="text-xs text-[#808080]/80">مناسب برای توسعه سریع محصولات و ارتقای رزومه</p>
                </div>

                <div className="bg-[#172554] border border-[#808080]/30 p-4 rounded-2xl">
                  <div className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                    {formattedPrice}
                  </div>
                  <div className="text-[11px] text-[#808080]/70 mt-1">
                    {billingCycle === "yearly" ? "پرداخت یکجا سالانه" : "اشتراک ماهانه تمدیدپذیر"}
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <div className="text-xs font-bold text-[#808080]">امکانات و ویژگی‌ها:</div>
                  <ul className="space-y-3 text-xs text-[#FFFFFF]">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#FFFFFF] shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-8">
                <button
                  onClick={() => handleOpenCheckout(plan)}
                  className={`w-full py-4 rounded-2xl font-black text-sm shadow-xl transition-all flex items-center justify-center gap-2 ${
                    plan.popular
                      ? "bg-[#FFFFFF] hover:bg-[#FFFFFF]/80 text-[#172554]"
                      : "bg-[#808080] hover:bg-[#808080]/80 text-white"
                  }`}
                >
                  <span>ثبت‌نام و خرید پلن</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Trust & Guarantee Banner */}
      <div className="max-w-4xl mx-auto bg-[#172554] border border-[#808080]/40 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-[#808080]/20 border border-[#808080]/40 flex items-center justify-center shrink-0">
            <Shield className="w-7 h-7 text-[#FFFFFF]" />
          </div>
          <div className="space-y-1">
            <h4 className="text-white font-bold text-base">ضمانت بازگشت وجه ۷ روزه</h4>
            <p className="text-xs text-[#808080]">اگر از دوره‌های وایب کدینگ باروین رضایت نداشتید، تمام مبلغ بی‌قوبرد بازگردانده می‌شود.</p>
          </div>
        </div>
        <button
          onClick={() => alert("ارتباط با بخش پشتیبانی مالی باروین:support@barvin.academy")}
          className="bg-[#808080]/30 hover:bg-[#808080]/50 text-white font-bold text-xs px-5 py-3 rounded-xl border border-[#808080]/50 whitespace-nowrap transition-all"
        >
          سوالات متداول پرداخت
        </button>
      </div>

      {/* Checkout Modal */}
      {selectedPlan && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-[#172554] border border-[#808080]/60 rounded-3xl max-w-md w-full p-6 sm:p-8 space-y-6 shadow-2xl relative">
            <button
              onClick={() => setSelectedPlan(null)}
              className="absolute top-6 left-6 text-[#172554] hover:text-white p-1 rounded-full bg-[#808080]/20 hover:bg-[#808080]/40 transition-all"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 bg-[#FFFFFF]/10 border border-[#FFFFFF]/30 text-[#172554] px-3 py-1 rounded-full text-xs font-bold">
                <CreditCard className="w-3.5 h-3.5" />
                <span>درگاه پرداخت امن شاپرک (شبیه‌سازی شده)</span>
              </div>
              <h3 className="text-2xl font-black text-white">{selectedPlan.name}</h3>
              <p className="text-xs text-[#808080]">
                مبلغ قابل پرداخت: <span className="text-white font-bold">{selectedPlan.priceLabel}</span>
              </p>
            </div>

            {/* User Info confirmation */}
            <div className="bg-[#172554] border border-[#808080]/40 p-4 rounded-2xl space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-[#808080]">خریدار:</span>
                <span className="text-white font-bold">{initialUser.name} ({initialUser.city})</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#808080]">نقش:</span>
                <span className="text-white">{initialUser.role}</span>
              </div>
            </div>

            {simResult === "success" ? (
              <div className="bg-emerald-950/40 border border-emerald-500/50 p-6 rounded-2xl text-center space-y-3 animate-fadeIn">
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="text-white font-bold text-base">پرداخت با موفقیت انجام شد!</h4>
                <p className="text-xs text-emerald-200">
                  تبریک {initialUser.name}! اشتراک شما فعال شد و دسترسی به دوره‌ها باز گردید.
                </p>
                <button
                  onClick={() => {
                    setSelectedPlan(null);
                    setActiveTab("dashboard");
                  }}
                  className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 rounded-xl text-xs transition-all mt-2"
                >
                  ورود به داشبورد و شروع یادگیری
                </button>
              </div>
            ) : simResult === "error" ? (
              <div className="bg-rose-950/40 border border-rose-500/50 p-6 rounded-2xl text-center space-y-3 animate-fadeIn">
                <div className="w-12 h-12 rounded-full bg-rose-500/20 text-rose-400 flex items-center justify-center mx-auto">
                  <AlertCircle className="w-6 h-6" />
                </div>
                <h4 className="text-white font-bold text-base">خطا در تراکنش بانکی</h4>
                <p className="text-xs text-rose-200">
                  ارتباط با بانک قطع شد یا موجودی کافی نیست. لطفاً مجدداً تلاش کنید یا دکمه پرداخت موفق را تست کنید.
                </p>
                <button
                  onClick={() => setSimResult(null)}
                  className="w-full bg-rose-600 hover:bg-rose-500 text-white font-bold py-3 rounded-xl text-xs transition-all mt-2"
                >
                  تلاش مجدد
                </button>
              </div>
            ) : (
              <div className="space-y-4 pt-2">
                <div className="text-xs text-[#808080] font-bold">انتخاب تست درگاه:</div>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    disabled={isSimulating}
                    onClick={() => handleProcessPayment(true)}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 px-4 rounded-xl text-xs shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {isSimulating ? "در حال پردازش..." : "تست پرداخت موفق ✅"}
                  </button>
                  <button
                    type="button"
                    disabled={isSimulating}
                    onClick={() => handleProcessPayment(false)}
                    className="bg-rose-600 hover:bg-rose-500 text-white font-bold py-3 px-4 rounded-xl text-xs shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {isSimulating ? "در حال پردازش..." : "تست خطای بانک ❌"}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
