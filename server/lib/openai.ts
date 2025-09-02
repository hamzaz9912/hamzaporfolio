import OpenAI from 'openai';

export const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || 'your_openai_api_key_here',
});

export async function getChatResponse(message: string, conversationHistory: any[] = []) {
  const systemMessage = {
    role: "system" as const,
    content: `You are Muhammad Hamza's intelligent portfolio assistant. You're a helpful AI agent that can:
    - Answer questions about Muhammad Hamza's skills, projects, and experience
    - Provide general assistance and information on any topic
    - Help visitors understand his expertise in MERN stack, React Native, AI integration, and Web3
    - Be friendly, professional, and knowledgeable
    
    Muhammad Hamza is a skilled full-stack developer with 3+ years of experience specializing in:
    - MERN Stack (MongoDB, Express.js, React.js, Node.js)
    - React Native mobile development
    - AI integration and chatbot development
    - Web3 and blockchain technology
    - TypeScript and modern web technologies
    
    Always be helpful and provide accurate, useful responses to any questions visitors might have.`
  };

  const messages = [
    systemMessage,
    ...conversationHistory.slice(-10), // Keep last 10 messages for context
    { role: "user" as const, content: message }
  ];

  const completion = await openai.chat.completions.create({
    model: "gpt-3.5-turbo",
    messages: messages,
    max_tokens: 500,
    temperature: 0.7,
  });

  return completion.choices[0]?.message?.content || "I'm sorry, I couldn't generate a response.";
}