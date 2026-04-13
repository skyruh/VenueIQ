import { GoogleGenerativeAI } from "@google/generative-ai";
import { type VenueNode } from "./venueService";

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY || "AIzaSy-placeholder");
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

export interface ClassificationResult {
    category: "Medical" | "Safety" | "Maintenance" | "Info";
    urgency: "Low" | "Medium" | "Critical";
    reason: string;
}

/**
 * AI Triage: Extracts category and urgency from participant reports
 */
export async function classifyIssue(text: string): Promise<ClassificationResult> {
    const prompt = `
    Analyze this venue attendee report and classify it:
    Report: "${text}"
    
    Return ONLY a JSON object with:
    {
      "category": "Medical" | "Safety" | "Maintenance" | "Info",
      "urgency": "Low" | "Medium" | "Critical",
      "reason": "short explanation"
    }
  `;

    try {
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const cleanedText = response.text().replace(/```json|```/gi, '').trim();
        return JSON.parse(cleanedText);
    } catch (error) {
        console.error("AI Classification Error:", error);
        return { category: "Info", urgency: "Medium", reason: "Fallback triage" };
    }
}

/**
 * AI Action Suggester: Analyzes venue nodes and suggests redeployments
 */
export async function getStaffReassignmentSuggestions(nodes: VenueNode[]) {
    const prompt = `
    Analyze these venue gate status nodes and suggest staff redeployments to minimize total wait time:
    Nodes: ${JSON.stringify(nodes)}
    
    Format: A single actionable instruction and predicted impact.
  `;

    try {
        const result = await model.generateContent(prompt);
        return result.response.text();
    } catch (error) {
        return "No actionable suggestions at this time.";
    }
}

/**
 * Venue Insights: Summarizes venue conditions for attendees (Restricted View)
 */
export async function generateVenueInsights(nodes: VenueNode[]): Promise<string> {
    const prompt = `
    You are an event management AI. Based on these venue status data: ${JSON.stringify(nodes)},
    provide a 1-sentence summary for attendees. Focus on crowd density and wait times.
    Be helpful and reassuring.
  `;

    try {
        const result = await model.generateContent(prompt);
        return result.response.text();
    } catch (error) {
        return "Venue is moderately busy. Follow staff directions for the smoothest experience.";
    }
}
