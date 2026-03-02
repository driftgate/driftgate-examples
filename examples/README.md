# DriftGate Examples

Runnable integration examples for backend services, agent frameworks, and CI/CD automation.

## Included

- `node-express-ts`: Express API endpoint wrapped with `@driftgate/sdk`.
- `python-fastapi`: FastAPI endpoint wrapped with `driftgate-sdk`.
- `go-http`: Go HTTP handler wrapped with `github.com/driftgate/sdk-go`.
- `agent-openai-ts`: OpenAI Responses + DriftGate session governance.
- `agent-langgraph-python`: LangGraph-style guardrail node backed by DriftGate.
- `cli-cicd`: CI shell script using `driftgate execute` and `driftgate execution wait`.

## Common Setup

1. Copy `.env.example` in each example directory to `.env`.
2. Set `DRIFTGATE_API_BASE` and credential env vars.
3. Run the example-specific command in that directory.

## Smoke Validation

Run:

```bash
bash ./tools/ci/examples-smoke.sh
```
