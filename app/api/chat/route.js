import fs from "fs";
import path from "path";

export async function POST(req) {
  const { message } = await req.json();
  if (!message) {
    return new Response(JSON.stringify({ error: "Message is required" }), {
      status: 400,
    });
  }

  const kbPath = path.join(process.cwd(), "knowledge_base.txt");
  const knowledgeBase = fs.readFileSync(kbPath, "utf8");

  const prompt = `
You are ABS Developers' Support Chatbot.
Answer user questions clearly and politely using ONLY this knowledge base.
If unsure, say "I’m not sure about that — please contact ABS Developers directly."

Knowledge Base:
${knowledgeBase}

User Question:
${message}
`;

  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
    },
    body: JSON.stringify({
      model: "llama-3.1-8b-instant",
      temperature: 0.2,
      messages: [
        { role: "system", content: "You are a helpful support chatbot." },
        { role: "user", content: prompt },
      ],
    }),
  });

  const data = await res.json();
  const reply = data?.choices?.[0]?.message?.content || "Sorry, I couldn’t answer that.";

  return new Response(JSON.stringify({ reply }), {
    headers: { "Content-Type": "application/json" },
  });
}
