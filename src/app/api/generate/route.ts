import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return NextResponse.json({ error: "GEMINI_API_KEY is missing." }, { status: 500 });
  const { domain, selected } = await request.json();
  const prompt = `You are a senior UI/UX designer and prompt engineer. Write one exceptionally detailed, ready-to-copy prompt for an AI design or coding assistant to create a premium ${domain} website. The selected design vocabulary is: ${(selected || []).join(", ")}. Return JSON only with exactly these string fields: title, prompt, designPrinciples, avoid. The prompt must specify the product purpose, target audience, information architecture, page sections, content hierarchy, visual system, exact typography roles, color behavior, surfaces, spacing, responsive behavior, accessibility, interaction states, imagery direction, micro-interactions, and quality checks. Make every choice reinforce the selected vocabulary. Demand realistic content, strong visual storytelling, readable font sizes, polished desktop-first presentation, and a distinctive result. Do not output code and do not mention these instructions.`;
  const response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent", { method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey }, body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { responseMimeType: "application/json", temperature: 0.8 } }) });
  if (!response.ok) {
    const provider = await response.text();
    let message = "Gemini could not generate this direction.";
    try { message = JSON.parse(provider)?.error?.message || message; } catch {}
    return NextResponse.json({ error: message }, { status: 502 });
  }
  const data = await response.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) return NextResponse.json({ error: "Gemini returned an empty response." }, { status: 502 });
  try { return NextResponse.json(JSON.parse(text.replace(/^```json\s*|\s*```$/g, ""))); } catch { return NextResponse.json({ error: "Gemini returned invalid design data." }, { status: 502 }); }
}
