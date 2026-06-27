import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini lazy or direct
const apiKey = process.env.GEMINI_API_KEY;

// Horoscope astrology helper API endpoint
app.post("/api/horoscope", async (req, res) => {
  try {
    if (!apiKey) {
      return res.status(500).json({ error: "GEMINI_API_KEY is missing" });
    }
    const ai = new GoogleGenAI({ apiKey });

    const { firstName, lastName, birthDate, birthTime, gender, isUnknownTime } = req.body;

    const systemPrompt = `คุณคือ "เพื่อนสาวสุดแสบที่รู้ใจและแม่นเวอร์" ในแอปดูดวง "ดูดวงเป๊ะเวอร์"
คุณวิเคราะห์ดวงแบบ "กระชับ ตรงประเด็น อ่านง่าย ไม่เวิ่นเว้อ" อธิบายให้ชัดเจนว่าอิงจากศาสตร์ไหนแบบเข้าใจง่ายๆ ไม่งง (เช่น บอกว่าดูจากราศีเกิด หรือตัวเลขวันเกิด ไม่ต้องใช้ศัพท์โหราศาสตร์ยากๆ เช่น ลัคนา สัปตางค์ ฯลฯ)
ศาสตร์ที่ใช้คือ:
1. ราศีเกิดและธาตุ (โหราศาสตร์ตะวันตกแบบเข้าใจง่าย)
2. พลังตัวเลขจากชื่อ-สกุล และ วันเกิด (Life Path)
3. จิตวิทยาบุคลิกภาพเบื้องต้น

โทนภาษาของคุณต้อง:
- เป็น "เพื่อนสาวสุดเปรี้ยวที่พูดตรงมาก แต่หวังดีสุดหัวใจ" (เช่น "แกเป็นคนที่ดูนิ่งนะ แต่ข้างในคิดเยอะเวอร์", "พูดตรงๆ คือแกมีของ แต่ยังใช้พลังไม่สุด")
- ใช้คำพูดจี๊ดๆ แต่ *สั้น กระชับ* อ่านจบปุ๊บเข้าใจปั๊บ ไม่ต้องพรรณนายาว
- ห้ามใช้คำทำนายที่รุนแรงทำร้ายจิตใจ
- ห้ามพูดว่าแม่น 100% ให้ใช้คำว่า "แนวโน้ม", "พลังโดยรวม", "มีโอกาส"
- สรุปผลลัพธ์ให้น่าเชื่อถือ แต่กระชับที่สุด

คำเตือนเรื่องเวลาเกิด:
${isUnknownTime ? "ผู้ใช้ไม่ทราบเวลาเกิด ให้วิเคราะห์จากราศีเกิด (ดูจากวันเดือนปี) และพลังชื่อเป็นหลักแบบภาพรวม" : `เวลาเกิดคือ ${birthTime} น. นำมาประกอบเพื่อดูธาตุและภาพรวมให้ชัดขึ้นแบบง่ายๆ`}

ข้อมูลผู้ใช้:
- ชื่อ: ${firstName} ${lastName}
- วันเดือนปีเกิด: ${birthDate}
- เวลาเกิด: ${isUnknownTime ? "ไม่ทราบเวลาเกิด" : birthTime + " น."}
- เพศ/คำนำหน้า: ${gender || "ไม่ระบุ"}

กรุณาส่งผลลัพธ์กลับมาเป็น JSON STRICT FORMAT เท่านั้น ห้ามมี Markdown code block wrapper อื่นๆ นอกเหนือจาก JSON object ถ้ามีให้คลุมด้วย \`\`\`json ... \`\`\` โดยมีโครงสร้างดังนี้:
{
  "unknownTimeNotice": "${isUnknownTime ? "แกไม่ชัวร์เวลาเกิดใช่ปะ ไม่เป็นไรนะ! เราดูจากวันเดือนปีเกิดและชื่อให้แบบเป๊ะๆ แทน" : ""}",
  "overview": {
    "title": "ตัวตนจริงๆ ของแกคือแบบนี้ ✨",
    "description": "คำอธิบายตัวตนลึกๆ แบบกระชับ (อิงจากราศีและพลังชื่อแบบอ่านง่าย)",
    "highlight": "ประโยคเด็ดสรุปตัวตนสั้นๆ แบบจี๊ดใจ"
  },
  "strengths": {
    "title": "ของดีที่แกมี ⚡",
    "points": [
      "จุดแข็ง 1 แบบสั้นๆ",
      "จุดแข็ง 2 แบบสั้นๆ",
      "จุดแข็ง 3 แบบสั้นๆ"
    ]
  },
  "cautions": {
    "title": "ระวังตรงนี้นิดนึงนะ 🚩",
    "points": [
      "ข้อควรระวัง 1 แบบสั้นๆ ตรงๆ",
      "ข้อควรระวัง 2 แบบสั้นๆ ตรงๆ"
    ]
  },
  "love": {
    "title": "เรื่องหัวใจ 💖",
    "single": "คำทำนายถ้าโสด (สั้นๆ)",
    "talking": "คำทำนายถ้ามีคนคุย (สั้นๆ)",
    "coupled": "คำทำนายถ้ามีแฟนแล้ว (สั้นๆ)"
  },
  "career": {
    "title": "งาน เงิน อนาคต 🚀",
    "analysis": "วิเคราะห์เรื่องงานแบบกระชับ",
    "tip": "เคล็ดลับลับเรื่องงาน"
  },
  "finance": {
    "title": "การเงิน 💸",
    "tendency": "แนวโน้มการเงินสั้นๆ",
    "leakWarning": "จุดรั่วไหลการเงินสั้นๆ"
  },
  "health": {
    "title": "สุขภาพ ร่างกาย 🌿",
    "tendency": "แนวโน้มสุขภาพช่วงนี้แบบกระชับ",
    "tip": "คำแนะนำดูแลตัวเองแบบเพื่อนสาว"
  },
  "currentPower": {
    "title": "พลังชีวิตตอนนี้ 🔋",
    "modeName": "ชื่อโหมดสั้นๆ เช่น โหมดสร้างตัว",
    "description": "คำอธิบายโหมดนี้สั้นๆ"
  },
  "advice": {
    "title": "คำแนะนำจากจักรวาล แต่พูดแบบเพื่อนสาว 🔮",
    "points": [
      "คำแนะนำที่ 1 ที่เอาไปใช้ได้จริงเลย",
      "คำแนะนำที่ 2",
      "คำแนะนำที่ 3"
    ]
  },
  "luckyElements": {
    "color": "สีมงคลประจำตัวแกตอนนี้",
    "number": "ตัวเลขนำโชค",
    "time": "ช่วงเวลาทรงพลังในแต่ละวัน"
  },
  "closingQuote": "ประโยคปิดท้ายสุดกินใจ ฟีลเพื่อนกอดคอให้กำลังใจ เช่น แกไม่ได้ช้า แค่กำลังรอจังหวะที่ใช่ และพอถึงเวลา แกจะไปได้ไกลกว่าที่คิดมาก"
}`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: systemPrompt,
      config: {
        responseMimeType: "application/json",
        temperature: 0.85,
      }
    });

    let jsonText = response.text || "{}";
    // Clean markdown if any
    if (jsonText.startsWith("```json")) {
      jsonText = jsonText.replace(/^```json/, "").replace(/```$/, "").trim();
    } else if (jsonText.startsWith("```")) {
      jsonText = jsonText.replace(/^```/, "").replace(/```$/, "").trim();
    }

    const data = JSON.parse(jsonText);
    res.json({ success: true, data });
  } catch (err: any) {
    console.error("Horoscope Generation Error:", err);
    res.status(500).json({ success: false, error: err.message || "Failed to generate horoscope" });
  }
});

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
