import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

// Set up standard JSON and urlencoded body parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Lazy initializer for Gemini client
let geminiClient: any = null;
function getGeminiClient() {
  if (!geminiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not defined in the environment. Please configure it in the Secrets panel.");
    }
    geminiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        }
      }
    });
  }
  return geminiClient;
}

// REST API for narrative generation
app.post("/api/generate-narrative", async (req, res) => {
  try {
    const { cards, customNotes } = req.body;
    
    if (!cards) {
      return res.status(400).json({ error: "Missing selected cards data" });
    }

    const { bodyCards = [], timeCards = [], relationCards = [], sceneCards = [], goalCards = [] } = cards;
    
    // Construct prompt
    const prompt = `
你是一位温暖、包容、专业的叙事疗法取向心理咨询专家。请根据来访者选择的“心理咨询启动卡片”以及他们的补充说明，为他们撰写一份第一人称（以“我”的视角）的“叙述卡/心灵自白”。这个自白应该将他们模糊或零碎的感受串联起来，搭建一座从模糊体验走向清晰表达的桥梁。

来访者选择的卡片数据：
1. 【身体感受卡】：${bodyCards.length > 0 ? bodyCards.join("、") : "未选择具体卡片"}
2. 【时间线索卡】：${timeCards.length > 0 ? timeCards.join("、") : "未选择具体卡片"}
3. 【人际关系卡】：${relationCards.length > 0 ? relationCards.join("、") : "未选择具体卡片"}
4. 【生活场景卡】：${sceneCards.length > 0 ? sceneCards.join("、") : "未选择具体卡片"}
5. 【求助与期待卡】：${goalCards.length > 0 ? goalCards.join("、") : "未选择具体卡片"}

来访者额外的文字补充补充（如果有的话）：
"${customNotes || "无补充"}"

请生成一个 JSON 格式的回复，包含以下字段，严禁包含 markdown 代码块格式（如 \`\`\`json）：
- "title": 一个温馨、贴切的探索主题，15字以内（例如：“在紧绷的工作节奏中寻找呼吸”、“探讨与家人的沟通边界”）。
- "narrative": 第一人称（“我”）的心灵叙述，约 250-400 字之间。语气要温柔、敏锐、不带任何评判或诊断，充满同理心，帮助他们诚实、坦然地承认和拥抱这些当下真实的体验。
- "insights": 3个咨询视角的反思性引导问题或微小的觉察点，帮助他们在咨询中或日常生活中作更进一步探索（比如：“可以尝试观察，每次在[场景]中，身体的紧绷是何时开始松动的呢？”）。

请严格遵守输出格式：必须直接返回一个合法的 JSON 字符串（对象），其中只包含 "title", "narrative", "insights"（insights是一个字符串数组，长度为3），不含任何首尾格式符号或 markdown 代码块语法。
`;

    const ai = getGeminiClient();
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response generated from Gemini API");
    }

    // Safely parse JSON response
    try {
      const parsed = JSON.parse(text);
      res.json(parsed);
    } catch (parseErr) {
      console.error("Failed to parse Gemini JSON output, raw output was:", text);
      // Fallback in case JSON parsing fails
      res.json({
        title: "我的心理自白",
        narrative: text,
        insights: [
          "我可以观察自己这些身体感受通常在什么时间段最为强烈？",
          "在目前的关系困境中，我最怀念或者最渴望的状态是什么？",
          "有哪些微小的尝试能让我觉得稍微掌控了一些局势？"
        ]
      });
    }

  } catch (error: any) {
    console.error("Error generating narrative:", error);
    res.status(500).json({ error: error.message || "Synthesizing narrative failed" });
  }
});

// Configure Vite or Static files depending on environment
async function initServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting in DEVELOPMENT mode, routing with Vite dev server...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting in PRODUCTION mode, serving static files directly...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Express full-stack server running on http://localhost:${PORT}`);
  });
}

initServer().catch((err) => {
  console.error("Failed to start server:", err);
});
