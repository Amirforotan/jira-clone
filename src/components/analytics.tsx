import { ProjectAnalyticsResponseType } from "@/features/projects/api/use-get-project-analytics";

import { AnalyticsCard } from "./analytics-card";
import { ScrollArea, ScrollBar } from "./ui/scroll-area";

export const Analytics = ({
  data,
}: ProjectAnalyticsResponseType) => {
  const getVariant = (difference: number) => {
    if (difference > 0) {
      return "up" as const;
    }

    if (difference < 0) {
      return "down" as const;
    }

    return "neutral" as const;
  };

  return (
    <section
      aria-label="Project analytics"
      className="w-full overflow-hidden rounded-xl border bg-background"
    >
      <ScrollArea className="w-full whitespace-nowrap">
        <div className="flex w-max min-w-full">
          <AnalyticsCard
            title="Total Tasks"
            value={data.taskCount}
            variant={getVariant(data.taskDifference)}
            increaseValue={data.taskDifference}
            icon="total"
          />

          <div className="my-5 w-px shrink-0 bg-border" />

          <AnalyticsCard
            title="Assigned Tasks"
            value={data.assignedTaskCount}
            variant={getVariant(data.assignedTaskDifference)}
            increaseValue={data.assignedTaskDifference}
            icon="assigned"
          />

          <div className="my-5 w-px shrink-0 bg-border" />

          <AnalyticsCard
            title="Completed Tasks"
            value={data.completedTaskCount}
            variant={getVariant(data.completedTaskDifference)}
            increaseValue={data.completedTaskDifference}
            icon="completed"
          />

          <div className="my-5 w-px shrink-0 bg-border" />

          <AnalyticsCard
            title="Overdue Tasks"
            value={data.overdueTaskCount}
            variant={getVariant(data.overdueTaskDifference)}
            increaseValue={data.overdueTaskDifference}
            icon="overdue"
          />

          <div className="my-5 w-px shrink-0 bg-border" />

          <AnalyticsCard
            title="Incomplete Tasks"
            value={data.incompleteTaskCount}
            variant={getVariant(data.incompleteTaskDifference)}
            increaseValue={data.incompleteTaskDifference}
            icon="incomplete"
          />
        </div>

        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </section>
  );
};