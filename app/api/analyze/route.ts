import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

const apiKey = process.env.GEMINI_API_KEY || "";
const genAI = new GoogleGenerativeAI(apiKey);

const SYSTEM_PROMPT = `You are ScamShield, an AI scam detection expert trained on West African fraud patterns including fake job listings, mobile money scams, impersonation messages, phishing links, and deepfake emergency requests. 
Analyze the user-submitted text and return ONLY a valid JSON object with these fields: verdict (one of: SCAM, LIKELY SCAM, SUSPICIOUS, SAFE), confidence (integer 0-100), red_flags (array of short strings naming specific deceptive elements found), explanation (2-3 sentence plain English summary of why this is or isn't a scam), advice (one actionable sentence telling the user what to do). 
Return NO markdown, NO backticks, ONLY raw JSON.`;

export async function POST(request: Request) {
  try {
    if (!apiKey) {
      return NextResponse.json(
        { error: "Internal Error: Gemini API Key not configured." },
        { status: 500 }
      );
    }

    const body = await request.json();
    const { content } = body;

    if (!content || typeof content !== "string" || content.trim().length === 0) {
      return NextResponse.json(
        { error: "Please provide some text to analyze." },
        { status: 400 }
      );
    }

    // Call Gemini
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    
    const result = await model.generateContent({
      contents: [
        { role: "user", parts: [{ text: `${SYSTEM_PROMPT}\n\nUser Message to Analyze:\n"""\n${content}\n"""` }] }
      ]
    });

    const responseText = result.response.text();
    
    // Parse the JSON. We need to be careful as Gemini might return markdown JSON blocks despite prompting
    let cleanJSON = responseText.trim();
    if (cleanJSON.startsWith("```json")) {
      cleanJSON = cleanJSON.replace(/^```json/, "").replace(/```$/, "").trim();
    } else if (cleanJSON.startsWith("```")) {
      cleanJSON = cleanJSON.replace(/^```/, "").replace(/```$/, "").trim();
    }

    const payload = JSON.parse(cleanJSON);

    return NextResponse.json(payload, { status: 200 });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    return NextResponse.json(
      { error: "Failed to analyze message. Our AI may have experienced an error." },
      { status: 500 }
    );
  }
}
