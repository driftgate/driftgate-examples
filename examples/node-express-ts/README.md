# Node + Express + DriftGate SDK

## Install

```bash
npm install
```

## Run

```bash
npm run dev
```

## Expected Output

- Server starts on `http://127.0.0.1:5051`.
- `POST /moderated-response` returns JSON with DriftGate `requestId`.

## Troubleshooting

- `401/403`: check `DRIFTGATE_TOKEN` and policy permissions.
- `ECONNREFUSED`: verify `DRIFTGATE_API_BASE`.
