"use client";

import { useState } from "react";
import {
  MessageSquare, BookOpen, StickyNote, ThumbsUp, Send, Clock, Plus, Trash2,
  ChevronDown, ChevronUp, Download, Link2,
} from "lucide-react";
import { currentLesson, discussionData, notesData } from "@/data/mockData";

// ── Overview ──
function OverviewTab() {
  return (
    <div>
      <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-3">{currentLesson.title}</h3>
      <div className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed whitespace-pre-line">
        {currentLesson.description}
      </div>
      <div className="mt-5 flex flex-wrap gap-3">
        <button className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 dark:bg-primary/20 text-primary rounded-lg text-sm font-medium hover:bg-primary/20 dark:hover:bg-primary/30 transition-colors">
          <Download size={15} /> Tải slide bài giảng
        </button>
        <button className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg text-sm font-medium hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
          <Link2 size={15} /> Source code trên GitHub
        </button>
      </div>
    </div>
  );
}

// ── Discussion / Q&A ──
function DiscussionTab() {
  const [comment, setComment] = useState("");
  const [expandedReplies, setExpandedReplies] = useState([1]);

  const toggleReplies = (id) =>
    setExpandedReplies((prev) => (prev.includes(id) ? prev.filter((r) => r !== id) : [...prev, id]));

  return (
    <div>
      {/* Input */}
      <div className="flex gap-3 mb-6">
        <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-white text-xs font-bold shrink-0">NA</div>
        <div className="flex-1 relative">
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Đặt câu hỏi hoặc thảo luận..."
            rows={3}
            className="w-full border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 rounded-xl px-4 py-3 text-sm text-gray-700 dark:text-gray-200 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary resize-none transition-colors"
          />
          <button
            disabled={!comment.trim()}
            className="absolute bottom-3 right-3 p-2 rounded-lg bg-primary text-white hover:bg-primary-dark disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            <Send size={14} />
          </button>
        </div>
      </div>

      {/* Threads */}
      <div className="space-y-5">
        {discussionData.map((t) => (
          <div key={t.id} className="group">
            <div className="flex gap-3">
              <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${t.user.isInstructor ? "bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-400" : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400"}`}>
                {t.user.initials}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-semibold text-gray-800 dark:text-gray-200">{t.user.name}</span>
                  <span className="text-xs text-gray-400">{t.time}</span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{t.content}</p>
                <div className="flex items-center gap-4 mt-2">
                  <button className="flex items-center gap-1 text-xs text-gray-400 hover:text-primary transition-colors">
                    <ThumbsUp size={13} /> {t.likes}
                  </button>
                  {t.replies.length > 0 && (
                    <button onClick={() => toggleReplies(t.id)} className="flex items-center gap-1 text-xs text-primary hover:text-primary-dark transition-colors">
                      <MessageSquare size={13} /> {t.replies.length} phản hồi
                      {expandedReplies.includes(t.id) ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                    </button>
                  )}
                  <button className="text-xs text-gray-400 hover:text-primary transition-colors">Trả lời</button>
                </div>

                {/* Nested replies */}
                {expandedReplies.includes(t.id) && t.replies.length > 0 && (
                  <div className="mt-3 pl-4 border-l-2 border-gray-100 dark:border-gray-700 space-y-3">
                    {t.replies.map((r) => (
                      <div key={r.id} className="flex gap-3">
                        <div className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 ${r.user.isInstructor ? "bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-400" : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400"}`}>
                          {r.user.initials}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                            <span className="text-sm font-semibold text-gray-800 dark:text-gray-200">{r.user.name}</span>
                            {r.user.isInstructor && (
                              <span className="text-[10px] bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-400 px-1.5 py-0.5 rounded-md font-semibold">Giảng viên</span>
                            )}
                            <span className="text-xs text-gray-400">{r.time}</span>
                          </div>
                          <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{r.content}</p>
                          <button className="flex items-center gap-1 text-xs text-gray-400 hover:text-primary transition-colors mt-1.5">
                            <ThumbsUp size={12} /> {r.likes}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Notes ──
function NotesTab() {
  const [notes, setNotes] = useState(notesData);
  const [newNote, setNewNote] = useState("");
  const [newTs, setNewTs] = useState("");

  const add = () => {
    if (!newNote.trim()) return;
    setNotes([...notes, { id: Date.now(), timestamp: newTs || "--:--", content: newNote }]);
    setNewNote("");
    setNewTs("");
  };

  return (
    <div>
      <div className="flex gap-2 mb-5">
        <div className="flex items-center gap-1.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg px-3 shrink-0">
          <Clock size={14} className="text-gray-400" />
          <input
            value={newTs}
            onChange={(e) => setNewTs(e.target.value)}
            placeholder="00:00"
            className="w-12 text-sm text-gray-700 dark:text-gray-300 bg-transparent focus:outline-none text-center"
          />
        </div>
        <input
          value={newNote}
          onChange={(e) => setNewNote(e.target.value)}
          placeholder="Thêm ghi chú tại thời điểm này..."
          className="flex-1 border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 rounded-lg px-4 py-2.5 text-sm text-gray-700 dark:text-gray-200 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
          onKeyDown={(e) => e.key === "Enter" && add()}
        />
        <button onClick={add} disabled={!newNote.trim()} className="px-3 py-2.5 bg-primary text-white rounded-lg hover:bg-primary-dark disabled:opacity-40 disabled:cursor-not-allowed transition-colors">
          <Plus size={16} />
        </button>
      </div>

      <div className="space-y-2">
        {notes.map((n) => (
          <div key={n.id} className="flex items-start gap-3 p-3 bg-gray-50 dark:bg-gray-800/50 rounded-xl group hover:bg-primary/5 dark:hover:bg-primary/10 transition-colors">
            <button className="text-xs font-mono bg-primary/10 dark:bg-primary/20 text-primary px-2 py-1 rounded-md shrink-0 hover:bg-primary/20 transition-colors">
              {n.timestamp}
            </button>
            <p className="text-sm text-gray-700 dark:text-gray-300 flex-1 leading-relaxed">{n.content}</p>
            <button onClick={() => setNotes(notes.filter((x) => x.id !== n.id))} className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-red-500 transition-all p-1">
              <Trash2 size={14} />
            </button>
          </div>
        ))}
        {notes.length === 0 && (
          <div className="text-center py-10 text-gray-400 dark:text-gray-500 text-sm">
            <StickyNote size={36} className="mx-auto mb-2 text-gray-300 dark:text-gray-600" />
            Chưa có ghi chú nào. Hãy thêm ghi chú đầu tiên!
          </div>
        )}
      </div>
    </div>
  );
}

// ── Tabs Container ──
const tabs = [
  { id: "overview", label: "Tổng quan", icon: BookOpen },
  { id: "discussion", label: "Thảo luận", icon: MessageSquare },
  { id: "notes", label: "Ghi chú", icon: StickyNote },
];

export default function ContentTabs() {
  const [active, setActive] = useState("discussion");

  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 overflow-hidden shadow-sm">
      <div className="flex border-b border-gray-200 dark:border-gray-800">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = active === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActive(tab.id)}
              className={`flex items-center gap-2 px-5 py-3.5 text-sm font-medium transition-colors relative ${
                isActive ? "text-primary" : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
              }`}
            >
              <Icon size={16} />
              <span className="hidden sm:inline">{tab.label}</span>
              {isActive && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />}
            </button>
          );
        })}
      </div>
      <div className="p-5">
        {active === "overview" && <OverviewTab />}
        {active === "discussion" && <DiscussionTab />}
        {active === "notes" && <NotesTab />}
      </div>
    </div>
  );
}
