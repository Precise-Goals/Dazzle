import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const body = await request.json();
    const { prompt } = body;

    if (!prompt) {
      return NextResponse.json(
        { success: false, error: "Prompt is required" },
        { status: 400 }
      );
    }

    // Call the Sarvam API endpoint 
    const response = await fetch("https://api.sarvam.ai/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.SARVAM_API_KEY}`
      },
      body: JSON.stringify({
        model: "sarvam-105b", // Assumed standard identifier based on instructions
        messages: [{ role: "user", content: prompt }]
      })
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.error("Sarvam AI responded with an error:", errorData);
      throw new Error(`Sarvam AI Error: ${response.status}`);
    }

    const data = await response.json();
    
    return NextResponse.json({ success: true, data }, { status: 200 });
  } catch (error) {
    console.error("AI Chat Route Error:", error);
    return NextResponse.json(
      { success: false, error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
