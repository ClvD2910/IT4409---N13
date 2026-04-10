import { useState } from "react";
import { DashboardHeader, CourseSidebar } from "../components/Layout";
import VideoPlayer from "../components/VideoPlayer";
import ContentTabs from "../components/ContentTabs";
import { currentLesson } from "../data/mockData";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function DashboardPage({ darkMode, setDarkMode, onNavigate }) {
  const [activeLesson, setActiveLesson] = useState(202);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      <DashboardHeader
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onNavigate={onNavigate}
      />

      <div className="flex flex-1 overflow-hidden relative">
        {sidebarOpen && (
          <div onClick={() => setSidebarOpen(false)} className="fixed inset-0 bg-black/30 z-10 lg:hidden top-14" />
        )}

        <CourseSidebar
          activeLesson={activeLesson}
          setActiveLesson={(id) => { setActiveLesson(id); setSidebarOpen(false); }}
          sidebarOpen={sidebarOpen}
          onNavigate={onNavigate}
        />

        <main className="flex-1 overflow-y-auto bg-surface dark:bg-gray-950">
          <div className="max-w-4xl mx-auto p-4 md:p-6 space-y-5">
            {/* Title bar */}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-primary font-semibold mb-1">Module 2: Components & Props</p>
                <h2 className="text-lg md:text-xl font-bold text-gray-800 dark:text-white">{currentLesson.title}</h2>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-2 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-700 dark:hover:text-gray-200 transition-colors">
                  <ChevronLeft size={18} />
                </button>
                <button className="p-2 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-700 dark:hover:text-gray-200 transition-colors">
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>

            <VideoPlayer />
            <ContentTabs />
          </div>
        </main>
      </div>
    </div>
  );
}
