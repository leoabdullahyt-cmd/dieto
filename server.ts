import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type, Schema } from '@google/genai';
import dotenv from 'dotenv';

// Load environment variables in development
if (process.env.NODE_ENV !== 'production') {
  dotenv.config();
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini Client
  let ai: GoogleGenAI | null = null;
  try {
    if (process.env.GEMINI_API_KEY) {
      ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    }
  } catch (err) {
    console.error('Failed to initialize Gemini Client:', err);
  }

  const mealSchema: Schema = {
    type: Type.OBJECT,
    properties: {
      name: { type: Type.STRING },
      description: { type: Type.STRING },
      calories: { type: Type.INTEGER },
      protein: { type: Type.INTEGER },
      carbs: { type: Type.INTEGER },
      fats: { type: Type.INTEGER },
      time: { type: Type.STRING, description: 'e.g., 08:00 AM' },
      imageKeywords: { type: Type.STRING, description: 'Comma separated keywords for unsplash image search, e.g. "oatmeal, berries, healthy"' }
    },
    required: ["name", "description", "calories", "protein", "carbs", "fats", "time", "imageKeywords"]
  };

  const dailyPlanSchema: Schema = {
    type: Type.OBJECT,
    properties: {
      dayNumber: { type: Type.INTEGER },
      meals: {
        type: Type.OBJECT,
        properties: {
          breakfast: mealSchema,
          lunch: mealSchema,
          dinner: mealSchema,
          snacks: {
            type: Type.ARRAY,
            items: mealSchema
          }
        },
        required: ["breakfast", "lunch", "dinner", "snacks"]
      },
      dailyNotes: { type: Type.STRING }
    },
    required: ["dayNumber", "meals", "dailyNotes"]
  };

  const dietPlanSchema: Schema = {
    type: Type.OBJECT,
    properties: {
      overview: { type: Type.STRING },
      dailyTargets: {
        type: Type.OBJECT,
        properties: {
          calories: { type: Type.INTEGER },
          protein: { type: Type.INTEGER },
          carbs: { type: Type.INTEGER },
          fats: { type: Type.INTEGER },
          waterLiters: { type: Type.NUMBER }
        },
        required: ["calories", "protein", "carbs", "fats", "waterLiters"]
      },
      weeklyPlan: {
        type: Type.ARRAY,
        items: dailyPlanSchema
      },
      shoppingList: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            category: { type: Type.STRING },
            items: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["category", "items"]
        }
      },
      exerciseRecommendations: {
        type: Type.ARRAY,
        items: { type: Type.STRING }
      },
      tips: {
        type: Type.ARRAY,
        items: { type: Type.STRING }
      }
    },
    required: ["overview", "dailyTargets", "weeklyPlan", "shoppingList", "exerciseRecommendations", "tips"]
  };

  // API Routes
  app.post('/api/recommend-diet', async (req, res) => {
    if (!ai) {
      return res.status(500).json({ error: 'Gemini API is not configured.' });
    }

    try {
      const { profile } = req.body;
      const { age, weight, heightFeet, heightInches, gender, goal, activityLevel, dietaryPreference, targetCalories, allergies } = profile;

      const prompt = `
        You are DIETO, a premium AI nutritionist. 
        Create a concise, structured, and highly professional 7-day personalized diet recommendation for the following user:
        Age: ${age}
        Gender: ${gender}
        Weight: ${weight}kg
        Height: ${heightFeet} ft ${heightInches} in
        Goal: ${goal}
        Activity Level: ${activityLevel}
        Dietary Preference: ${dietaryPreference}
        Target Calories: ${targetCalories || 'Auto-calculate based on profile'} kcal
        Allergies/Notes: ${allergies || 'None'}

        Output a 7-day plan (weeklyPlan array with dayNumber 1 to 7).
        Also provide a categorized weekly shopping list, exercise recommendations, and hydration targets.
        Keep it modern, brief, and Apple-like in tone (clear, minimalist, empowering).
      `;

      let response;
      let retries = 3;
      let delay = 1000;
      let currentModel = 'gemini-3.1-flash-lite';

      while (retries > 0) {
        try {
          response = await ai.models.generateContent({
            model: currentModel,
            contents: prompt,
            config: {
              responseMimeType: 'application/json',
              responseSchema: dietPlanSchema,
            }
          });
          break;
        } catch (err: any) {
          if (retries === 1) {
            console.error(`Gemini API error:`, err.message);
            throw err;
          }
          
          if (err.message && err.message.includes('503')) {
            // switch to another model if one fails
            currentModel = currentModel === 'gemini-3.1-flash-lite' ? 'gemini-3.5-flash' : 'gemini-3.1-flash-lite';
          }
          
          retries--;
          await new Promise(resolve => setTimeout(resolve, delay));
          delay *= 1.5;
        }
      }

      const jsonText = response?.text || '{}';
      res.json(JSON.parse(jsonText));
    } catch (error: any) {
      console.error('Error generating diet recommendation:', error);
      res.status(503).json({ error: 'The AI service is currently experiencing high demand. Please try again in a few moments.' });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // Production static serving
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
