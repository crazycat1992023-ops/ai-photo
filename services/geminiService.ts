import { GoogleGenAI } from "@google/genai";

// Helper to convert File to Base64 for the API
export const fileToGenerativePart = async (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      // Remove the data URL prefix (e.g., "data:image/jpeg;base64,")
      const base64Data = base64String.split(',')[1];
      resolve(base64Data);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

export const generateAIPhoto = async (
  sourceImageBase64: string,
  promptModifier: string,
  mimeType: string = 'image/jpeg'
): Promise<string> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing. Please check your environment variables.");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  // We use gemini-2.5-flash-image for fast image editing/generation
  // or gemini-3-pro-image-preview for higher fidelity if available.
  const model = 'gemini-2.5-flash-image'; 

  const prompt = `
    Generate a high-quality, photorealistic image based on the provided input image.
    
    INSTRUCTIONS:
    1. Analyze the facial features of the person in the input image.
    2. Create a new image where this person is in the following scenario: ${promptModifier}.
    3. MAINTAIN the facial identity of the person from the input image as closely as possible.
    4. Apply subtle beauty enhancements: smooth skin texture slightly and apply very subtle face slimming for a flattering look, while keeping it natural.
    5. Ensure lighting, shadows, and composition are professional and realistic.
    6. The output must be the image only.
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [
          {
            text: prompt
          },
          {
            inlineData: {
              mimeType: mimeType,
              data: sourceImageBase64
            }
          }
        ]
      }
    });

    // Extract image from response
    // Gemini usually returns the image in the parts list
    if (response.candidates && response.candidates[0].content && response.candidates[0].content.parts) {
       for (const part of response.candidates[0].content.parts) {
         if (part.inlineData && part.inlineData.data) {
           return `data:${part.inlineData.mimeType || 'image/png'};base64,${part.inlineData.data}`;
         }
       }
    }

    throw new Error("No image data found in the response.");

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};