# Python + FastAPI + DriftGate SDK

## Install

```bash
python -m pip install -r requirements.txt
```

## Run

```bash
uvicorn app.main:app --host 127.0.0.1 --port 5052 --reload
```

## Expected Output

- `POST /moderated-response` returns DriftGate `request_id` and `execution_id`.

## Troubleshooting

- `401/403`: check `DRIFTGATE_TOKEN`.
- `ImportError`: re-run `pip install -r requirements.txt`.
