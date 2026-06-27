import React, { useState } from "react";
import { UserInput } from "../types";
import { ArrowLeft, Sparkles, Clock, AlertCircle, CheckCircle2 } from "lucide-react";

interface FormSectionProps {
  onSubmit: (input: UserInput) => void;
  onBack: () => void;
}

export const FormSection: React.FC<FormSectionProps> = ({ onSubmit, onBack }) => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [birthTime, setBirthTime] = useState("");
  const [isUnknownTime, setIsUnknownTime] = useState(false);
  const [gender, setGender] = useState("ไม่ระบุ");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !lastName.trim() || !birthDate) {
      setError("กรุณากรอก ชื่อ, นามสกุล และวันเกิดให้ครบนะเพื่อน!");
      return;
    }
    if (!isUnknownTime && !birthTime) {
      setError("ถ้าไม่รู้เวลาเกิด กดติ๊กเลือก 'ไม่ทราบเวลาเกิด' ได้เลยนะ!");
      return;
    }
    setError("");
    onSubmit({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      birthDate,
      birthTime: isUnknownTime ? "" : birthTime,
      gender,
      isUnknownTime,
    });
  };

  return (
    <div className="min-h-screen pastel-hero-bg text-slate-700 p-4 sm:p-8 flex flex-col items-center justify-center font-sans py-12">
      <div className="max-w-2xl w-full pastel-card rounded-3xl p-6 sm:p-10 relative shadow-xl shadow-purple-500/10">
        {/* Back button */}
        <button
          onClick={onBack}
          type="button"
          className="inline-flex items-center gap-2 bg-white/80 hover:bg-white text-slate-700 font-medium px-4 py-2 rounded-full border border-pink-200 shadow-sm hover:shadow transition-all mb-6 cursor-pointer text-sm"
        >
          <ArrowLeft className="w-4 h-4 text-pink-500" />
          <span>ย้อนกลับ</span>
        </button>

        <div className="text-center mb-8">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-800 mb-2">
            ขอข้อมูลแกหน่อย ✨
          </h2>
          <p className="text-sm sm:text-base text-slate-600 bg-pink-50/80 border border-pink-200/60 p-3 rounded-2xl inline-block">
            “ขอข้อมูลนิดเดียว เดี๋ยวเราช่วยอ่านพลังของคุณให้แบบตรงๆ แต่ใจดีนะ”
          </p>
        </div>

        {error && (
          <div className="bg-rose-50 text-rose-700 border border-rose-200 p-4 rounded-2xl font-medium mb-6 flex items-center gap-3 shadow-sm">
            <AlertCircle className="w-5 h-5 flex-shrink-0 text-rose-500" />
            <span className="text-sm">{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* ชื่อ - นามสกุล */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block font-semibold text-sm sm:text-base mb-2 text-slate-700">
                1. ชื่อจริง <span className="text-pink-500">*</span>
              </label>
              <input
                type="text"
                placeholder="เช่น สมชาย"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="w-full bg-white/80 border border-pink-200/80 rounded-2xl p-3.5 font-normal text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-transparent transition-all shadow-sm"
              />
            </div>
            <div>
              <label className="block font-semibold text-sm sm:text-base mb-2 text-slate-700">
                2. นามสกุล <span className="text-pink-500">*</span>
              </label>
              <input
                type="text"
                placeholder="เช่น รักเรียน"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="w-full bg-white/80 border border-pink-200/80 rounded-2xl p-3.5 font-normal text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-transparent transition-all shadow-sm"
              />
            </div>
          </div>

          {/* วันเกิด */}
          <div>
            <label className="block font-semibold text-sm sm:text-base mb-2 text-slate-700">
              3. วันเดือนปีเกิด <span className="text-pink-500">*</span>
            </label>
            <input
              type="date"
              value={birthDate}
              onChange={(e) => setBirthDate(e.target.value)}
              className="w-full bg-white/80 border border-pink-200/80 rounded-2xl p-3.5 font-normal text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-transparent transition-all shadow-sm cursor-pointer"
            />
          </div>

          {/* เวลาเกิด */}
          <div className="bg-purple-50/70 border border-purple-200/80 rounded-3xl p-5 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
              <label className="font-semibold text-sm sm:text-base text-slate-700 flex items-center gap-2">
                <Clock className="w-4 h-4 text-purple-500" />
                <span>4. เวลาเกิด (ถ้ามีจะเป๊ะเวอร์)</span>
              </label>
              <label className="inline-flex items-center gap-2 bg-white px-3.5 py-1.5 rounded-full border border-purple-200 text-slate-700 font-medium text-xs sm:text-sm cursor-pointer hover:bg-purple-100/50 select-none shadow-sm transition-all">
                <input
                  type="checkbox"
                  checked={isUnknownTime}
                  onChange={(e) => setIsUnknownTime(e.target.checked)}
                  className="w-4 h-4 accent-pink-500 rounded cursor-pointer"
                />
                <span>ไม่ทราบเวลาเกิด</span>
              </label>
            </div>

            {!isUnknownTime ? (
              <input
                type="time"
                value={birthTime}
                onChange={(e) => setBirthTime(e.target.value)}
                className="w-full bg-white border border-purple-200 rounded-2xl p-3.5 font-normal text-slate-800 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all shadow-sm cursor-pointer"
              />
            ) : (
              <div className="bg-white/90 border border-purple-200 rounded-2xl p-3.5 text-xs sm:text-sm text-slate-600 flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                <span>รับทราบ! ไม่รู้เวลาเกิดก็ดูได้นะเพื่อน บางพาร์ทอาจจะอ่านแบบภาพรวมมากขึ้นนิดนึงชิลๆ</span>
              </div>
            )}
          </div>

          {/* คำนำหน้า/เพศ */}
          <div>
            <label className="block font-semibold text-sm sm:text-base mb-2 text-slate-700">
              5. คำนำหน้า / เพศที่อยากให้เรียก
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {["ไม่ระบุ", "สาวสวย", "หนุ่มหล่อ", "เพื่อนสาว"].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setGender(opt)}
                  className={`p-3 font-medium text-sm rounded-2xl border transition-all cursor-pointer ${
                    gender === opt
                      ? "bg-gradient-to-r from-pink-500 to-purple-500 text-white border-transparent shadow-md shadow-pink-500/20 scale-[1.02]"
                      : "bg-white text-slate-700 border-pink-200/80 hover:bg-pink-50/50 shadow-sm"
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          {/* Submit CTA */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 hover:from-pink-600 hover:to-indigo-600 text-white font-semibold text-lg p-4 rounded-full shadow-lg shadow-pink-500/25 hover:shadow-xl hover:shadow-pink-500/35 hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center justify-center gap-3 mt-8 cursor-pointer"
          >
            <Sparkles className="w-5 h-5 text-yellow-200 animate-pulse" />
            <span>เปิดไพ่จักรวาล ดูดวงแกเลย!</span>
          </button>
        </form>
      </div>
    </div>
  );
};
