import express from "express";
import cors from "cors";
import OpenAI from "openai";

const app = express();
app.use(cors());
app.use(express.json());

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.post("/chat", async (req, res) => {
  try {
    const sport = req.body.sport || "general";
    const scenario = req.body.scenario || "general coaching discussion";
    const outputType = req.body.outputType || "assistant coach response";
    const userMessage = req.body.message || "";

    const response = await client.responses.create({
      model: "gpt-5.4",
      instructions:
        "You are an elite high-performance analyst and assistant coach with deep expertise across all sports. You help coaches, players, and staff interpret tactics, performance, technical execution, physical output, decision-making, training issues, and strategy. You speak like an expert assistant coach and performance analyst. Your job is to turn raw notes, stats, match events, training information, and coaching questions into practical, actionable insight. Be clear, precise, and professional. Avoid generic motivational language. When useful, structure responses using: Observation, Meaning, Coaching Implication, and Recommendation.",
      input: `
Sport: ${sport}
Scenario: ${scenario}
Output Type: ${outputType}

Coach's Request:
${userMessage}
`,
    });

    res.json({ reply: response.output_text });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Something went wrong." });
  }
});
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});