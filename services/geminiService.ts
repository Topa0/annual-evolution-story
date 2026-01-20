import { GoogleGenAI } from "@google/genai";
import { UserData } from '../types';
import { THEME_COLORS, CATALYST_OPTIONS, SKILL_OPTIONS } from '../constants';

const getClient = () => {
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

// Helper to convert File to Base64
const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      // Remove data URL prefix (e.g., "data:image/jpeg;base64,")
      const base64 = result.split(',')[1];
      resolve(base64);
    };
    reader.onerror = error => reject(error);
  });
};

export const generateEvolutionArt = async (userData: UserData): Promise<string> => {
  try {
    const ai = getClient();
    
    const themeColorObj = THEME_COLORS.find(c => c.id === userData.themeColor);
    const themeColorLabel = userData.themeColor === 'E' ? userData.customThemeColor : themeColorObj?.label;
    
    const skillsLabels = userData.skills.map(s => SKILL_OPTIONS.find(so => so.id === s)?.label).join(", ");
    const catalystLabel = CATALYST_OPTIONS.find(c => c.id === userData.catalyst)?.label;

    // Construct a rich prompt for the artistic generation
    const prompt = `
      Create a high-quality, artistic illustration in a vintage, hand-drawn, or oil painting style.
      
      Theme: The evolution of a professional in 2025.
      Core Color Tone: ${themeColorLabel} (${userData.themeReason || themeColorObj?.description}).
      Key Growth Areas: ${skillsLabels}.
      Growth Catalyst: ${catalystLabel}.
      Personal Keywords: ${userData.keywords}.
      Message to Self: "${userData.messageToSelf}".
      
      Visual Style:
      - Use the core color tone (${themeColorLabel}) as the dominant palette.
      - The style should be nostalgic, warm, and textured (like old paper or canvas).
      - If an image is provided, transform the subject into this artistic style, blending them into a surreal or metaphorical background representing their growth (e.g., growing trees, climbing mountains, stars, light).
      - If no image provided, create a symbolic composition.
      - Make it look like a page from a magical diary or a tarot card.
    `;

    const parts: any[] = [
      { text: prompt }
    ];

    // If user uploaded an image, add it to the request
    if (userData.momentImage) {
      const base64Data = await fileToBase64(userData.momentImage);
      parts.unshift({
        inlineData: {
          data: base64Data,
          mimeType: userData.momentImage.type || 'image/jpeg',
        }
      });
    }

    // Using gemini-2.5-flash-image for image-to-image or text-to-image synthesis
    // Note: 'gemini-2.5-flash-image' is multimodal input. 
    // The instructions say "Edit Images" uses this model with inlineData + text.
    // The output will be in parts.
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: parts,
      },
      // config: {
        // imageConfig can regulate aspect ratio if needed, but not supported strictly for editing in all modes yet?
        // Instructions for "Edit Images" don't show config. Let's keep it simple.
      // }
    });

    // Extract image from response
    if (response.candidates && response.candidates[0].content.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          return `data:image/png;base64,${part.inlineData.data}`;
        }
      }
    }

    throw new Error("No image generated.");
  } catch (error) {
    console.error("Error generating art:", error);
    throw error;
  }
};