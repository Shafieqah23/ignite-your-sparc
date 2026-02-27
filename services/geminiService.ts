
import { GoogleGenAI } from "@google/genai";

// Use Vite's environment variable system or a fallback mechanism
const getApiKey = () => {
  // @ts-ignore - Assuming Vite environment or global injection
  return import.meta.env?.VITE_API_KEY || (typeof window !== 'undefined' && (window as any).VITE_API_KEY) || "";
};

export const runLabInference = async (prompt: string, systemInstruction?: string) => {
  const apiKey = getApiKey();
  const ai = new GoogleGenAI({ apiKey });
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-1.5-flash',
      contents: prompt,
      config: {
        systemInstruction: systemInstruction || "You are an AI Associate Mentor. Help the user complete their lab task.",
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Lab Error:", error);
    return "The reasoning engine encountered an error. Check your API key and connection.";
  }
};

export const generateLabImage = async (prompt: string) => {
  const apiKey = getApiKey();
  const ai = new GoogleGenAI({ apiKey });
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-1.5-flash', // Fallback for image generation if 2.5 isn't available
      contents: {
        parts: [{ text: prompt }]
      },
      config: {
        // @ts-ignore - Specific to Gemini multimodal features
        imageConfig: {
          aspectRatio: "16:9"
        }
      }
    });

    // @ts-ignore
    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error) {
    console.error("Image Gen Error:", error);
    return null;
  }
};

export const analyzeProposal = async (proposalText: string) => {
  const apiKey = getApiKey();
  const ai = new GoogleGenAI({ apiKey });
  const response = await ai.models.generateContent({
    model: 'gemini-1.5-flash',
    contents: `Analyze this proposal and provide:
    1. A 5-step concrete action plan.
    2. A professional draft email to the client summarizing the plan.
    
    Proposal: ${proposalText}`,
    config: {
      systemInstruction: "You are a professional business architect. Be concise and high-value.",
    },
  });
  return response.text;
};

export const generateAuditVideo = async (prompt: string) => {
  const apiKey = getApiKey();
  const ai = new GoogleGenAI({ apiKey });
  try {
    // Note: Video generation is often a separate service or specific model
    // Using a placeholder or the correct model name if available in the SDK
    // @ts-ignore
    let operation = await ai.models.generateVideos({
      model: 'veo-1.0-generate-preview', // Updated to a more standard name if available
      prompt: prompt,
      config: {
        numberOfVideos: 1,
        resolution: '720p',
        aspectRatio: '16:9'
      }
    });

    while (!operation.done) {
      await new Promise(resolve => setTimeout(resolve, 5000));
      // @ts-ignore
      operation = await ai.operations.getVideosOperation({ operation: operation });
    }

    const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
    if (!downloadLink) return null;

    const response = await fetch(downloadLink, {
      method: 'GET',
      headers: {
        'x-goog-api-key': apiKey,
      },
    });

    const blob = await response.blob();
    return URL.createObjectURL(blob);
  } catch (error) {
    console.error("Video Gen Error:", error);
    return null;
  }
};

export const summarizeWorkspaceContent = async (emailThreads: string) => {
  const apiKey = getApiKey();
  const ai = new GoogleGenAI({ apiKey });
  const response = await ai.models.generateContent({
    model: 'gemini-1.5-flash',
    contents: `Summarize the following email thread attachments into a structured executive brief for a Google Doc.
    
    Threads: ${emailThreads}`,
    config: {
      systemInstruction: "You are a Workspace Studio Automation Agent. Provide a structured, clear summary suitable for an executive briefing document.",
    },
  });
  return response.text;
};

export const solveParadox = async (paradox: string) => {
  const apiKey = getApiKey();
  const ai = new GoogleGenAI({ apiKey });
  const response = await ai.models.generateContent({
    model: 'gemini-2.0-flash-thinking-exp-01-21',
    contents: paradox,
    config: {
      // @ts-ignore
      thinkingConfig: { thinkingBudget: 16000 },
      systemInstruction: "You are Gemini 3 Pro. Provide a detailed reasoning trace for the following paradox.",
    }
  });
  return response.text;
};

