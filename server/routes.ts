import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { getChatResponse } from "./lib/openai";
import { getTechNews } from "./lib/news";

export async function registerRoutes(app: Express): Promise<Server> {
  // Chat endpoint for GPT-like responses
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, conversationHistory = [] } = req.body;

      if (!message) {
        return res.status(400).json({ error: "Message is required" });
      }

      const response = await getChatResponse(message, conversationHistory);

      res.json({ 
        response,
        conversationId: Date.now() // Simple conversation tracking
      });

    } catch (error) {
      console.error('Chat API Error:', error);
      res.status(500).json({ 
        error: "Sorry, I'm having trouble responding right now. Please try again later." 
      });
    }
  });

  // Real-time tech news endpoint
  app.get("/api/tech-news", async (req, res) => {
    try {
      const { page = 1, pageSize = 20 } = req.query;
      
      const newsData = await getTechNews(
        parseInt(page as string), 
        parseInt(pageSize as string)
      );

      res.json(newsData);

    } catch (error) {
      console.error('News API Error:', error);
      res.status(500).json({ 
        error: "Unable to fetch news at the moment. Please try again later." 
      });
    }
  });

  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({ status: "OK", message: "Server is running with AI features" });
  });

  const httpServer = createServer(app);

  return httpServer;
}
