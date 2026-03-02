import os

from driftgate_sdk import DriftGateClient


def guardrail_node(state: dict) -> dict:
    client = DriftGateClient(
        base_url=os.getenv("DRIFTGATE_API_BASE", "https://api.driftgate.ai"),
        bearer_token=os.getenv("DRIFTGATE_TOKEN"),
    )
    session = client.session.start(agent="langgraph-guardrail-agent")
    envelope = session.execute(
        input={"message": state.get("message", "hello")},
        policy={"ref": "langgraph-guardrail", "version": "2026-02"},
    )
    state["driftgate_request_id"] = envelope.meta.request_id
    state["driftgate_execution_id"] = envelope.meta.execution_id
    return state


if __name__ == "__main__":
    initial = {"message": "Summarize this ticket with safe language."}
    print(guardrail_node(initial))
