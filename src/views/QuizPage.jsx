"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock, CheckCircle, XCircle, AlertCircle, PlayCircle } from "lucide-react";
import { quizData } from "@/data/mockData";

export default function QuizPage() {
  const router = useRouter();
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(quizData.timeLimit);

  // Timer
  useEffect(() => {
    if (submitted || timeLeft <= 0) return;
    const t = setInterval(() => setTimeLeft((p) => p - 1), 1000);
    return () => clearInterval(t);
  }, [submitted, timeLeft]);

  const fmtTime = useCallback((s) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;
  }, []);

  const q = quizData.questions[currentQ];
  const total = quizData.totalQuestions;
  const progress = ((currentQ + 1) / total) * 100;
  const isLast = currentQ === total - 1;

  const handleSubmit = () => setSubmitted(true);

  const score = submitted
    ? quizData.questions.reduce((acc, q) => acc + (selected[q.id] === q.correct ? 1 : 0), 0)
    : 0;

  // ── Results screen ──
  if (submitted) {
    const pct = Math.round((score / total) * 100);
    const passed = pct >= 70;
    return (
      <div className="min-h-screen bg-surface dark:bg-gray-950 flex items-center justify-center p-4">
        <div className="max-w-lg w-full bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-xl p-8 text-center">
          <div className={`w-20 h-20 rounded-full mx-auto mb-5 flex items-center justify-center ${passed ? "bg-emerald-100 dark:bg-emerald-900/40" : "bg-red-100 dark:bg-red-900/40"}`}>
            {passed ? <CheckCircle size={40} className="text-emerald-600 dark:text-emerald-400" /> : <XCircle size={40} className="text-red-500 dark:text-red-400" />}
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            {passed ? "Xuất sắc! 🎉" : "Chưa đạt"}
          </h2>
          <p className="text-gray-500 dark:text-gray-400 mb-6">
            Bạn trả lời đúng <span className="font-bold text-gray-800 dark:text-gray-200">{score}/{total}</span> câu hỏi ({pct}%)
          </p>

          {/* Score ring */}
          <div className="relative w-32 h-32 mx-auto mb-8">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="42" fill="none" stroke="currentColor" className="text-gray-200 dark:text-gray-700" strokeWidth="8" />
              <circle
                cx="50" cy="50" r="42" fill="none"
                stroke="currentColor"
                className={passed ? "text-emerald-500" : "text-red-500"}
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={`${pct * 2.64} ${264 - pct * 2.64}`}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-2xl font-bold text-gray-900 dark:text-white">{pct}%</span>
            </div>
          </div>

          {/* Question review */}
          <div className="grid grid-cols-5 gap-2 mb-8">
            {quizData.questions.map((q, i) => {
              const isCorrect = selected[q.id] === q.correct;
              const answered = selected[q.id] !== undefined;
              return (
                <div
                  key={q.id}
                  className={`w-full aspect-square rounded-lg flex items-center justify-center text-sm font-bold ${
                    !answered
                      ? "bg-gray-100 dark:bg-gray-800 text-gray-400"
                      : isCorrect
                      ? "bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400"
                      : "bg-red-100 dark:bg-red-900/40 text-red-500 dark:text-red-400"
                  }`}
                >
                  {i + 1}
                </div>
              );
            })}
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => { setSubmitted(false); setCurrentQ(0); setSelected({}); setTimeLeft(quizData.timeLimit); }}
              className="flex-1 px-5 py-3 border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
            >
              Làm lại
            </button>
            <button
              onClick={() => router.push("/dashboard")}
              className="flex-1 px-5 py-3 bg-primary text-white rounded-xl text-sm font-semibold hover:bg-primary-dark transition-colors"
            >
              Tiếp tục học
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ── Quiz screen ──
  return (
    <div className="min-h-screen bg-surface dark:bg-gray-950">
      {/* Top bar */}
      <header className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 sticky top-0 z-30">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between">
          <button
            onClick={() => router.push("/dashboard")}
            className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-primary transition-colors"
          >
            <ArrowLeft size={18} /> Quay lại
          </button>
          <h1 className="text-sm font-semibold text-gray-800 dark:text-gray-200 hidden sm:block truncate max-w-xs">
            {quizData.title}
          </h1>
          <div className={`flex items-center gap-1.5 text-sm font-mono font-bold ${timeLeft < 60 ? "text-red-500 animate-pulse" : "text-gray-700 dark:text-gray-300"}`}>
            <Clock size={16} />
            {fmtTime(timeLeft)}
          </div>
        </div>
        {/* Progress bar */}
        <div className="h-1 bg-gray-100 dark:bg-gray-800">
          <div className="h-full bg-primary transition-all duration-300" style={{ width: `${progress}%` }} />
        </div>
      </header>

      {/* Question */}
      <main className="max-w-3xl mx-auto px-4 py-8 md:py-12">
        <div className="mb-6 flex items-center gap-3">
          <span className="text-xs font-semibold text-primary bg-primary/10 dark:bg-primary/20 px-3 py-1.5 rounded-lg">
            Câu {currentQ + 1} / {total}
          </span>
          {selected[q.id] !== undefined && (
            <span className="text-xs text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
              <CheckCircle size={12} /> Đã chọn
            </span>
          )}
        </div>

        <h2 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-8 leading-snug">
          {q.question}
        </h2>

        {/* Options */}
        <div className="space-y-3">
          {q.options.map((opt, i) => {
            const isSelected = selected[q.id] === i;
            return (
              <button
                key={i}
                onClick={() => setSelected({ ...selected, [q.id]: i })}
                className={`w-full text-left p-4 md:p-5 rounded-xl border-2 transition-all duration-200 flex items-center gap-4 group ${
                  isSelected
                    ? "border-primary bg-primary/5 dark:bg-primary/10 shadow-sm"
                    : "border-gray-200 dark:border-gray-700 hover:border-primary/40 hover:bg-gray-50 dark:hover:bg-gray-800/50"
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold shrink-0 transition-colors ${
                    isSelected
                      ? "bg-primary text-white"
                      : "bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 group-hover:bg-primary/10 group-hover:text-primary"
                  }`}
                >
                  {String.fromCharCode(65 + i)}
                </div>
                <span className={`text-sm md:text-base ${isSelected ? "text-primary font-medium" : "text-gray-700 dark:text-gray-300"}`}>
                  {opt}
                </span>
              </button>
            );
          })}
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-10 pt-6 border-t border-gray-200 dark:border-gray-800">
          <button
            onClick={() => setCurrentQ(Math.max(0, currentQ - 1))}
            disabled={currentQ === 0}
            className="flex items-center gap-2 px-5 py-3 rounded-xl border border-gray-200 dark:border-gray-700 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            <ArrowLeft size={16} /> Câu trước
          </button>

          {/* Question dots */}
          <div className="hidden md:flex items-center gap-1.5">
            {quizData.questions.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentQ(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  i === currentQ
                    ? "bg-primary w-6"
                    : selected[quizData.questions[i].id] !== undefined
                    ? "bg-primary/40"
                    : "bg-gray-300 dark:bg-gray-600"
                }`}
              />
            ))}
          </div>

          {isLast ? (
            <button
              onClick={handleSubmit}
              className="flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-xl text-sm font-semibold hover:bg-primary-dark shadow-lg shadow-primary/25 transition-all"
            >
              Nộp bài <CheckCircle size={16} />
            </button>
          ) : (
            <button
              onClick={() => setCurrentQ(Math.min(total - 1, currentQ + 1))}
              className="flex items-center gap-2 px-5 py-3 bg-primary text-white rounded-xl text-sm font-semibold hover:bg-primary-dark transition-colors"
            >
              Câu tiếp <ArrowRight size={16} />
            </button>
          )}
        </div>
      </main>
    </div>
  );
}
