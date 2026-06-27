import { useState } from "react";
import { UserInput, HoroscopeData } from "./types";
import { HeroSection } from "./components/HeroSection";
import { FormSection } from "./components/FormSection";
import { LoadingScreen } from "./components/LoadingScreen";
import { ResultSection } from "./components/ResultSection";

export default function App() {
  const [step, setStep] = useState<"hero" | "form" | "loading" | "result">("hero");
  const [userInput, setUserInput] = useState<UserInput | null>(null);
  const [horoscopeData, setHoroscopeData] = useState<HoroscopeData | null>(null);

  const handleStart = () => {
    setStep("form");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleFormSubmit = async (input: UserInput) => {
    setUserInput(input);
    setStep("loading");
    window.scrollTo({ top: 0, behavior: "smooth" });

    try {
      const response = await fetch("/api/horoscope", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.error || "เกิดข้อผิดพลาดในการวิเคราะห์ดวง");
      }

      setHoroscopeData(result.data);
      setStep("result");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err: any) {
      console.error("Horoscope error:", err);
      alert("โอ๊ะโอ! ดูเหมือนจักรวาลจะสะดุดนิดหน่อย: " + err.message + "\nลองกดส่งใหม่อีกทีนะเพื่อน!");
      setStep("form");
    }
  };

  const handleReset = () => {
    setStep("hero");
    setUserInput(null);
    setHoroscopeData(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="min-h-screen selection:bg-pink-500 selection:text-white">
      {step === "hero" && <HeroSection onStart={handleStart} />}
      {step === "form" && <FormSection onSubmit={handleFormSubmit} onBack={() => setStep("hero")} />}
      {step === "loading" && <LoadingScreen />}
      {step === "result" && horoscopeData && userInput && (
        <ResultSection data={horoscopeData} userInput={userInput} onReset={handleReset} />
      )}
    </main>
  );
}
