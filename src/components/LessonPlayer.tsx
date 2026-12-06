import React, { useState } from "react";
import { PlayCircle, CheckCircle2, Circle, FileText, Sparkles, Send, Check } from "lucide-react";
import { lessonsData, coursesData, Lesson, Course } from "../data/mockData";

interface LessonPlayerProps {
  currentCourse?: Course;
}

export const LessonPlayer: React.FC<LessonPlayerProps> = ({ currentCourse }) => {
  const course = currentCourse || coursesData[0];
  const courseLessons = lessonsData.filter(l => l.courseId === course.id);
  const validLessons = courseLessons.length > 0 ? courseLessons : lessonsData;
  const [activeLessonId, setActiveLessonId] = useState(validLessons[0]?.id || "l1");
  const [lessons, setLessons] = useState<Lesson[]>(validLessons);
  const [userNote, setUserNote] = useState("");
  const [notesList, setNotesList] = useState<string[]>([
    "نکته: پرامپت‌ها باید همیشه نقش، زمینه و خروجی مشخص داشته باشند.",
    "تست سندباکس موفق بود."
  ]);

  const activeLesson = lessons.find(l => l.id === activeLessonId) || lessons[0] || {
    id: "l1",
    courseId: course.id,
    title: "درس اول",
    duration: "۱۰ دقیقه",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    completed: false,
    checklist: [],
    summary: "خلاصه درس"
  };
  
  // Ensure activeLesson.checklist is always an array
  const activeChecklist = activeLesson.checklist || [];

  const toggleChecklist = (checkId: string) => {
    setLessons(prev => prev.map(l => {
      if (l.id === activeLesson.id) {
        const currentList = l.checklist || [];
        return {
          ...l,
          checklist: currentList.map(item => item.id === checkId ? { ...item, done: !item.done } : item)
        };
      }
      return l;
    }));
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userNote.trim()) return;
    setNotesList([userNote, ...notesList]);
    setUserNote("");
  };

  return (
    <div className="space-y-8 animate-fadeIn pb-16">
      {/* Top Info Header */}
      <div className="bg-[#172554] border border-[#808080]/40 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xl">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs text-[#172554] bg-[#FFFFFF]/10 px-3 py-1 rounded-full border border-[#FFFFFF]/30 w-fit">
            <Sparkles className="w-3.5 h-3.5" />
            <span>پلیر درس اختصاصی • {course.title}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white">
            {activeLesson?.title || "درس"}
          </h1>
          <p className="text-xs sm:text-sm text-[#808080]">
            مدرس: <span className="text-white font-medium">{course.instructor}</span> • مدت زمان: {activeLesson?.duration || ""}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="bg-[#808080]/20 border border-[#808080]/40 px-4 py-2 rounded-2xl text-xs text-white">
            <span>پیشرفت درس‌ها: </span>
            <span className="text-[#FFFFFF] font-bold">
              {lessons.filter(l => (l.checklist || []).length > 0 && (l.checklist || []).every(c => c.done)).length} / {lessons.length} تکمیل‌شده
            </span>
          </div>
        </div>
      </div>

      {/* Main Grid: Video + Curriculum */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left/Main Column: Video & Checklist */}
        <div className="lg:col-span-2 space-y-6">
          {/* Simulated Video Player */}
          <div className="bg-[#172554] border border-[#808080]/50 rounded-3xl overflow-hidden shadow-2xl relative">
            <div className="aspect-video bg-[#172554] relative flex items-center justify-center group">
              <video 
                src={activeLesson?.videoUrl || "https://www.w3schools.com/html/mov_bbb.mp4"}
                controls
                className="w-full h-full object-cover"
                poster={course?.image || coursesData[0].image}
              />
              <div className="absolute top-4 right-4 bg-[#172554]/80 backdrop-blur border border-[#808080]/40 text-xs text-[#FFFFFF] px-3 py-1.5 rounded-xl">
                درس فعال: {activeLesson.title}
              </div>
            </div>

            <div className="p-6 space-y-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <FileText className="w-5 h-5 text-[#FFFFFF]" />
                <span>خلاصه درس و نکات کلیدی</span>
              </h3>
              <p className="text-sm text-[#172554] leading-relaxed bg-[#808080]/10 border border-[#808080]/30 p-4 rounded-2xl">
                {activeLesson.summary}
              </p>
            </div>
          </div>

          {/* Checklist Box */}
          <div className="bg-[#172554] border border-[#808080]/40 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span>چک‌لیست مهارت‌آموزی (مخصوص آریا)</span>
              </h3>
              <span className="text-xs text-[#808080]">تکمیل تسک‌ها برای افزایش XP</span>
            </div>

            <div className="space-y-3">
              {activeChecklist.map((item) => (
                <div 
                  key={item.id}
                  onClick={() => toggleChecklist(item.id)}
                  className={`flex items-center justify-between p-4 rounded-2xl border cursor-pointer transition-all ${
                    item.done 
                      ? "bg-emerald-950/20 border-emerald-500/40 text-white" 
                      : "bg-[#808080]/10 border-[#808080]/30 hover:bg-[#808080]/20 text-[#172554]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-6 h-6 rounded-lg flex items-center justify-center border ${
                      item.done ? "bg-emerald-500 border-emerald-400 text-white" : "border-[#808080]"
                    }`}>
                      {item.done && <Check className="w-4 h-4" />}
                    </div>
                    <span className={`text-sm ${item.done ? "line-through text-emerald-300" : "text-white"}`}>
                      {item.text}
                    </span>
                  </div>
                  <span className="text-xs font-mono text-[#FFFFFF]">
                    {item.done ? "+۵۰ XP" : "تسک باز"}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Curriculum & Notes */}
        <div className="space-y-6">
          {/* Lessons List */}
          <div className="bg-[#172554] border border-[#808080]/40 rounded-3xl p-6 shadow-xl space-y-4">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <PlayCircle className="w-5 h-5 text-[#FFFFFF]" />
              <span>سرفصل‌های دوره</span>
            </h3>

            <div className="space-y-2.5">
              {lessons.map((lesson, idx) => (
                <button
                  key={lesson.id}
                  onClick={() => setActiveLessonId(lesson.id)}
                  className={`w-full text-start p-4 rounded-2xl border transition-all flex items-center justify-between ${
                    lesson.id === activeLessonId
                      ? "bg-[#FFFFFF]/20 border-[#FFFFFF] text-[#172554] shadow-lg"
                      : "bg-[#808080]/10 border-[#808080]/30 hover:bg-[#808080]/20 text-[#172554]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-lg bg-[#808080]/40 flex items-center justify-center text-xs font-mono text-white">
                      {idx + 1}
                    </span>
                    <div>
                      <div className="text-xs font-bold text-white line-clamp-1">{lesson.title}</div>
                      <div className="text-[11px] text-[#808080]/70">{lesson.duration}</div>
                    </div>
                  </div>
                  {((lesson.checklist || []).length > 0 && (lesson.checklist || []).every(c => c.done)) ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  ) : (
                    <Circle className="w-5 h-5 text-[#808080]/40 shrink-0" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Personal Notes Box */}
          <div className="bg-[#172554] border border-[#808080]/40 rounded-3xl p-6 shadow-xl space-y-4">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <FileText className="w-5 h-5 text-[#808080]" />
              <span>نوشتن یادداشت شخصی</span>
            </h3>
            
            <form onSubmit={handleAddNote} className="space-y-3">
              <textarea
                value={userNote}
                onChange={(e) => setUserNote(e.target.value)}
                placeholder="نکات مهم این درس را اینجا یادداشت کنید..."
                className="w-full bg-[#172554] border border-[#808080]/40 rounded-2xl p-3 text-xs text-white placeholder-[#808080]/40 focus:outline-none focus:border-[#FFFFFF] h-24 resize-none"
              />
              <button
                type="submit"
                className="w-full bg-[#808080] hover:bg-[#FFFFFF] text-white text-xs font-bold py-2.5 rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
              >
                <Send className="w-3.5 h-3.5" />
                <span>ذخیره یادداشت</span>
              </button>
            </form>

            <div className="space-y-2 pt-3 border-t border-[#808080]/30 max-h-48 overflow-y-auto">
              <div className="text-xs font-bold text-[#808080] mb-2">یادداشت‌های قبلی شما:</div>
              {notesList.map((note, index) => (
                <div key={index} className="bg-[#172554]/60 border border-[#808080]/20 p-3 rounded-xl text-xs text-[#FFFFFF] leading-relaxed">
                  • {note}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
