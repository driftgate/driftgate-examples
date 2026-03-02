# DriftGate CLI in CI/CD

## Usage

```bash
bash ci-gate.sh
```

## Required Environment

- `DRIFTGATE_API_BASE`
- `DRIFTGATE_API_KEY` or `DRIFTGATE_TOKEN`
- `DRIFTGATE_WORKSPACE_ID`

## Expected Output

- A JSON execution payload from `driftgate execute`.
- A terminal wait result from `driftgate execution wait`.

## Troubleshooting

- If execution blocks, inspect policy decision and approval queue in DriftGate UI.
