import React from "react";
import { Sparkles, ArrowRight, Stars, Heart } from "lucide-react";

interface HeroSectionProps {
  onStart: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onStart }) => {
  return (
    <div className="relative min-h-screen pastel-hero-bg text-slate-700 flex flex-col items-center justify-center p-4 sm:p-8 overflow-hidden font-sans">
      {/* Soft pastel floating decorative blobs */}
      <div className="absolute top-12 left-8 w-64 h-64 bg-pink-200/50 rounded-full blur-3xl pointer-events-none animate-pulse" />
      <div className="absolute bottom-12 right-8 w-72 h-72 bg-purple-200/50 rounded-full blur-3xl pointer-events-none animate-pulse delay-700" />
      <div className="absolute top-1/3 right-1/4 w-48 h-48 bg-sky-200/40 rounded-full blur-2xl pointer-events-none" />

      {/* Cute floating badges */}
      <div className="absolute top-8 left-6 sm:left-16 bg-white/80 backdrop-blur border border-pink-200/80 px-4 py-2 rounded-full shadow-lg shadow-pink-500/5 flex items-center gap-2 text-pink-600 font-medium text-sm animate-bounce duration-1000">
        <Heart className="w-4 h-4 fill-pink-400 text-pink-400" />
        <span>เพื่อนสาวรู้ใจ 100%</span>
      </div>
      <div className="absolute bottom-10 right-6 sm:right-16 bg-white/80 backdrop-blur border border-purple-200/80 px-4 py-2 rounded-full shadow-lg shadow-purple-500/5 flex items-center gap-2 text-purple-600 font-medium text-sm">
        <Stars className="w-4 h-4 text-purple-500" />
        <span>คำทำนายเป๊ะเวอร์</span>
      </div>

      <div className="max-w-2xl w-full pastel-card rounded-3xl p-8 sm:p-14 relative z-10 text-center flex flex-col items-center my-auto mx-4">
        {/* Top badge */}
        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold px-5 py-2 rounded-full shadow-md shadow-pink-500/20 text-xs sm:text-sm tracking-wide mb-6">
          <Sparkles className="w-4 h-4 text-yellow-200 animate-spin" style={{ animationDuration: '4s' }} />
          <span>ดูดวงเป๊ะเวอร์</span>
        </div>

        {/* Main Title */}
        <h1 className="text-4xl sm:text-6xl font-bold tracking-tight mb-6 text-slate-800 leading-tight">
          ดูดวงแบบรู้ใจ <br />
          <span className="pastel-gradient-text inline-block mt-1">
            ไม่พูดลอยๆ
          </span>
        </h1>

        {/* Description */}
        <p className="text-base sm:text-xl font-normal text-slate-600 max-w-lg mx-auto mb-8 leading-relaxed">
          “ใส่วันเกิด เวลาเกิด และชื่อของคุณ <br className="hidden sm:block"/>
          แล้วมาดูกันว่า <span className="font-semibold text-pink-600 underline decoration-pink-300 decoration-2 underline-offset-4">จักรวาลกำลังบอกอะไรอยู่</span> คุยกันสบายๆ เหมือนเพื่อนสาวที่รู้ใจ”
        </p>

        {/* Feature tags */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10 text-xs sm:text-sm font-medium">
          <span className="bg-pink-50 text-pink-700 border border-pink-200/80 px-4 py-1.5 rounded-full shadow-sm">
            🌸 โหราศาสตร์วันเกิด
          </span>
          <span className="bg-purple-50 text-purple-700 border border-purple-200/80 px-4 py-1.5 rounded-full shadow-sm">
            🔮 ถอดพลังชื่อ-นามสกุล
          </span>
          <span className="bg-sky-50 text-sky-700 border border-sky-200/80 px-4 py-1.5 rounded-full shadow-sm">
            💫 จิตวิทยาเชิงลึก
          </span>
        </div>

        {/* CTA Button */}
        <button
          onClick={onStart}
          className="group relative w-full sm:w-auto min-w-[260px] bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 hover:from-pink-600 hover:to-indigo-600 text-white font-semibold text-lg sm:text-xl px-8 py-4 rounded-full shadow-xl shadow-pink-500/25 hover:shadow-2xl hover:shadow-pink-500/35 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 flex items-center justify-center gap-3 cursor-pointer"
        >
          <Sparkles className="w-5 h-5 text-yellow-200 group-hover:rotate-12 transition-transform" />
          <span>เริ่มดูดวงของฉัน</span>
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
        </button>
      </div>

      {/* Footer warning */}
      <div className="mt-8 text-center font-normal text-slate-500 bg-white/60 backdrop-blur border border-white/80 px-6 py-2.5 rounded-full shadow-sm text-xs sm:text-sm max-w-md mx-4">
        💖 เตือนด้วยความหวังดี: ไม่ทักเรื่องโรคร้าย ไม่แช่งให้ตกใจ คุยกันตรงๆ แบบเพื่อนรัก
      </div>
    </div>
  );
};
