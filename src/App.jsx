import { useState, useEffect } from "react";
import { Navbar } from "./components/Layout";
import HomePage from "./pages/HomePage";
import DashboardPage from "./pages/DashboardPage";
import QuizPage from "./pages/QuizPage";
import LiveCallPage from "./pages/LiveCallPage";

function App() {
  const [page, setPage] = useState("home");
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  const navigate = (p) => setPage(p);

  // Pages that use their own full-screen layout
  if (page === "dashboard") {
    return (
      <div className={darkMode ? "dark" : ""}>
        <DashboardPage darkMode={darkMode} setDarkMode={setDarkMode} onNavigate={navigate} />
      </div>
    );
  }

  if (page === "quiz") {
    return (
      <div className={darkMode ? "dark" : ""}>
        <div className="bg-surface dark:bg-gray-950 min-h-screen">
          <QuizPage onNavigate={navigate} />
        </div>
      </div>
    );
  }

  if (page === "live") {
    return (
      <div className={darkMode ? "dark" : ""}>
        <LiveCallPage onNavigate={navigate} />
      </div>
    );
  }

  // Homepage with shared Navbar
  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors">
        <Navbar darkMode={darkMode} setDarkMode={setDarkMode} onNavigate={navigate} currentPage={page} />
        <HomePage onNavigate={navigate} />
      </div>
    </div>
  );
}

export default App;
