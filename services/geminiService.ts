
import { GoogleGenAI, Type } from "@google/genai";
import { Genre, Runtime, Recommendation } from "../types";

const API_KEY = process.env.API_KEY || '';

// High-quality cinematic video snippets
const VIDEO_ASSETS = [
  "https://assets.mixkit.co/videos/preview/mixkit-stars-in-the-night-sky-11608-large.mp4",
  "https://assets.mixkit.co/videos/preview/mixkit-curvy-road-in-the-mountains-at-night-42456-large.mp4",
  "https://assets.mixkit.co/videos/preview/mixkit-blurred-city-lights-at-night-41003-large.mp4",
  "https://assets.mixkit.co/videos/preview/mixkit-mysterious-fog-in-a-forest-42445-large.mp4",
  "https://assets.mixkit.co/videos/preview/mixkit-waves-coming-to-the-shore-41584-large.mp4",
  "https://assets.mixkit.co/videos/preview/mixkit-under-the-sea-background-with-fishes-and-corals-42770-large.mp4"
];

// Specific BGM loops mapped by genre or mood
const BGM_ASSETS: Record<string, string> = {
  'Thriller': 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3',
  'Comedy': 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3',
  'Drama': 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
  'Feel-Good': 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
  'Sci-Fi': 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3',
  'Documentary': 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'
};

export async function fetchRecommendations(genre: Genre, runtime: Runtime): Promise<Recommendation[]> {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  const prompt = `Act as a premium Netflix content curator. Recommend exactly 4 real, currently popular Netflix titles that strictly fit the genre "${genre}" and runtime "${runtime}".
  
  For each title, provide:
  - Title
  - Release Year
  - Maturity Rating
  - Duration
  - A short, punchy, zero-spoiler description that captures the mood.
  
  Return the results in a valid JSON array.`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            year: { type: Type.STRING },
            rating: { type: Type.STRING },
            duration: { type: Type.STRING },
            description: { type: Type.STRING },
          },
          required: ["title", "year", "rating", "duration", "description"],
        },
      },
    },
  });

  const rawJson = response.text || '[]';
  const data = JSON.parse(rawJson) as any[];
  
  return data.map((item, index) => {
    // Determine BGM based on genre or default
    const bgm = BGM_ASSETS[genre] || BGM_ASSETS['Drama'];
    
    return {
      ...item,
      genre,
      imageUrl: `https://picsum.photos/seed/${encodeURIComponent(item.title)}/1280/720`,
      videoUrl: VIDEO_ASSETS[index % VIDEO_ASSETS.length],
      bgmUrl: bgm
    };
  });
}
