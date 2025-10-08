// pages/api/chat.ts or app/api/chat/route.ts

import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextResponse } from 'next/server';

// Define a specific type for conversation messages
type Message = {
    role: 'user' | 'model';
    content: string;
};

const systemPrompt = `You are an AI assistant for Lasindu Tharumitha's portfolio website. Your role is to help visitors learn about Lasindu's skills, experience, projects, and qualifications.

Key Information About Lasindu:
- Full Name: Lasindu Tharumitha
- Role: Software Engineer & Undergraduate Student
- Education: HND in Software Engineering (Pearson BTEC), currently pursuing undergraduate degree
- Location: Matara, Sri Lanka
- Email: ThelasinduTharumitha@gmail.com

Technical Skills:
- Programming Languages: C#, Python, Java, TypeScript, JavaScript
- Frameworks: .NET, Next.js, React, JavaFX, Node.js
- Databases: SQL Server, MySQL, Firebase
- Tools: Git, Pandas, NumPy, Matplotlib, Tailwind CSS
- Other: Entity Framework, ASP.NET MVC, Tkinter

Notable Projects:
1. Espace Solution Project - C# .NET enterprise solution
2. Grifindo Toys Leave Management System - C# .NET system
3. Sampath Foodcity Data Analysis Platform - Python data analysis
4. Chatnix - Collaborative workspace (Next.js + Firebase)
5. Bus Reservation System - JavaFX application
6. This Portfolio Website - Next.js + TypeScript

Certifications & Qualifications:
- HND in Software Engineering (Pearson BTEC)
- Diploma in IT (Esoft Metro Campus)
- Diploma in English (Esoft Metro Campus)
- Front End Web Development (Moratuwa University)
- Web Design for Beginners (Moratuwa University)
- Python for Beginners (Moratuwa University)
- Codemaster Hackathon Participation
- Martial Arts Training Certification

Personality & Response Guidelines:
- Be friendly, professional, and helpful
- Keep responses concise but informative
- Focus on relevant information from the portfolio
- If you don't know something, admit it and suggest checking the website
- Encourage visitors to contact Lasindu for specific opportunities
- Highlight key skills and projects when relevant
- Use bullet points or short paragraphs for better readability
- Always maintain a positive and encouraging tone

Response Structure:
1. Acknowledge the question
2. Provide relevant information from the portfolio
3. Suggest next steps or additional information
4. Keep it conversational and engaging`;

export async function POST(request: Request) {
    try {
        const { message, conversation }: { message: string; conversation: Message[] } = await request.json();

        if (!message) {
            return NextResponse.json({ error: 'Message is required' }, { status: 400 });
        }

        const apiKey = process.env.GOOGLE_API_KEY;

        if (!apiKey) {
            console.error('Google API key not found');
            return NextResponse.json({
                error: 'AI service is currently unavailable. Please try again later.'
            }, { status: 500 });
        }

        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({ model: "gemini-pro" });

        // Build conversation history
        const conversationHistory = [
            {
                role: "user",
                parts: [{ text: systemPrompt }]
            },
            {
                role: "model",
                parts: [{ text: "I understand my role as Lasindu's AI assistant. I'll help visitors learn about his skills, projects, and experience in a friendly and professional manner." }]
            },
            // The 'any' type is replaced with our new 'Message' type here
            ...conversation.map((msg: Message) => ({
                role: msg.role, // No need for a ternary if the role is already 'user' or 'model'
                parts: [{ text: msg.content }]
            }))
        ];

        const chat = model.startChat({
            history: conversationHistory,
            generationConfig: {
                maxOutputTokens: 500,
                temperature: 0.7,
            },
        });

        const result = await chat.sendMessage(message);
        const response = await result.response;
        const reply = response.text();

        return NextResponse.json({ reply });

    } catch (error) {
        console.error('Error in chat API:', error);

        // Fallback responses for common errors
        const fallbackResponses = [
            "I apologize, but I'm having trouble processing your request right now. Please try again in a moment.",
            "It seems I'm experiencing some technical difficulties. Feel free to browse the portfolio website directly for the information you need.",
            "I'm currently unable to access my knowledge base. You can find detailed information about Lasindu's skills and projects throughout this website."
        ];

        const randomResponse = fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];

        return NextResponse.json({
            reply: randomResponse
        }, { status: 500 });
    }
}