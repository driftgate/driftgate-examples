# Go + net/http + DriftGate SDK

## Run

```bash
go run ./...
```

## Expected Output

- Server starts on `http://127.0.0.1:5053`.
- `POST /moderated-response` returns DriftGate request and execution ids.

## Troubleshooting

- `go: module ... not found`: run `go mod tidy`.
- `401/403`: export `DRIFTGATE_TOKEN` and verify policy access.
