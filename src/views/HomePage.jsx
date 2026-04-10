"use client";

import { useRouter } from "next/navigation";
import {
  Search, ArrowRight, Star, Users, BookOpen, Award, PlayCircle, TrendingUp,
  Monitor, Briefcase, Palette, Megaphone, Globe, BarChart3, ChevronRight,
} from "lucide-react";
import { categories, featuredCourses } from "@/data/mockData";

const iconMap = { Monitor, Briefcase, Palette, Megaphone, Globe, BarChart3 };

const stats = [
  { icon: Users, value: "50,000+", label: "Học viên" },
  { icon: BookOpen, value: "1,200+", label: "Khóa học" },
  { icon: Award, value: "300+", label: "Giảng viên" },
  { icon: TrendingUp, value: "95%", label: "Hài lòng" },
];

export default function HomePage() {
  const router = useRouter();
  const onNavigate = (key) => router.push(key === "home" ? "/" : `/${key}`);
  return (
    <div className="min-h-screen">
      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-white to-blue-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-24 flex flex-col lg:flex-row items-center gap-12">
          {/* Left */}
          <div className="flex-1 text-center lg:text-left max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 dark:bg-primary/20 text-primary rounded-full text-sm font-medium mb-6">
              <TrendingUp size={14} /> Nền tảng #1 Việt Nam
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 dark:text-white leading-tight tracking-tight">
              Học mọi lúc,{" "}
              <span className="text-primary">mọi nơi</span>
            </h1>
            <p className="mt-5 text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-lg mx-auto lg:mx-0">
              Khám phá hàng nghìn khóa học chất lượng cao từ các giảng viên hàng đầu.
              Học qua video, làm quiz, tham gia lớp học trực tiếp.
            </p>

            {/* Search */}
            <div className="mt-8 flex flex-col sm:flex-row gap-3 max-w-lg mx-auto lg:mx-0">
              <div className="flex-1 relative">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Tìm kiếm khóa học, chủ đề..."
                  className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm text-gray-700 dark:text-gray-200 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary shadow-sm transition-colors"
                />
              </div>
              <button className="px-6 py-3.5 bg-primary hover:bg-primary-dark text-white rounded-xl text-sm font-semibold shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all flex items-center justify-center gap-2">
                Khám phá <ArrowRight size={16} />
              </button>
            </div>

            {/* Stats */}
            <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {stats.map((s, i) => (
                <div key={i} className="text-center lg:text-left">
                  <div className="flex items-center justify-center lg:justify-start gap-2 mb-1">
                    <s.icon size={16} className="text-primary" />
                    <span className="text-xl font-bold text-gray-900 dark:text-white">{s.value}</span>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Illustration placeholder */}
          <div className="flex-1 max-w-md w-full hidden lg:block">
            <div className="relative">
              <div className="w-full aspect-square bg-gradient-to-br from-primary/20 to-blue-200 dark:from-primary/30 dark:to-blue-900/40 rounded-3xl flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 bg-white dark:bg-gray-800 rounded-2xl flex items-center justify-center mx-auto shadow-xl mb-4">
                    <PlayCircle size={48} className="text-primary" />
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 text-sm font-medium">Bắt đầu học ngay</p>
                </div>
              </div>
              {/* Floating cards */}
              <div className="absolute -top-4 -right-4 bg-white dark:bg-gray-800 rounded-xl p-3 shadow-lg border border-gray-100 dark:border-gray-700">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-emerald-100 dark:bg-emerald-900/40 rounded-full flex items-center justify-center">
                    <Award size={16} className="text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-800 dark:text-gray-200">Chứng chỉ</p>
                    <p className="text-[10px] text-gray-400">Được công nhận</p>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-3 -left-3 bg-white dark:bg-gray-800 rounded-xl p-3 shadow-lg border border-gray-100 dark:border-gray-700">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-primary/10 dark:bg-primary/20 rounded-full flex items-center justify-center">
                    <Users size={16} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-800 dark:text-gray-200">50K+ Học viên</p>
                    <p className="text-[10px] text-gray-400">Đang hoạt động</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Categories ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">Danh mục khóa học</h2>
            <p className="text-gray-500 dark:text-gray-400 mt-1 text-sm">Khám phá các lĩnh vực bạn quan tâm</p>
          </div>
          <button className="hidden sm:flex items-center gap-1 text-sm text-primary font-medium hover:underline">
            Xem tất cả <ChevronRight size={16} />
          </button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat) => {
            const Icon = iconMap[cat.icon];
            return (
              <button
                key={cat.id}
                className="flex flex-col items-center gap-3 p-5 bg-white dark:bg-gray-800/50 border border-gray-100 dark:border-gray-800 rounded-2xl hover:shadow-lg hover:border-primary/30 hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${cat.color} group-hover:scale-110 transition-transform`}>
                  <Icon size={22} />
                </div>
                <div className="text-center">
                  <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">{cat.name}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{cat.count} khóa học</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* ── Featured Courses ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">Khóa học nổi bật</h2>
            <p className="text-gray-500 dark:text-gray-400 mt-1 text-sm">Được yêu thích nhất bởi học viên</p>
          </div>
          <button className="hidden sm:flex items-center gap-1 text-sm text-primary font-medium hover:underline">
            Xem tất cả <ChevronRight size={16} />
          </button>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {featuredCourses.map((course) => (
            <button
              key={course.id}
              onClick={() => onNavigate("dashboard")}
              className="bg-white dark:bg-gray-800/50 border border-gray-100 dark:border-gray-800 rounded-2xl overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-left group"
            >
              {/* Thumbnail */}
              <div className="aspect-video bg-gradient-to-br from-primary/10 to-blue-100 dark:from-primary/20 dark:to-blue-900/30 flex items-center justify-center relative">
                <PlayCircle size={40} className="text-primary/40 group-hover:text-primary/70 group-hover:scale-110 transition-all" />
                <span className="absolute top-3 left-3 text-[10px] font-semibold bg-white dark:bg-gray-800 text-primary px-2 py-1 rounded-md shadow">
                  {course.category}
                </span>
                <span className="absolute top-3 right-3 text-[10px] font-medium bg-gray-900/60 text-white px-2 py-1 rounded-md">
                  {course.level}
                </span>
              </div>
              {/* Info */}
              <div className="p-4">
                <h3 className="font-semibold text-gray-800 dark:text-gray-100 group-hover:text-primary transition-colors line-clamp-2">
                  {course.title}
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{course.instructor}</p>
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex items-center gap-1">
                    <Star size={13} className="text-amber-400 fill-amber-400" />
                    <span className="text-sm font-semibold text-gray-800 dark:text-gray-200">{course.rating}</span>
                  </div>
                  <span className="text-xs text-gray-400">({course.reviews.toLocaleString()})</span>
                  <span className="text-xs text-gray-400 ml-auto flex items-center gap-1">
                    <Users size={12} /> {course.enrolled.toLocaleString()}
                  </span>
                </div>
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100 dark:border-gray-700">
                  <span className="text-lg font-bold text-primary">{course.price}</span>
                  <span className="text-xs bg-primary/10 dark:bg-primary/20 text-primary px-3 py-1.5 rounded-lg font-medium group-hover:bg-primary group-hover:text-white transition-colors">
                    Đăng ký
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="bg-gradient-to-r from-primary to-blue-600 rounded-3xl p-8 md:p-14 text-center text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMSIgZmlsbD0id2hpdGUiIGZpbGwtb3BhY2l0eT0iMC4xIi8+PC9zdmc+')] opacity-50" />
          <div className="relative">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Sẵn sàng bắt đầu hành trình?</h2>
            <p className="text-white/80 text-lg max-w-xl mx-auto mb-8">
              Tham gia cùng 50,000+ học viên và nâng cao kỹ năng của bạn ngay hôm nay.
            </p>
            <button
              onClick={() => onNavigate("dashboard")}
              className="px-8 py-4 bg-white text-primary font-bold rounded-xl hover:bg-gray-100 transition-colors shadow-xl text-sm"
            >
              Bắt đầu học miễn phí
            </button>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-500 dark:text-gray-400">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-primary rounded-lg flex items-center justify-center">
              <PlayCircle size={14} className="text-white" />
            </div>
            <span className="font-bold text-gray-800 dark:text-white">EduSpace</span>
          </div>
          <p>© 2026 EduSpace. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
