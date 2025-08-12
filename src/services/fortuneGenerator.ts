import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'demo-key',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export async function generateFortuneMessage(customPrompt?: string): Promise<string> {
  try {
    const basePrompt = "Generate a wise, inspiring, and uplifting fortune cookie message. The message should be concise (under 150 characters), meaningful, and give the reader hope or motivation for their day. Focus on themes like success, wisdom, love, opportunity, and personal growth.";
    
    const prompt = customPrompt 
      ? `${basePrompt} Additionally, incorporate this theme or focus: ${customPrompt}`
      : basePrompt;

    const completion = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: 'You are a wise fortune teller who creates meaningful, concise fortune cookie messages. Always respond with just the fortune message, no quotes or extra text.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      max_tokens: 100,
      temperature: 0.8,
    });

    const fortune = completion.choices[0]?.message?.content?.trim();
    
    if (!fortune) {
      throw new Error('No fortune generated');
    }

    return fortune;
  } catch (error) {
    console.error('Error generating fortune:', error);
    
    // Fallback fortunes if API fails
    const fallbackFortunes = [
      "Your potential is limitless when you believe in yourself.",
      "Today's challenges are tomorrow's strengths.",
      "The blockchain of life connects all opportunities.",
      "Wisdom comes to those who seek it in every moment.",
      "Your next big breakthrough is just around the corner.",
      "Decentralize your doubts, centralize your dreams.",
      "Smart contracts begin with smart decisions.",
      "The future is built one block at a time.",
    ];
    
    return fallbackFortunes[Math.floor(Math.random() * fallbackFortunes.length)];
  }
}