"use client";

import { STATUS_CONFIG, PRIORITY_CONFIG } from "@multica/core/issues/config";
import { useActorName } from "@multica/core/workspace/hooks";
import { StatusIcon, PriorityIcon } from "../../issues/components";
import type { InboxItem, InboxItemType, IssueStatus, IssuePriority } from "@multica/core/types";
import { useT } from "@multica/core/i18n";

/**
 * Maps an `InboxItemType` to a key under `inbox.labels.*`.
 *
 * The mapping is exhaustive over `InboxItemType` so adding a new variant
 * without updating this map will be flagged by TypeScript at compile time.
 */
const TYPE_LABEL_KEY: Record<InboxItemType, string> = {
  issue_assigned: "assigned",
  unassigned: "unassigned",
  assignee_changed: "assigneeChanged",
  status_changed: "statusChanged",
  priority_changed: "priorityChanged",
  due_date_changed: "dueDateChanged",
  new_comment: "newComment",
  mentioned: "mentioned",
  review_requested: "reviewRequested",
  task_completed: "taskCompleted",
  task_failed: "taskFailed",
  agent_blocked: "agentBlocked",
  agent_completed: "agentCompleted",
  reaction_added: "reacted",
};

export function typeLabelKey(type: InboxItemType): string {
  return TYPE_LABEL_KEY[type] ?? "newComment";
}

function shortDate(dateStr: string, locale: string): string {
  if (!dateStr) return "";
  return new Date(dateStr).toLocaleDateString(
    locale === "zh-CN" ? "zh-CN" : "en-US",
    { month: "short", day: "numeric" },
  );
}

export function InboxDetailLabel({ item }: { item: InboxItem }) {
  const { t, i18n } = useT("inbox");
  const { getActorName } = useActorName();
  const details = item.details ?? {};
  const fallbackKey = typeLabelKey(item.type);

  switch (item.type) {
    case "status_changed": {
      if (!details.to) return <span>{t(`labels.${fallbackKey}`)}</span>;
      const label = STATUS_CONFIG[details.to as IssueStatus]?.label ?? details.to;
      return (
        <span className="inline-flex items-center gap-1">
          {t("detail.setStatusTo")}
          <StatusIcon status={details.to as IssueStatus} className="h-3 w-3" />
          {label}
        </span>
      );
    }
    case "priority_changed": {
      if (!details.to) return <span>{t(`labels.${fallbackKey}`)}</span>;
      const label = PRIORITY_CONFIG[details.to as IssuePriority]?.label ?? details.to;
      return (
        <span className="inline-flex items-center gap-1">
          {t("detail.setPriorityTo")}
          <PriorityIcon priority={details.to as IssuePriority} className="h-3 w-3" />
          {label}
        </span>
      );
    }
    case "issue_assigned": {
      if (details.new_assignee_id) {
        return (
          <span>
            {t("detail.assignedTo", {
              name: getActorName(details.new_assignee_type ?? "member", details.new_assignee_id),
            })}
          </span>
        );
      }
      return <span>{t(`labels.${fallbackKey}`)}</span>;
    }
    case "unassigned":
      return <span>{t("labels.removedAssignee")}</span>;
    case "assignee_changed": {
      if (details.new_assignee_id) {
        return (
          <span>
            {t("detail.assignedTo", {
              name: getActorName(details.new_assignee_type ?? "member", details.new_assignee_id),
            })}
          </span>
        );
      }
      return <span>{t(`labels.${fallbackKey}`)}</span>;
    }
    case "due_date_changed": {
      if (details.to) {
        return (
          <span>{t("detail.setDueDateTo", { date: shortDate(details.to, i18n.language) })}</span>
        );
      }
      return <span>{t("labels.removedDueDate")}</span>;
    }
    case "new_comment": {
      if (item.body) return <span>{item.body}</span>;
      return <span>{t(`labels.${fallbackKey}`)}</span>;
    }
    case "reaction_added": {
      const emoji = details.emoji;
      if (emoji) return <span>{t("detail.reactedToComment", { emoji })}</span>;
      return <span>{t(`labels.${fallbackKey}`)}</span>;
    }
    default:
      return <span>{t(`labels.${fallbackKey}`)}</span>;
  }
}
