import { cn } from "@/lib/utils"

// Status badge component for displaying various statuses
type StatusType =
  | "new"
  | "screening"
  | "interview"
  | "selected"
  | "rejected"
  | "active"
  | "closed"
  | "draft"
  | "scheduled"
  | "completed"
  | "cancelled"

interface StatusBadgeProps {
  status: StatusType
  className?: string
}

const statusStyles: Record<StatusType, string> = {
  new: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  screening: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  interview: "bg-primary/20 text-primary border-primary/30",
  selected: "bg-accent/20 text-accent border-accent/30",
  rejected: "bg-destructive/20 text-destructive border-destructive/30",
  active: "bg-accent/20 text-accent border-accent/30",
  closed: "bg-muted text-muted-foreground border-muted",
  draft: "bg-muted text-muted-foreground border-muted",
  scheduled: "bg-primary/20 text-primary border-primary/30",
  completed: "bg-accent/20 text-accent border-accent/30",
  cancelled: "bg-destructive/20 text-destructive border-destructive/30",
}

const statusLabels: Record<StatusType, string> = {
  new: "New",
  screening: "Screening",
  interview: "Interview",
  selected: "Selected",
  rejected: "Rejected",
  active: "Active",
  closed: "Closed",
  draft: "Draft",
  scheduled: "Scheduled",
  completed: "Completed",
  cancelled: "Cancelled",
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border",
        statusStyles[status],
        className,
      )}
    >
      {statusLabels[status]}
    </span>
  )
}
