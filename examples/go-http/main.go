package main

import (
	"encoding/json"
	"log"
	"net/http"
	"os"

	driftgatesdk "github.com/driftgate/sdk-go"
)

func main() {
	baseURL := os.Getenv("DRIFTGATE_API_BASE")
	if baseURL == "" {
		baseURL = "https://api.driftgate.ai"
	}

	client := driftgatesdk.NewClient(baseURL)
	client.BearerToken = os.Getenv("DRIFTGATE_TOKEN")

	http.HandleFunc("/moderated-response", func(w http.ResponseWriter, r *http.Request) {
		if r.Method != http.MethodPost {
			w.WriteHeader(http.StatusMethodNotAllowed)
			return
		}

		session, err := client.Session.Start(driftgatesdk.SessionStartRequest{
			Agent: "go-support-agent",
		})
		if err != nil {
			http.Error(w, err.Error(), http.StatusBadGateway)
			return
		}

		envelope, err := session.Execute(driftgatesdk.ExecutionRequest{
			Input: map[string]any{"userPrompt": "hello from go"},
			Policy: &driftgatesdk.PolicyRef{
				Ref:     "support-default",
				Version: "2026-02",
			},
		})
		if err != nil {
			http.Error(w, err.Error(), http.StatusBadGateway)
			return
		}

		response := map[string]any{
			"ok":          true,
			"requestId":   envelope.Meta.RequestID,
			"executionId": envelope.Meta.ExecutionID,
		}
		_ = json.NewEncoder(w).Encode(response)
	})

	port := os.Getenv("PORT")
	if port == "" {
		port = "5053"
	}
	log.Printf("driftgate go example listening on :%s\n", port)
	log.Fatal(http.ListenAndServe(":"+port, nil))
}
