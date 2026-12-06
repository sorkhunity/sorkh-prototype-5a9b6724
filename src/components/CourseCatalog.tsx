import React, { useState } from "react";
import { Sparkles, Search, BookOpen, Clock, BarChart, ArrowRight, CheckCircle2, PlayCircle } from "lucide-react";
import { coursesData, Course } from "../data/mockData";

interface CourseCatalogProps {
  onSelectCourse: (course: Course) => void;
  setActiveTab: (tab: string) => void;
}

export const CourseCatalog: React.FC<CourseCatalogProps> = ({ onSelectCourse, setActiveTab }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("همه");

  const categories = ["همه", "هوش مصنوعی و نوکد", "توسعه کسب‌وکار", "هوش مصنوعی"];

  const filteredCourses = coursesData.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          course.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "همه" || course.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-8 animate-fadeIn pb-16">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-[#7928CA]/30 via-[#120B2E] to-[#FF007A]/20 border border-[#7928CA]/40 rounded-3xl p-8 sm:p-12 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#FF007A]/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 max-w-2xl space-y-4">
          <div className="flex items-center gap-2 bg-[#FF007A]/10 border border-[#FF007A]/30 px-3.5 py-1.5 rounded-full w-fit text-[#120B2E] text-xs font-bold">
            <Sparkles className="w-4 h-4" />
            <span>کاتالوگ تخصصی وایب‌کدینگ باروین</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white">
            مسیرهای بدون کد برای ساخت رزومه رویایی
          </h1>
          <p className="text-sm sm:text-base text-[#7928CA] leading-relaxed">
            بدون نیاز به نوشتن کدهای پیچیده، با قدرت هوش مصنوعی و پرامپت‌های ساختاریافته، ایده‌های استارتاپی خود را به محصولات واقعی تبدیل کنید.
          </p>
        </div>
      </div>

      {/* Search and Filters Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Search Input */}
        <div className="relative w-full md:w-96">
          <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#7928CA]" />
          <input
            type="text"
            placeholder="جستجو در عنوان دوره‌ها یا مفاهیم..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#120B2E] border border-[#7928CA]/40 rounded-2xl pr-12 pl-4 py-3 text-sm text-white placeholder-[#7928CA]/50 focus:outline-none focus:border-[#FF007A] transition-all"
          />
        </div>

        {/* Categories */}
        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                selectedCategory === cat
                  ? "bg-[#FF007A] text-white shadow-lg shadow-[#FF007A]/30"
                  : "bg-[#120B2E] text-[#FF007A] border border-[#7928CA]/40 hover:bg-[#7928CA]/20"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCourses.map((course) => (
          <div 
            key={course.id}
            className="bg-[#120B2E] border border-[#7928CA]/40 rounded-3xl overflow-hidden shadow-xl flex flex-col justify-between group hover:border-[#FF007A]/60 transition-all duration-300"
          >
            <div>
              <div className="relative h-48 overflow-hidden bg-[#7928CA]/20">
                <img 
                  src={course.image} 
                  alt={course.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#120B2E] via-transparent to-transparent opacity-80"></div>
                <div className="absolute top-4 right-4 bg-[#120B2E]/90 backdrop-blur border border-[#7928CA]/50 text-[#FF007A] text-xs font-bold px-3 py-1.5 rounded-xl shadow-lg">
                  {course.category}
                </div>
                {course.progress > 0 && (
                  <div className="absolute bottom-4 left-4 right-4 bg-[#120B2E]/90 backdrop-blur border border-[#7928CA]/50 p-2 rounded-xl flex items-center justify-between text-xs">
                    <span className="text-[#7928CA]">پیشرفت شما:</span>
                    <span className="text-[#FF007A] font-bold">{course.progress}%</span>
                  </div>
                )}
              </div>

              <div className="p-6 space-y-3">
                <div className="flex items-center gap-4 text-xs text-[#7928CA]">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#FF007A]" />
                    {course.duration}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <BookOpen className="w-3.5 h-3.5 text-[#7928CA]" />
                    {course.lessonsCount} درس
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white group-hover:text-[#FF007A] transition-colors leading-snug">
                  {course.title}
                </h3>

                <p className="text-xs text-[#7928CA] line-clamp-2 leading-relaxed">
                  {course.description}
                </p>

                <div className="pt-2 text-xs text-[#7928CA]/80">
                  مدرس: <span className="text-white font-medium">{course.instructor}</span>
                </div>
              </div>
            </div>

            <div className="p-6 pt-0">
              <button
                onClick={() => {
                  onSelectCourse?.(course);
                  setActiveTab?.("player");
                }}
                className="w-full bg-[#7928CA]/40 hover:bg-[#FF007A] text-white font-bold py-3 rounded-xl border border-[#7928CA] hover:border-[#FF007A] transition-all flex items-center justify-center gap-2 shadow-lg"
              >
                <PlayCircle className="w-4 h-4" />
                <span>شروع یا ادامه یادگیری</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredCourses.length === 0 && (
        <div className="text-center py-16 bg-[#120B2E] border border-[#7928CA]/30 rounded-3xl p-8 space-y-4">
          <div className="w-16 h-16 rounded-full bg-[#7928CA]/20 border border-[#7928CA]/50 flex items-center justify-center mx-auto text-[#120B2E]">
            <Search className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-white">دوره‌ای با این مشخصات یافت نشد</h3>
          <p className="text-sm text-[#7928CA]">لطفاً عبارت دیگری را جستجو کنید یا دسته‌بندی را تغییر دهید.</p>
          <button 
            onClick={() => { setSearchQuery(""); setSelectedCategory("همه"); }}
            className="bg-[#7928CA] text-white px-5 py-2.5 rounded-xl text-xs font-bold"
          >
            مشاهده همه دوره‌ها
          </button>
        </div>
      )}
    </div>
  );
};
