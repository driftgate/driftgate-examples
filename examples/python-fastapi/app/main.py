import os

from fastapi import FastAPI

from driftgate_sdk import DriftGateClient

app = FastAPI()

client = DriftGateClient(
    base_url=os.getenv("DRIFTGATE_API_BASE", "https://api.driftgate.ai"),
    bearer_token=os.getenv("DRIFTGATE_TOKEN"),
)


@app.post("/moderated-response")
def moderated_response(payload: dict) -> dict:
    session = client.session.start(agent="fastapi-support-agent")
    envelope = session.execute(
        input={"userPrompt": payload.get("prompt", "hello")},
        policy={"ref": "support-default", "version": "2026-02"},
    )
    return {
        "ok": True,
        "request_id": envelope.meta.request_id,
        "execution_id": envelope.meta.execution_id,
    }
