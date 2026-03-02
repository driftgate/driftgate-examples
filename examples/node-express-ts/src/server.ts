import express from "express";
import { DriftGateClient } from "@driftgate/sdk";

const app = express();
app.use(express.json());

const client = new DriftGateClient({
  baseUrl: process.env.DRIFTGATE_API_BASE ?? "https://api.driftgate.ai",
  sessionToken: process.env.DRIFTGATE_TOKEN
});

app.post("/moderated-response", async (req, res) => {
  try {
    const session = await client.session.start({ agent: "express-support-agent" });
    const envelope = await session.execute({
      input: { userPrompt: req.body?.prompt ?? "hello" },
      policy: { ref: "support-default", version: "2026-02" }
    });
    res.json({
      ok: true,
      requestId: envelope.meta.requestId,
      executionId: envelope.meta.executionId
    });
  } catch (error) {
    res.status(500).json({ ok: false, error: String(error) });
  }
});

const port = Number(process.env.PORT ?? 5051);
app.listen(port, () => {
  console.log(`driftgate example listening on :${port}`);
});
