import React, { useState, useEffect } from "react";
import { Sparkles, Loader2, Heart } from "lucide-react";

const LOADING_MESSAGES = [
  "⏳ กำลังอ่านพลังวันเกิดของคุณ…",
  "🔍 กำลังเช็ก vibe ชื่อของคุณ…",
  "🪐 จักรวาลกำลังประมวลผล อย่าเพิ่งหนีนะ…",
  "🔮 กำลังสแกนพลังเลขศาสตร์แบบลึกซึ้ง…",
  "💖 กำลังแอบส่องดวงหัวใจแกช่วงนี้…",
  "🌸 กำลังรวบรวมคำเตือนสไตล์เพื่อนสาวสุดรู้ใจ…",
];

export const LoadingScreen: React.FC = () => {
  const [msgIdx, setMsgIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setMsgIdx((prev) => (prev + 1) % LOADING_MESSAGES.length);
    }, 2400);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen pastel-hero-bg flex flex-col items-center justify-center p-6 text-slate-700 font-sans">
      <div className="max-w-md w-full pastel-card rounded-3xl p-8 sm:p-12 shadow-xl shadow-pink-500/10 text-center relative flex flex-col items-center">
        <div className="bg-gradient-to-tr from-pink-400 to-purple-400 text-white p-4 rounded-full mb-8 shadow-lg shadow-pink-500/25 animate-bounce duration-1000">
          <Loader2 className="w-10 h-10 animate-spin text-white" />
        </div>

        <h3 className="text-xl sm:text-2xl font-semibold text-slate-800 mb-6 min-h-[64px] flex items-center justify-center tracking-tight">
          {LOADING_MESSAGES[msgIdx]}
        </h3>

        <div className="w-full bg-pink-100 rounded-full h-3 p-0.5 mt-2 overflow-hidden shadow-inner">
          <div
            className="bg-gradient-to-r from-pink-500 to-purple-500 h-full rounded-full transition-all duration-700 ease-out shadow"
            style={{ width: `${((msgIdx + 1) / LOADING_MESSAGES.length) * 100}%` }}
          />
        </div>

        <p className="mt-8 font-normal text-xs sm:text-sm text-slate-500 flex items-center gap-1.5 justify-center">
          <Heart className="w-4 h-4 text-pink-400 fill-pink-400 animate-pulse" />
          <span>เพื่อนสาวกำลังคำนวณลัคนาและเลขศาสตร์ให้แกอย่างตั้งใจสุดๆ</span>
        </p>
      </div>
    </div>
  );
};
