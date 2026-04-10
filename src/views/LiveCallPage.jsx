"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Mic, MicOff, Video, VideoOff, Monitor, PhoneOff, Hand, MessageSquare,
  Users, MoreHorizontal, Send, X, ChevronRight, PlayCircle, Maximize2,
} from "lucide-react";
import { liveSessionData } from "@/data/mockData";

export default function LiveCallPage() {
  const router = useRouter();
  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(true);
  const [handRaised, setHandRaised] = useState(false);
  const [chatOpen, setChatOpen] = useState(true);
  const [chatMsg, setChatMsg] = useState("");
  const [messages, setMessages] = useState(liveSessionData.chatMessages);
  const [activePanel, setActivePanel] = useState("chat"); // chat | participants

  const sendMessage = () => {
    if (!chatMsg.trim()) return;
    setMessages([...messages, { id: Date.now(), user: "Nguyễn Văn An", time: "Vừa xong", message: chatMsg }]);
    setChatMsg("");
  };

  return (
    <div className="h-screen flex flex-col bg-gray-950 text-white overflow-hidden">
      {/* Top bar */}
      <header className="h-14 bg-gray-900 border-b border-gray-800 flex items-center px-4 gap-3 shrink-0 z-10">
        <button onClick={() => router.push("/dashboard")} className="flex items-center gap-2 shrink-0">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <PlayCircle size={16} className="text-white" />
          </div>
          <span className="font-bold text-white hidden sm:inline text-sm">EduSpace</span>
        </button>
        <div className="hidden sm:block w-px h-6 bg-gray-700" />
        <div className="flex-1 min-w-0">
          <h1 className="text-sm font-semibold text-white truncate">{liveSessionData.title}</h1>
          <p className="text-xs text-gray-400 flex items-center gap-1">
            <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" /> Đang phát trực tiếp
            • {liveSessionData.participants.length + 1} người tham gia
          </p>
        </div>
        <button
          onClick={() => setChatOpen(!chatOpen)}
          className={`p-2 rounded-lg transition-colors ${chatOpen ? "bg-primary/20 text-primary" : "text-gray-400 hover:bg-gray-800"}`}
        >
          <MessageSquare size={18} />
        </button>
      </header>

      {/* Main area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Video area */}
        <div className="flex-1 flex flex-col p-3 gap-3 overflow-hidden">
          {/* Main speaker */}
          <div className="flex-1 bg-gray-800 rounded-2xl flex items-center justify-center relative overflow-hidden min-h-0">
            <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900" />
            <div className="relative text-center">
              <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4 ring-4 ring-primary/30">
                <span className="text-3xl md:text-4xl font-bold text-primary">TT</span>
              </div>
              <p className="text-lg font-semibold">{liveSessionData.instructor.name}</p>
              <p className="text-sm text-gray-400 mt-1">Giảng viên • Đang trình bày</p>
            </div>
            <button className="absolute top-3 right-3 p-2 rounded-lg bg-gray-900/60 text-gray-300 hover:bg-gray-900/80 hover:text-white transition-colors">
              <Maximize2 size={16} />
            </button>
            <div className="absolute bottom-3 left-3 flex items-center gap-2">
              <span className="text-xs bg-red-600 px-2 py-1 rounded-md font-semibold flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" /> LIVE
              </span>
              <span className="text-xs bg-gray-900/70 px-2 py-1 rounded-md">01:23:45</span>
            </div>
          </div>

          {/* Participant grid */}
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2 shrink-0">
            {liveSessionData.participants.map((p) => (
              <div
                key={p.id}
                className="aspect-video bg-gray-800 rounded-xl flex items-center justify-center relative group hover:ring-2 hover:ring-primary/40 transition-all"
              >
                {p.hasCamera ? (
                  <div className="w-full h-full bg-gradient-to-br from-gray-700 to-gray-800 rounded-xl flex items-center justify-center">
                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gray-600 flex items-center justify-center">
                      <span className="text-xs md:text-sm font-bold text-gray-300">{p.initials}</span>
                    </div>
                  </div>
                ) : (
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gray-700 flex items-center justify-center">
                    <span className="text-xs md:text-sm font-bold text-gray-400">{p.initials}</span>
                  </div>
                )}
                {/* Name badge */}
                <div className="absolute bottom-1 left-1 right-1 flex items-center justify-between">
                  <span className="text-[10px] text-white/80 bg-gray-900/70 px-1.5 py-0.5 rounded truncate max-w-[80%]">
                    {p.name.split(" ").pop()}
                  </span>
                  {p.isMuted && <MicOff size={10} className="text-red-400 shrink-0" />}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right sidebar (Chat / Participants) */}
        {chatOpen && (
          <div className="w-80 bg-gray-900 border-l border-gray-800 flex flex-col shrink-0 hidden md:flex">
            {/* Panel tabs */}
            <div className="flex border-b border-gray-800">
              <button
                onClick={() => setActivePanel("chat")}
                className={`flex-1 py-3 text-sm font-medium transition-colors flex items-center justify-center gap-1.5 ${
                  activePanel === "chat" ? "text-primary border-b-2 border-primary" : "text-gray-400 hover:text-gray-300"
                }`}
              >
                <MessageSquare size={14} /> Chat
              </button>
              <button
                onClick={() => setActivePanel("participants")}
                className={`flex-1 py-3 text-sm font-medium transition-colors flex items-center justify-center gap-1.5 ${
                  activePanel === "participants" ? "text-primary border-b-2 border-primary" : "text-gray-400 hover:text-gray-300"
                }`}
              >
                <Users size={14} /> Thành viên ({liveSessionData.participants.length + 1})
              </button>
            </div>

            {activePanel === "chat" ? (
              <>
                {/* Chat messages */}
                <div className="flex-1 overflow-y-auto p-3 space-y-3">
                  {messages.map((m) => (
                    <div key={m.id} className="group">
                      <div className="flex items-baseline gap-2 mb-0.5">
                        <span className={`text-xs font-semibold ${m.isInstructor ? "text-amber-400" : "text-gray-300"}`}>
                          {m.user.split(" ").pop()}
                        </span>
                        <span className="text-[10px] text-gray-500">{m.time}</span>
                      </div>
                      <p className="text-sm text-gray-300 leading-relaxed">{m.message}</p>
                    </div>
                  ))}
                </div>
                {/* Chat input */}
                <div className="p-3 border-t border-gray-800">
                  <div className="flex gap-2">
                    <input
                      value={chatMsg}
                      onChange={(e) => setChatMsg(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                      placeholder="Nhập tin nhắn..."
                      className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-colors"
                    />
                    <button
                      onClick={sendMessage}
                      disabled={!chatMsg.trim()}
                      className="p-2.5 bg-primary rounded-lg text-white hover:bg-primary-dark disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                    >
                      <Send size={16} />
                    </button>
                  </div>
                </div>
              </>
            ) : (
              /* Participants list */
              <div className="flex-1 overflow-y-auto p-3 space-y-1">
                {/* Instructor */}
                <div className="flex items-center gap-3 p-2.5 rounded-lg bg-amber-500/10">
                  <div className="w-9 h-9 rounded-full bg-primary/20 flex items-center justify-center">
                    <span className="text-xs font-bold text-primary">{liveSessionData.instructor.initials}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white truncate">{liveSessionData.instructor.name}</p>
                    <p className="text-[10px] text-amber-400">Giảng viên</p>
                  </div>
                </div>
                {/* Students */}
                {liveSessionData.participants.map((p) => (
                  <div key={p.id} className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-gray-800 transition-colors">
                    <div className="w-9 h-9 rounded-full bg-gray-700 flex items-center justify-center">
                      <span className="text-xs font-bold text-gray-300">{p.initials}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-300 truncate">{p.name}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      {p.isMuted ? <MicOff size={13} className="text-red-400" /> : <Mic size={13} className="text-emerald-400" />}
                      {p.hasCamera ? <Video size={13} className="text-emerald-400" /> : <VideoOff size={13} className="text-red-400" />}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Bottom controls */}
      <div className="h-20 bg-gray-900 border-t border-gray-800 flex items-center justify-center gap-3 px-4 shrink-0">
        <button
          onClick={() => setMicOn(!micOn)}
          className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${
            micOn ? "bg-gray-700 hover:bg-gray-600 text-white" : "bg-red-500 hover:bg-red-600 text-white"
          }`}
        >
          {micOn ? <Mic size={20} /> : <MicOff size={20} />}
        </button>
        <button
          onClick={() => setCamOn(!camOn)}
          className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${
            camOn ? "bg-gray-700 hover:bg-gray-600 text-white" : "bg-red-500 hover:bg-red-600 text-white"
          }`}
        >
          {camOn ? <Video size={20} /> : <VideoOff size={20} />}
        </button>
        <button className="w-12 h-12 rounded-2xl bg-gray-700 hover:bg-gray-600 text-white flex items-center justify-center transition-colors">
          <Monitor size={20} />
        </button>
        <button
          onClick={() => setHandRaised(!handRaised)}
          className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${
            handRaised ? "bg-amber-500 hover:bg-amber-600 text-white" : "bg-gray-700 hover:bg-gray-600 text-white"
          }`}
        >
          <Hand size={20} />
        </button>
        <button className="w-12 h-12 rounded-2xl bg-gray-700 hover:bg-gray-600 text-white flex items-center justify-center transition-colors md:hidden" onClick={() => setChatOpen(!chatOpen)}>
          <MessageSquare size={20} />
        </button>
        <div className="w-px h-8 bg-gray-700 mx-1" />
        <button
          onClick={() => router.push("/dashboard")}
          className="h-12 px-6 rounded-2xl bg-red-500 hover:bg-red-600 text-white flex items-center justify-center gap-2 text-sm font-semibold transition-colors"
        >
          <PhoneOff size={18} />
          <span className="hidden sm:inline">Rời phòng</span>
        </button>
      </div>
    </div>
  );
}
