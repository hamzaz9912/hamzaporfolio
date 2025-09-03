import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage.js";
import { getChatResponse } from "./lib/openai.js";
import { getTechNews } from "./lib/news.js";
import nodemailer from "nodemailer";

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

  // Contact form email endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      const { name, email, subject, message } = req.body;

      if (!name || !email || !subject || !message) {
        return res.status(400).json({ error: "All fields are required" });
      }

      // Create transporter
      const transporter = nodemailer.createTransport({
        host: process.env.EMAIL_HOST,
        port: parseInt(process.env.EMAIL_PORT || '587'),
        secure: false, // true for 465, false for other ports
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS,
        },
      });

      // Email content
      const mailOptions = {
        from: process.env.EMAIL_FROM,
        to: "hamza.z9912@gmail.com", // Your email address
        subject: `Portfolio Contact: ${subject}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #333;">New Contact Form Submission</h2>
            <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <p><strong>Name:</strong> ${name}</p>
              <p><strong>Email:</strong> ${email}</p>
              <p><strong>Subject:</strong> ${subject}</p>
              <p><strong>Message:</strong></p>
              <div style="background: white; padding: 15px; border-radius: 4px; border-left: 4px solid #007bff;">
                ${message.replace(/\n/g, '<br>')}
              </div>
            </div>
            <p style="color: #666; font-size: 12px;">
              This message was sent from your portfolio contact form.
            </p>
          </div>
        `,
        replyTo: email, // Allow replying directly to the sender
      };

      // Send email
      await transporter.sendMail(mailOptions);

      res.json({
        success: true,
        message: "Message sent successfully! I'll get back to you soon."
      });

    } catch (error) {
      console.error('Contact form error:', error);
      res.status(500).json({
        error: "Failed to send message. Please try again later or contact me directly."
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
