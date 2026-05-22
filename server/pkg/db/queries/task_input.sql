-- name: CreateTaskInput :one
INSERT INTO task_input (task_id, input_id, prompt, options)
VALUES ($1, $2, $3, $4)
RETURNING *;

-- name: ResolveTaskInput :one
UPDATE task_input
SET status = 'resolved', response = $3, resolved_at = now()
WHERE task_id = $1 AND input_id = $2 AND status = 'pending'
RETURNING *;

-- name: GetPendingTaskInput :one
SELECT * FROM task_input
WHERE task_id = $1 AND status = 'pending'
ORDER BY created_at ASC
LIMIT 1;

-- name: GetResolvedTaskInput :one
SELECT * FROM task_input
WHERE task_id = $1 AND input_id = $2 AND status = 'resolved';

-- name: ListTaskInputs :many
SELECT * FROM task_input
WHERE task_id = $1
ORDER BY created_at ASC;
