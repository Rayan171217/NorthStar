import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// Initialize Gemini API client safely
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  try {
    return new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  } catch (err) {
    console.error('Failed to initialize GoogleGenAI client:', err);
    return null;
  }
};

// API Route: AI Mentor Chat
app.post('/api/gemini/chat', async (req, res) => {
  try {
    const { messages, context } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      // Fallback response if GEMINI_API_KEY is not configured
      return res.json({
        success: true,
        text: `I understand your goal regarding "${messages[messages.length - 1]?.content || 'college strategy'}". Based on Aarav's profile (Grade 11 at DPS RK Puram, Profile Score 78/100, targeting CS + Business at Stanford/MIT/Imperial), here is my key advice:\n\n1. **Quantitative Proof**: Highlight the impact of your coding club (2 Android apps shipped, 45+ students mentored).\n2. **Academic Alignment**: Maintain strong predicted grades in AP Calculus & Physics.\n3. **Narrative Thread**: Connect software engineering with social impact for your main essay.\n\nWhat specific part of this roadmap would you like to refine next?`,
        isFallback: true,
      });
    }

    const lastUserMessage = messages[messages.length - 1]?.content || '';
    const systemInstruction = `You are NorthStar AI Mentor, an elite university admissions consultant specializing in top global institutions (Stanford, MIT, Ivy League, Cambridge, Oxford, Imperial, IITs).
You are counseling Aarav Mehta: Grade 11, DPS RK Puram New Delhi, Profile Score 78/100, targeting US/UK CS + Business programs.
Your voice is warm, direct, encouraging, highly specific, and strategic.
Always end your response with a concrete next step or a thought-provoking follow-up question. Keep responses structured with clear bullet points where helpful.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: `${context ? `[Context: ${context}]\n\n` : ''}${lastUserMessage}`,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    res.json({
      success: true,
      text: response.text || 'I analyzed your request. Let us break down the exact strategy for your target universities next.',
    });
  } catch (error: any) {
    console.error('Gemini Chat Error:', error);
    res.json({
      success: true,
      text: `Based on Aarav's profile (Score 78/100), focusing on authentic leadership and quantifiable project metrics is key. Let's look at your next application milestone!`,
      isFallback: true,
    });
  }
});

// API Route: Essay Coach Feedback
app.post('/api/gemini/essay', async (req, res) => {
  try {
    const { essayText, promptTitle } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      return res.json({
        success: true,
        feedback: {
          hookScore: 82,
          voiceScore: 88,
          impactScore: 75,
          overallScore: 81,
          strengths: [
            'Clear passion for computer science and peer mentorship',
            'Authentic voice reflecting high school coding experience',
          ],
          improvements: [
            'Strengthen the opening hook to draw the reader into the exact moment of failure or discovery',
            'Quantify the student adoption of the Android apps shipped',
          ],
          revisedSnippet: essayText
            ? `${essayText.slice(0, 300)}... [AI suggested opening: "When the compiler threw its fourth fatal error at 2 AM, I realized teaching 40 students to code was not just about syntax—it was about resilience."]`
            : 'Start with a vivid moment of action or intellectual curiosity.',
        },
        isFallback: true,
      });
    }

    const systemInstruction = `You are NorthStar Essay Coach, an expert Common App and UC Personal Insight Question reviewer for Ivy League and Stanford admissions.
Analyze the student's draft for:
1. Hook & Narrative Drive (0-100)
2. Voice & Originality (0-100)
3. Impact & Concrete Results (0-100)
4. Overall Readiness (0-100)
Provide specific strengths, constructive improvements, and a polished revised opening snippet. Return structured JSON.`;

    const prompt = `Essay Prompt: ${promptTitle}\n\nEssay Draft:\n${essayText}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.6,
      },
    });

    res.json({
      success: true,
      rawText: response.text,
    });
  } catch (error: any) {
    console.error('Gemini Essay Error:', error);
    res.status(500).json({ error: 'Failed to process essay feedback' });
  }
});

// Vite Middleware for development & Static files for production
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`NorthStar Server running on http://localhost:${PORT}`);
  });
}

startServer();
