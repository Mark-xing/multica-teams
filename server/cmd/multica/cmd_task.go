package main

import (
	"context"
	"encoding/json"
	"fmt"
	"os"
	"strings"
	"time"

	"github.com/google/uuid"
	"github.com/spf13/cobra"

	"github.com/multica-ai/multica/server/internal/cli"
)

var taskCmd = &cobra.Command{
	Use:   "task",
	Short: "Work with agent tasks",
}

var taskAskCmd = &cobra.Command{
	Use:   "ask",
	Short: "Ask the user a question and wait for their response (for use during agent execution)",
	Long: `Ask the user a question via the Multica UI and block until they respond.

This command is designed for agent CLIs (Claude Code, CodeBuddy, etc.) to
request user input during task execution. The question appears in the Live
Card on the issue page, and the user can respond directly in the UI.

Examples:
  # Free-form question
  multica task ask --prompt "What database should I use for this feature?"

  # Multiple choice
  multica task ask --prompt "Which approach do you prefer?" --option "React Context" --option "Zustand" --option "Redux"

  # With timeout
  multica task ask --prompt "Should I proceed?" --option "Yes" --option "No" --timeout 300`,
	RunE: runTaskAsk,
}

func init() {
	taskAskCmd.Flags().String("prompt", "", "Question to ask the user (required)")
	taskAskCmd.Flags().StringArray("option", nil, "Add a choice option (can be repeated; omit for free-form input)")
	taskAskCmd.Flags().Int("timeout", 600, "Timeout in seconds to wait for user response (default: 600)")
	taskAskCmd.MarkFlagRequired("prompt")

	taskCmd.AddCommand(taskAskCmd)
}

func runTaskAsk(cmd *cobra.Command, args []string) error {
	prompt, _ := cmd.Flags().GetString("prompt")
	options, _ := cmd.Flags().GetStringArray("option")
	timeoutSecs, _ := cmd.Flags().GetInt("timeout")

	// Task ID and server URL come from environment (set by daemon).
	taskID := os.Getenv("MULTICA_TASK_ID")
	serverURL := os.Getenv("MULTICA_SERVER_URL")
	token := os.Getenv("MULTICA_TOKEN")

	if taskID == "" {
		return fmt.Errorf("MULTICA_TASK_ID not set (this command must be run during agent task execution)")
	}
	if serverURL == "" {
		return fmt.Errorf("MULTICA_SERVER_URL not set")
	}
	if token == "" {
		return fmt.Errorf("MULTICA_TOKEN not set")
	}

	inputID := uuid.New().String()[:8] // short unique ID

	client := cli.NewAPIClient(serverURL, "", token)

	// Create the input request.
	body := map[string]any{
		"input_id": inputID,
		"prompt":   prompt,
	}
	if len(options) > 0 {
		body["options"] = options
	}
	if err := client.PostJSON(cmd.Context(), fmt.Sprintf("/api/daemon/tasks/%s/input", taskID), body, nil); err != nil {
		return fmt.Errorf("failed to create input request: %w", err)
	}

	// Poll for the response.
	timeout := time.Duration(timeoutSecs) * time.Second
	ctx, cancel := context.WithTimeout(cmd.Context(), timeout)
	defer cancel()

	ticker := time.NewTicker(2 * time.Second)
	defer ticker.Stop()

	for {
		select {
		case <-ctx.Done():
			return fmt.Errorf("timed out waiting for user response after %s", timeout)
		case <-ticker.C:
			var resp struct {
				Status   string `json:"status"`
				Response string `json:"response"`
			}
			if err := client.GetJSON(ctx, fmt.Sprintf("/api/daemon/tasks/%s/input/%s", taskID, inputID), &resp); err != nil {
				continue // transient error, keep polling
			}
			if resp.Status == "resolved" {
				// Output the response for the agent to read.
				output, _ := cmd.Flags().GetString("output")
				if output == "json" || strings.Contains(os.Getenv("MULTICA_OUTPUT"), "json") {
					data, _ := json.Marshal(map[string]string{
						"input_id": inputID,
						"response": resp.Response,
					})
					fmt.Println(string(data))
				} else {
					fmt.Print(resp.Response)
				}
				return nil
			}
		}
	}
}
