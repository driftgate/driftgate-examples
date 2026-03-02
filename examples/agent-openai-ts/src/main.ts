import OpenAI from "openai";
import { DriftGateClient } from "@driftgate/sdk";

async function main() {
  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  const driftgate = new DriftGateClient({
    baseUrl: process.env.DRIFTGATE_API_BASE ?? "https://api.driftgate.ai",
    sessionToken: process.env.DRIFTGATE_TOKEN
  });

  const llm = await openai.responses.create({
    model: "gpt-4.1-mini",
    input: "Write one sentence explaining why policy guardrails matter."
  });
  console.log(llm.output_text);

  const session = await driftgate.session.start({ agent: "openai-agent" });
  const envelope = await session.execute({
    input: { prompt: llm.output_text },
    policy: { ref: "agent-output", version: "2026-02" }
  });
  console.log(JSON.stringify({ requestId: envelope.meta.requestId, executionId: envelope.meta.executionId }, null, 2));
}

void main();
