-- task_input stores interactive input requests from agents and user responses.
-- When an agent calls the ask_user tool, a row is created with status='pending'.
-- The user submits a response via the API, which updates the row to status='resolved'.
-- The daemon polls for resolved inputs to relay back to the agent.
CREATE TABLE task_input (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    task_id UUID NOT NULL REFERENCES agent_task_queue(id) ON DELETE CASCADE,
    input_id TEXT NOT NULL,           -- unique ID within the task (from agent tool call)
    prompt TEXT NOT NULL,             -- question text shown to the user
    options JSONB,                    -- optional: ["Option A", "Option B"] for choice mode
    status TEXT NOT NULL DEFAULT 'pending', -- 'pending' or 'resolved'
    response TEXT,                    -- user's response text
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    resolved_at TIMESTAMPTZ
);

CREATE INDEX idx_task_input_task_id ON task_input(task_id);
CREATE UNIQUE INDEX idx_task_input_task_input_id ON task_input(task_id, input_id);
