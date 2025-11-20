import { GoogleGenAI } from "@google/genai";
import { DiscoveredSite } from "../types";

const apiKey = process.env.API_KEY;

export const findObscureSite = async (promptContext: string): Promise<DiscoveredSite> => {
  if (!apiKey) {
    throw new Error("API Key not found");
  }

  const ai = new GoogleGenAI({ apiKey });
  
  // More directive prompt to ensure the model uses the search tool and formats correctly.
  const prompt = `
    Task: Find a real, currently active, and obscure website based on this request: "${promptContext}"

    Instructions:
    1. USE GOOGLE SEARCH to verify the website exists and is active.
    2. The website must be specific (not a listicle, not a portal).
    3. AVOID major platforms (Facebook, Reddit, Twitter, Wikipedia, YouTube).
    4. Provide the DIRECT URL to the homepage.
    5. Write a 1-2 sentence description of what the site is.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        // Lower temperature ensures better adherence to tools and factual grounding
        temperature: 0.7, 
      },
    });

    const text = response.text || "";
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;

    let targetUrl: string | null = null;
    let targetTitle: string = "Unknown Signal";

    // Strategy 1: Use Grounding Metadata (Verified Search Results) - Most Reliable
    if (groundingChunks && groundingChunks.length > 0) {
      // Filter for valid web chunks that have a URI and Title
      const webChunks = groundingChunks.filter(c => c.web?.uri && c.web?.title);
      
      // Filter out unwanted domains if the model missed them
      const validChunks = webChunks.filter(c => {
        const u = c.web!.uri.toLowerCase();
        return !u.includes('google.com/search') && 
               !u.includes('wikipedia.org') && 
               !u.includes('facebook.com') && 
               !u.includes('reddit.com') &&
               !u.includes('youtube.com');
      });

      if (validChunks.length > 0) {
        targetUrl = validChunks[0].web!.uri;
        targetTitle = validChunks[0].web!.title;
      }
    }

    // Strategy 2: Fallback to Text Regex (If grounding metadata is missing/empty but text contains a link)
    if (!targetUrl) {
      // Regex to find http/https URLs
      const urlMatch = text.match(/https?:\/\/(?:www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b(?:[-a-zA-Z0-9()@:%_\+.~#?&//=]*)/);
      
      if (urlMatch && urlMatch[0]) {
        const extractedUrl = urlMatch[0];
        // Basic validation to ensure we didn't just grab a search query URL
        if (!extractedUrl.includes('google.com/search')) {
          targetUrl = extractedUrl;
          // Clean up title if we have to fallback
          targetTitle = "Discovered Signal"; 
        }
      }
    }

    if (!targetUrl) {
       throw new Error("Signal lost. No valid coordinates found in the deep scan.");
    }

    // Clean up the description (remove citation numbers like [1])
    const cleanDescription = text.replace(/\[\d+\]/g, '').trim();

    return {
      id: crypto.randomUUID(),
      url: targetUrl,
      title: targetTitle,
      description: cleanDescription || "Data corrupted. Visuals only.",
      category: 'Unknown', // Set by caller
      timestamp: Date.now(),
    };

  } catch (error) {
    console.error("Gemini Search Error:", error);
    throw error;
  }
};