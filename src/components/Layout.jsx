"use client";

import { useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import {
  PlayCircle,
  Menu,
  X,
  ArrowLeft,
  Sun,
  Moon,
  Search,
  Bell,
  ChevronDown,
  CheckCircle2,
  Circle,
  HelpCircle,
  FileText,
  Video,
} from "lucide-react";
import { courseData, currentUser } from "@/data/mockData";
import { useTheme } from "@/components/ThemeProvider";

const navRoutes = {
  home: "/",
  dashboard: "/dashboard",
  quiz: "/quiz",
  live: "/live",
};

const routeKeys = {
  "/": "home",
  "/dashboard": "dashboard",
  "/quiz": "quiz",
  "/live": "live",
};

// ─── Navbar (used on Landing page) ───
export function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const { darkMode, setDarkMode } = useTheme();
  const currentPage = routeKeys[pathname] || "home";
  const onNavigate = (key) => router.push(navRoutes[key] || "/");
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/80 dark:bg-gray-900/80 backdrop-blur border-b border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto flex items-center justify-between h-16 px-4 sm:px-6">
        {/* Logo */}
        <button onClick={() => onNavigate("home")} className="flex items-center gap-2 shrink-0">
          <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center">
            <PlayCircle size={20} className="text-white" />
          </div>
          <span className="text-xl font-bold text-gray-900 dark:text-white">EduSpace</span>
        </button>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {[
            { key: "home", label: "Trang chủ" },
            { key: "dashboard", label: "Lớp học" },
            { key: "quiz", label: "Bài kiểm tra" },
            { key: "live", label: "Live Session" },
          ].map((item) => (
            <button
              key={item.key}
              onClick={() => onNavigate(item.key)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                currentPage === item.key
                  ? "bg-primary/10 text-primary dark:bg-primary/20"
                  : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button className="hidden sm:flex p-2 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors relative">
            <Bell size={18} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
          </button>
          <div
            onClick={() => onNavigate("dashboard")}
            className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-white text-xs font-bold cursor-pointer"
          >
            {currentUser.initials}
          </div>
          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <div className="md:hidden border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 px-4 py-3 space-y-1">
          {[
            { key: "home", label: "Trang chủ" },
            { key: "dashboard", label: "Lớp học" },
            { key: "quiz", label: "Bài kiểm tra" },
            { key: "live", label: "Live Session" },
          ].map((item) => (
            <button
              key={item.key}
              onClick={() => { onNavigate(item.key); setMobileOpen(false); }}
              className={`block w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                currentPage === item.key
                  ? "bg-primary/10 text-primary"
                  : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}

// ─── Dashboard Header (inside classroom) ───
export function DashboardHeader({ sidebarOpen, setSidebarOpen }) {
  const router = useRouter();
  const { darkMode, setDarkMode } = useTheme();
  const onNavigate = (key) => router.push(navRoutes[key] || "/");
  return (
    <header className="h-14 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 flex items-center px-4 gap-3 shrink-0 z-30">
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="lg:hidden p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 transition-colors"
      >
        {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      <button onClick={() => onNavigate("home")} className="flex items-center gap-2 shrink-0">
        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
          <PlayCircle size={16} className="text-white" />
        </div>
        <span className="font-bold text-gray-800 dark:text-white hidden sm:inline text-sm">EduSpace</span>
      </button>

      <div className="hidden sm:block w-px h-6 bg-gray-200 dark:bg-gray-700" />

      <h1 className="text-sm font-medium text-gray-700 dark:text-gray-300 truncate hidden sm:block max-w-[280px]">
        {courseData.title}
      </h1>

      <div className="flex-1" />

      {/* Progress */}
      <div className="hidden md:flex items-center gap-2 shrink-0">
        <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">{courseData.progress}%</span>
        <div className="w-28 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          <div className="h-full bg-primary rounded-full transition-all" style={{ width: `${courseData.progress}%` }} />
        </div>
      </div>

      <button
        onClick={() => onNavigate("home")}
        className="hidden sm:flex items-center gap-1.5 text-sm text-gray-600 dark:text-gray-400 hover:text-primary transition-colors shrink-0"
      >
        <ArrowLeft size={16} />
        <span className="hidden md:inline">Dashboard</span>
      </button>

      <button
        onClick={() => setDarkMode(!darkMode)}
        className="p-2 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
      >
        {darkMode ? <Sun size={16} /> : <Moon size={16} />}
      </button>

      <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white text-xs font-bold shrink-0 cursor-pointer">
        {currentUser.initials}
      </div>
    </header>
  );
}

// ─── Course Sidebar (Accordion) ───
const lessonIcons = { video: PlayCircle, quiz: HelpCircle, document: FileText, live: Video };
const lessonColors = {
  video: "text-blue-500",
  quiz: "text-amber-500",
  document: "text-emerald-500",
  live: "text-rose-500",
};

export function CourseSidebar({ activeLesson, setActiveLesson, sidebarOpen }) {
  const router = useRouter();
  const onNavigate = (key) => router.push(navRoutes[key] || "/");
  const [expanded, setExpanded] = useState([1, 2]);

  const toggle = (id) =>
    setExpanded((prev) => (prev.includes(id) ? prev.filter((m) => m !== id) : [...prev, id]));

  return (
    <aside
      className={`
        fixed lg:static inset-y-0 left-0 z-20 w-72 bg-white dark:bg-gray-900
        border-r border-gray-200 dark:border-gray-800
        transform transition-transform duration-200 ease-in-out
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0 top-14 overflow-y-auto
      `}
    >
      <div className="p-4 border-b border-gray-100 dark:border-gray-800">
        <h2 className="text-sm font-semibold text-gray-800 dark:text-gray-200">Nội dung khóa học</h2>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
          {courseData.modules.reduce((a, m) => a + m.lessons.length, 0)} bài học •{" "}
          {courseData.modules.reduce((a, m) => a + m.lessons.filter((l) => l.completed).length, 0)} hoàn thành
        </p>
      </div>

      <div className="pb-4">
        {courseData.modules.map((mod) => {
          const isOpen = expanded.includes(mod.id);
          const done = mod.lessons.filter((l) => l.completed).length;
          return (
            <div key={mod.id}>
              <button
                onClick={() => toggle(mod.id)}
                className="w-full flex items-center gap-2 px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors text-left"
              >
                <ChevronDown
                  size={16}
                  className={`text-gray-400 shrink-0 transition-transform duration-200 ${isOpen ? "" : "-rotate-90"}`}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-800 dark:text-gray-200 truncate">{mod.title}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{done}/{mod.lessons.length}</p>
                </div>
              </button>
              {isOpen && (
                <div className="pb-1">
                  {mod.lessons.map((lesson) => {
                    const Icon = lessonIcons[lesson.type];
                    const active = activeLesson === lesson.id;
                    return (
                      <button
                        key={lesson.id}
                        onClick={() => {
                          setActiveLesson(lesson.id);
                          if (lesson.type === "quiz") onNavigate("quiz");
                          else if (lesson.type === "live") onNavigate("live");
                          else onNavigate("dashboard");
                        }}
                        className={`w-full flex items-center gap-2.5 pl-10 pr-4 py-2.5 text-left transition-colors ${
                          active
                            ? "bg-primary/5 dark:bg-primary/10 border-r-2 border-primary"
                            : "hover:bg-gray-50 dark:hover:bg-gray-800/50"
                        }`}
                      >
                        {lesson.completed ? (
                          <CheckCircle2 size={16} className="text-emerald-500 shrink-0" />
                        ) : (
                          <Circle size={16} className="text-gray-300 dark:text-gray-600 shrink-0" />
                        )}
                        <Icon size={15} className={`${lessonColors[lesson.type]} shrink-0`} />
                        <div className="flex-1 min-w-0">
                          <p className={`text-sm truncate ${active ? "text-primary font-medium" : "text-gray-700 dark:text-gray-300"}`}>
                            {lesson.title}
                          </p>
                          <p className="text-xs text-gray-400">{lesson.duration}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </aside>
  );
}
