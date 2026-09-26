import {
  CheckCircle2Icon,
  Signature,
  ListTodoIcon,
  MinusIcon,
  TrendingDownIcon,
  TrendingUpIcon,
  ClockAlert,
  CircleDashed,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface AnalyticsCardProps {
  title: string;
  value: number;
  variant: "up" | "down" | "neutral";
  increaseValue: number;
  icon?: "total" | "assigned" | "completed" | "overdue" | "incomplete";
}

const iconMap = {
  total: ListTodoIcon,
  assigned: Signature,
  completed: CheckCircle2Icon,
  overdue: ClockAlert,
  incomplete: CircleDashed,
};

export const AnalyticsCard = ({
  title,
  value,
  variant,
  increaseValue,
  icon = "total",
}: AnalyticsCardProps) => {
  const MetricIcon = iconMap[icon];

  const TrendIcon =
    variant === "up"
      ? TrendingUpIcon
      : variant === "down"
        ? TrendingDownIcon
        : MinusIcon;

  const trendStyles = {
    up: {
      wrapper:
        "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
      icon: "text-emerald-600 dark:text-emerald-400",
    },
    down: {
      wrapper: "bg-red-500/10 text-red-600 dark:text-red-400",
      icon: "text-red-600 dark:text-red-400",
    },
    neutral: {
      wrapper:
        "bg-muted text-muted-foreground",
      icon: "text-muted-foreground",
    },
  };

  const styles = trendStyles[variant];

  const formattedDifference =
    increaseValue > 0
      ? `+${increaseValue}`
      : increaseValue.toString();

  return (
    <div className="flex min-w-55 flex-1 items-center gap-4 px-5 py-5 sm:px-6">
      <div
        className="flex size-10 shrink-0 items-center justify-center rounded-lg border bg-muted/40"
        aria-hidden="true"
      >
        <MetricIcon className="size-5 text-muted-foreground" />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-3">
          <p className="truncate text-sm font-medium text-muted-foreground">
            {title}
          </p>

          <div
            className={cn(
              "inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium",
              styles.wrapper,
            )}
            aria-label={`${formattedDifference} compared to previous period`}
          >
            <TrendIcon className={cn("size-3.5", styles.icon)} />
            <span>{formattedDifference}</span>
          </div>
        </div>

        <p className="mt-1 text-2xl font-semibold tracking-tight">
          {value.toLocaleString()}
        </p>
      </div>
    </div>
  );
};