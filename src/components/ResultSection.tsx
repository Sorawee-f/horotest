import React, { useState, useRef, useEffect } from "react";
import { HoroscopeData, UserInput } from "../types";
import {
  Sparkles,
  Share2,
  Download,
  RotateCcw,
  Heart,
  Briefcase,
  DollarSign,
  Zap,
  CheckCircle,
  AlertTriangle,
  Info,
  ChevronDown,
  ChevronUp,
  Stars,
  Activity,
} from "lucide-react";
import confetti from "canvas-confetti";
import * as htmlToImage from "html-to-image";

interface ResultSectionProps {
  data: HoroscopeData;
  userInput: UserInput;
  onReset: () => void;
}

export const ResultSection: React.FC<ResultSectionProps> = ({
  data,
  userInput,
  onReset,
}) => {
  const [loveTab, setLoveTab] = useState<"single" | "talking" | "coupled">("single");
  const [activeAccordion, setActiveAccordion] = useState<string | null>("overview");
  const [isExporting, setIsExporting] = useState(false);
  const [shareFeedback, setShareFeedback] = useState("");
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Fire celebratory confetti on load!
    confetti({
      particleCount: 100,
      spread: 80,
      origin: { y: 0.6 },
      colors: ["#f472b6", "#c084fc", "#60a5fa", "#34d399", "#fbbf24"],
    });
  }, []);

  const toggleAccordion = (id: string) => {
    setActiveAccordion(activeAccordion === id ? null : id);
  };

  const handleSaveImage = async () => {
    if (!resultRef.current) return;
    try {
      setIsExporting(true);
      await new Promise((r) => setTimeout(r, 150));
      const dataUrl = await htmlToImage.toPng(resultRef.current, {
        cacheBust: true,
        backgroundColor: "#fdf4ff",
      });
      const link = document.createElement("a");
      link.download = `ดวงเป๊ะเวอร์_${userInput.firstName}.png`;
      link.href = dataUrl;
      link.click();
      confetti({ particleCount: 60, spread: 60 });
    } catch (err) {
      console.error("Save image error:", err);
      alert("ไม่สามารถบันทึกรูปได้ในเบราว์เซอร์นี้ แนะนำให้แคปหน้าจอแทนนะเพื่อน!");
    } finally {
      setIsExporting(false);
    }
  };

  const handleShare = async () => {
    const shareText = `🌸 ผลดูดวงของ ${userInput.firstName} จากแอปดูดวงเป๊ะเวอร์\n\n✨ พลังตอนนี้: ${data.currentPower?.modeName || "โหมดตัวมารดา"}\n💡 คำคมจี๊ดๆ: "${data.overview?.highlight || ""}"\n\nมาเช็กพลังของคุณได้เลยที่แอปดูดวงเป๊ะเวอร์!`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: "ดูดวงเป๊ะเวอร์ : ดูดวงเพื่อนสาว",
          text: shareText,
          url: window.location.href,
        });
        return;
      } catch (err) {
        // Fallback to copy
      }
    }

    try {
      await navigator.clipboard.writeText(`${shareText}\n${window.location.href}`);
      setShareFeedback("คัดลอกคำทำนายและลิงก์แล้ว! ส่งให้เพื่อนเม้าท์ได้เลย ✨");
      setTimeout(() => setShareFeedback(""), 4000);
    } catch (err) {
      alert("ไม่สามารถคัดลอกได้ ลองเลือกคัดลอกข้อความเองนะเพื่อน");
    }
  };

  return (
    <div className="min-h-screen pastel-hero-bg text-slate-700 p-3 sm:p-8 font-sans pb-24">
      {/* Container that gets exported as image */}
      <div
        ref={resultRef}
        className="max-w-4xl mx-auto bg-orange-50/95 backdrop-blur border-2 border-white/60 rounded-3xl p-5 sm:p-10 shadow-2xl shadow-orange-500/15 relative overflow-hidden"
      >
        {/* Soft floating background pastel glow inside exported image */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-orange-200/50 rounded-full blur-3xl -z-10 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-rose-200/40 rounded-full blur-3xl -z-10 pointer-events-none" />

        {/* Header section */}
        <div className="flex flex-col sm:flex-row items-center justify-between border-b border-pink-100 pb-6 mb-8 gap-4 bg-gradient-to-r from-pink-50 to-purple-50 rounded-2xl p-6 shadow-sm border border-pink-200/50">
          <div className="text-center sm:text-left">
            <div className="inline-flex items-center gap-1.5 font-semibold text-xs text-pink-600 bg-pink-100/80 px-3 py-1 rounded-full mb-2">
              <Stars className="w-3.5 h-3.5" />
              <span>PERSONALIZED HOROSCOPE</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-800">
              ดวงของ {userInput.firstName} {userInput.lastName}
            </h1>
          </div>
          <div className="flex sm:flex-col items-center sm:items-end justify-center gap-2 w-full sm:w-auto text-xs sm:text-sm font-medium">
            <span className="bg-white text-slate-700 px-3.5 py-1.5 rounded-full border border-pink-200/80 shadow-sm flex items-center gap-1.5">
              📅 {userInput.birthDate}
            </span>
            <span className="bg-white text-slate-700 px-3.5 py-1.5 rounded-full border border-purple-200/80 shadow-sm flex items-center gap-1.5">
              ⏰ {userInput.isUnknownTime ? "ไม่ทราบเวลา" : `${userInput.birthTime} น.`}
            </span>
          </div>
        </div>

        {/* Notice for unknown time */}
        {(userInput.isUnknownTime || data.unknownTimeNotice) && (
          <div className="bg-sky-50 text-sky-800 border border-sky-200 rounded-2xl p-4 font-normal mb-8 shadow-sm flex items-start gap-3">
            <Info className="w-5 h-5 flex-shrink-0 mt-0.5 text-sky-500" />
            <p className="text-sm sm:text-base leading-relaxed">
              {data.unknownTimeNotice ||
                "พาร์ทเวลาเกิดแกไม่ชัวร์ ไม่เป็นไรนะเพื่อน! เราอ่านพลังภาพรวมจากชื่อกับวันเกิดให้แบบจัดเต็มแทน แม่นเหมือนเดิมรับรอง!"}
            </p>
          </div>
        )}

        {/* พลังช่วงนี้ (Hero Banner Card) */}
        <div className="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white rounded-3xl p-6 sm:p-8 mb-8 shadow-xl shadow-pink-500/20 relative overflow-hidden border border-white/20">
          <div className="absolute -right-6 -top-6 w-36 h-36 bg-white/10 rounded-full blur-xl pointer-events-none" />
          <div className="inline-flex items-center gap-1.5 bg-white/20 backdrop-blur px-3.5 py-1 rounded-full text-xs font-semibold tracking-wide mb-3">
            <Zap className="w-3.5 h-3.5 text-yellow-200 fill-yellow-200" />
            <span>VIBE CHECK NOW</span>
          </div>
          <h2 className="text-lg sm:text-xl font-medium mb-1 text-pink-100 opacity-90">
            {data.currentPower?.title || "พลังชีวิตตอนนี้อยู่โหมดไหน 🔋"}
          </h2>
          <div className="text-2xl sm:text-4xl font-bold tracking-tight mb-4 text-white">
            {data.currentPower?.modeName || "โหมดพร้อมเปลี่ยนเกม"}
          </div>
          <p className="text-sm sm:text-lg font-normal leading-relaxed text-pink-50/95">
            {data.currentPower?.description}
          </p>
        </div>

        {/* Accordions / Modular Sections */}
        <div className="space-y-5">
          {/* 1. ภาพรวมตัวตนของคุณ */}
          <div className="bg-white/60 border border-orange-200 rounded-3xl shadow-sm overflow-hidden transition-all duration-200">
            <button
              onClick={() => toggleAccordion("overview")}
              className="w-full p-5 sm:p-6 text-left font-semibold text-lg sm:text-xl flex items-center justify-between bg-orange-100/50 hover:bg-orange-100/70 transition-colors cursor-pointer text-slate-800"
            >
              <span className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-pink-100 text-pink-600 flex items-center justify-center text-sm font-bold">1</span>
                {data.overview?.title || "ตัวตนจริงๆ ของแกคือแบบนี้"}
              </span>
              {activeAccordion === "overview" ? <ChevronUp className="w-6 h-6 text-pink-400"/> : <ChevronDown className="w-6 h-6 text-pink-400"/>}
            </button>
            {(activeAccordion === "overview" || isExporting) && (
              <div className="p-6 space-y-4 font-normal text-base text-slate-600 leading-relaxed bg-white/40">
                <p>{data.overview?.description}</p>
                {data.overview?.highlight && (
                  <div className="bg-orange-100/50 border border-orange-200/80 p-4 rounded-2xl font-semibold text-orange-900 shadow-sm flex items-center gap-3">
                    <span className="text-2xl">💡</span>
                    <span className="italic">"{data.overview.highlight}"</span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* 2. จุดแข็งที่เด่นมาก */}
          <div className="bg-white/60 border border-emerald-200 rounded-3xl shadow-sm overflow-hidden transition-all duration-200">
            <button
              onClick={() => toggleAccordion("strengths")}
              className="w-full p-5 sm:p-6 text-left font-semibold text-lg sm:text-xl flex items-center justify-between bg-emerald-50/70 hover:bg-emerald-50 transition-colors cursor-pointer text-slate-800"
            >
              <span className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-sm font-bold">2</span>
                {data.strengths?.title || "ของดีที่แกมีแบบไม่ต้องพยายามเยอะ"}
              </span>
              {activeAccordion === "strengths" ? <ChevronUp className="w-6 h-6 text-emerald-500"/> : <ChevronDown className="w-6 h-6 text-emerald-500"/>}
            </button>
            {(activeAccordion === "strengths" || isExporting) && (
              <div className="p-6 bg-white/40">
                <ul className="space-y-3 font-normal text-base text-slate-600">
                  {data.strengths?.points?.map((pt, idx) => (
                    <li key={idx} className="flex items-start gap-3 bg-emerald-50/50 p-3.5 rounded-2xl border border-emerald-100 text-slate-700">
                      <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* 3. จุดที่ต้องระวัง */}
          <div className="bg-white/60 border border-amber-200 rounded-3xl shadow-sm overflow-hidden transition-all duration-200">
            <button
              onClick={() => toggleAccordion("cautions")}
              className="w-full p-5 sm:p-6 text-left font-semibold text-lg sm:text-xl flex items-center justify-between bg-amber-50/70 hover:bg-amber-50 transition-colors cursor-pointer text-slate-800"
            >
              <span className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center text-sm font-bold">3</span>
                {data.cautions?.title || "ระวังตรงนี้นิดนึงนะเพื่อน"}
              </span>
              {activeAccordion === "cautions" ? <ChevronUp className="w-6 h-6 text-amber-500"/> : <ChevronDown className="w-6 h-6 text-amber-500"/>}
            </button>
            {(activeAccordion === "cautions" || isExporting) && (
              <div className="p-6 bg-white/40">
                <ul className="space-y-3 font-normal text-base text-slate-600">
                  {data.cautions?.points?.map((pt, idx) => (
                    <li key={idx} className="flex items-start gap-3 bg-amber-50/50 p-3.5 rounded-2xl border border-amber-100 text-amber-900">
                      <AlertTriangle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* 4. ดวงความรัก (Tabs) */}
          <div className="bg-white/60 border border-rose-200 rounded-3xl shadow-sm p-6">
            <h3 className="font-semibold text-lg sm:text-xl mb-4 flex items-center gap-2.5 text-slate-800">
              <span className="w-8 h-8 rounded-full bg-rose-100 text-rose-500 flex items-center justify-center">
                <Heart className="w-4 h-4 fill-rose-500 text-rose-500" />
              </span>
              <span>4. {data.love?.title || "เรื่องหัวใจช่วงนี้เป็นไง"}</span>
            </h3>

            {/* Sub-tabs */}
            <div className="grid grid-cols-3 gap-2 mb-6 bg-rose-50/60 p-1.5 rounded-2xl border border-rose-100">
              <button
                type="button"
                onClick={() => setLoveTab("single")}
                className={`py-2.5 px-2 font-medium text-xs sm:text-sm rounded-xl cursor-pointer transition-all ${
                  loveTab === "single"
                    ? "bg-gradient-to-r from-pink-500 to-rose-400 text-white shadow-md shadow-pink-500/20"
                    : "text-slate-600 hover:bg-white/80"
                }`}
              >
                🙋‍♀️ ถ้าโสด
              </button>
              <button
                type="button"
                onClick={() => setLoveTab("talking")}
                className={`py-2.5 px-2 font-medium text-xs sm:text-sm rounded-xl cursor-pointer transition-all ${
                  loveTab === "talking"
                    ? "bg-gradient-to-r from-purple-500 to-indigo-400 text-white shadow-md shadow-purple-500/20"
                    : "text-slate-600 hover:bg-white/80"
                }`}
              >
                💬 มีคนคุย
              </button>
              <button
                type="button"
                onClick={() => setLoveTab("coupled")}
                className={`py-2.5 px-2 font-medium text-xs sm:text-sm rounded-xl cursor-pointer transition-all ${
                  loveTab === "coupled"
                    ? "bg-gradient-to-r from-amber-400 to-orange-400 text-white shadow-md shadow-amber-500/20"
                    : "text-slate-600 hover:bg-white/80"
                }`}
              >
                💑 มีแฟนแล้ว
              </button>
            </div>

            <div className="bg-rose-50/40 border border-rose-100 rounded-2xl p-5 font-normal text-base leading-relaxed text-slate-700 min-h-[100px]">
              {loveTab === "single" && <p>{data.love?.single}</p>}
              {loveTab === "talking" && <p>{data.love?.talking}</p>}
              {loveTab === "coupled" && <p>{data.love?.coupled}</p>}
            </div>
          </div>

          {/* 5. ดวงงาน / การเรียน */}
          <div className="bg-gradient-to-br from-indigo-50 via-sky-50 to-blue-50 border border-indigo-100 rounded-3xl p-6 shadow-sm text-slate-700">
            <h3 className="font-semibold text-lg sm:text-xl mb-3 flex items-center gap-2.5 text-slate-800">
              <span className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center">
                <Briefcase className="w-4 h-4" />
              </span>
              <span>5. {data.career?.title || "งาน เงิน อนาคต แกไปทางไหนได้บ้าง"}</span>
            </h3>
            <p className="font-normal text-base mb-4 leading-relaxed text-slate-600">
              {data.career?.analysis}
            </p>
            {data.career?.tip && (
              <div className="bg-white/90 border border-indigo-200/80 rounded-2xl p-4 font-medium text-sm text-indigo-900 shadow-sm">
                📌 ทริคเรื่องงาน: {data.career.tip}
              </div>
            )}
          </div>

          {/* 6. ดวงการเงิน */}
          <div className="bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 border border-amber-200 rounded-3xl p-6 shadow-sm text-slate-700">
            <h3 className="font-semibold text-lg sm:text-xl mb-3 flex items-center gap-2.5 text-slate-800">
              <span className="w-8 h-8 rounded-full bg-amber-200/50 text-amber-700 flex items-center justify-center">
                <DollarSign className="w-4 h-4" />
              </span>
              <span>6. {data.finance?.title || "เงินจะมาแบบไหน และรั่วตรงไหน"}</span>
            </h3>
            <p className="font-normal text-base mb-4 leading-relaxed text-slate-600">
              {data.finance?.tendency}
            </p>
            {data.finance?.leakWarning && (
              <div className="bg-white/60 border border-amber-300/80 rounded-2xl p-4 font-medium text-sm text-amber-900 shadow-sm">
                💸 จุดรั่วที่ต้องระวัง: {data.finance.leakWarning}
              </div>
            )}
          </div>

          {/* 7. ดวงสุขภาพ */}
          <div className="bg-gradient-to-br from-teal-50 via-emerald-50 to-green-50 border border-teal-200 rounded-3xl p-6 shadow-sm text-slate-700">
            <h3 className="font-semibold text-lg sm:text-xl mb-3 flex items-center gap-2.5 text-slate-800">
              <span className="w-8 h-8 rounded-full bg-teal-200/50 text-teal-700 flex items-center justify-center">
                <Activity className="w-4 h-4" />
              </span>
              <span>7. {data.health?.title || "สุขภาพ ร่างกาย ช่วงนี้เป็นไง"}</span>
            </h3>
            <p className="font-normal text-base mb-4 leading-relaxed text-slate-600">
              {data.health?.tendency}
            </p>
            {data.health?.tip && (
              <div className="bg-white/60 border border-teal-300/80 rounded-2xl p-4 font-medium text-sm text-teal-900 shadow-sm">
                🌿 ทริคดูแลตัวเอง: {data.health.tip}
              </div>
            )}
          </div>

          {/* 8 & 9. คำแนะนำ & Lucky Elements */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* คำแนะนำ */}
            <div className="bg-white/60 border border-purple-200 rounded-3xl p-6 shadow-sm text-slate-700">
              <h3 className="font-semibold text-lg mb-4 flex items-center gap-2.5 text-slate-800">
                <span className="w-8 h-8 rounded-full bg-purple-200/50 text-purple-700 flex items-center justify-center">
                  <Sparkles className="w-4 h-4" />
                </span>
                <span>8. {data.advice?.title || "คำแนะนำจากเพื่อนสาว"}</span>
              </h3>
              <ul className="space-y-3 font-normal text-sm sm:text-base text-slate-600">
                {data.advice?.points?.map((adv, i) => (
                  <li key={i} className="flex items-start gap-2.5 border-b border-purple-50 pb-2.5 last:border-none">
                    <span className="bg-purple-100 text-purple-700 px-2 py-0.5 text-xs font-semibold rounded-full mt-0.5">{i + 1}</span>
                    <span>{adv}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Lucky Elements */}
            <div className="bg-gradient-to-br from-purple-50 via-pink-50 to-rose-50 border border-pink-100 rounded-3xl p-6 shadow-sm flex flex-col justify-between text-slate-700">
              <h3 className="font-semibold text-lg mb-4 text-slate-800 flex items-center gap-2">
                <span>🍀 ไอเทมนำโชคของแก</span>
              </h3>
              <div className="space-y-3 font-medium text-sm sm:text-base">
                <div className="bg-white/80 border border-pink-200/60 rounded-2xl p-3.5 shadow-sm flex items-center justify-between">
                  <span className="text-slate-600">🎨 สีมงคล:</span>
                  <span className="font-semibold text-pink-600">{data.luckyElements?.color || "ชมพูพาสเทล"}</span>
                </div>
                <div className="bg-white/80 border border-purple-200/60 rounded-2xl p-3.5 shadow-sm flex items-center justify-between">
                  <span className="text-slate-600">🔢 เลขนำโชค:</span>
                  <span className="font-semibold text-purple-600">{data.luckyElements?.number || "8, 9"}</span>
                </div>
                <div className="bg-white/80 border border-sky-200/60 rounded-2xl p-3.5 shadow-sm flex items-center justify-between">
                  <span className="text-slate-600">⏰ เวลาดี:</span>
                  <span className="font-semibold text-sky-600">{data.luckyElements?.time || "ช่วงเช้า 09:00 - 11:00"}</span>
                </div>
              </div>
            </div>
          </div>

          {/* 9. ประโยคปิดท้ายสุดกินใจ */}
          <div className="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white rounded-3xl p-8 sm:p-12 text-center shadow-xl shadow-purple-500/20 relative mt-8 border border-white/20">
            <div className="text-3xl sm:text-4xl mb-3 animate-bounce">💖</div>
            <p className="text-lg sm:text-2xl font-medium tracking-wide leading-relaxed italic max-w-2xl mx-auto">
              "{data.closingQuote ||
                "แกไม่ได้ช้า แค่กำลังรอจังหวะที่ใช่ และพอถึงเวลา แกจะไปได้ไกลกว่าที่คิดมาก"}"
            </p>
            <div className="mt-6 text-xs font-semibold text-pink-100 uppercase tracking-widest opacity-90">
              — จักรวาล & ดูดวงเป๊ะเวอร์
            </div>
          </div>
        </div>

        {/* Branding footer inside export */}
        <div className="mt-10 pt-5 border-t border-pink-100 flex items-center justify-between text-xs text-slate-400 font-medium">
          <span>แอปดูดวงเป๊ะเวอร์ 🌸 ดูดวงสไตล์เพื่อนสาวรู้ใจ</span>
          <span>AIS-BUILD 2026</span>
        </div>
      </div>

      {/* Action Buttons (Outside export container) */}
      <div className="max-w-4xl mx-auto mt-8 space-y-4">
        {shareFeedback && (
          <div className="bg-emerald-50 text-emerald-800 border border-emerald-200 p-4 rounded-2xl font-medium text-center shadow-sm animate-fade-in">
            🎉 {shareFeedback}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          {/* เซฟรูป */}
          <button
            onClick={handleSaveImage}
            disabled={isExporting}
            className="bg-white hover:bg-pink-50 text-slate-700 font-medium text-base p-4 rounded-full border border-pink-200 shadow-md shadow-pink-500/5 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2.5 cursor-pointer active:translate-y-0"
          >
            <Download className="w-5 h-5 text-pink-500" />
            <span>{isExporting ? "กำลังสร้างรูป..." : "บันทึกผลดวงของฉัน"}</span>
          </button>

          {/* แชร์เพื่อน */}
          <button
            onClick={handleShare}
            className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white font-semibold text-base p-4 rounded-full shadow-lg shadow-pink-500/25 hover:shadow-xl hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2.5 cursor-pointer active:translate-y-0"
          >
            <Share2 className="w-5 h-5" />
            <span>แชร์ให้เพื่อน</span>
          </button>

          {/* ดูดวงใหม่ */}
          <button
            onClick={onReset}
            className="bg-white hover:bg-purple-50 text-slate-700 font-medium text-base p-4 rounded-full border border-purple-200 shadow-md shadow-purple-500/5 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2.5 cursor-pointer active:translate-y-0"
          >
            <RotateCcw className="w-5 h-5 text-purple-500" />
            <span>ดูดวงใหม่</span>
          </button>
        </div>
      </div>
    </div>
  );
};
