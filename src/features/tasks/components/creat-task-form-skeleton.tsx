import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export const CreateTaskFormSkeleton = () => {
  return (
    <Card className="w-full border-none shadow-none">
      {/* Header */}
      <CardHeader className="px-6 pb-5 pt-6 sm:px-8 sm:pt-8">
        <div className="space-y-2">
          {/* Title */}
          <Skeleton className="h-7 w-48 sm:h-8 sm:w-56" />

          {/* Description */}
          <Skeleton className="h-4 w-full max-w-lg" />
          <Skeleton className="h-4 w-72 max-w-full" />
        </div>
      </CardHeader>

      <CardContent className="px-6 pb-6 sm:px-8 sm:pb-8">
        {/* Form */}
        <div className="space-y-6">
          {/* Task Name */}
          <div className="space-y-1.5">
            {/* Label */}
            <Skeleton className="h-4 w-20" />

            {/* Input */}
            <Skeleton className="h-11 w-full rounded-lg" />

            {/* Description */}
            <Skeleton className="h-3.5 w-72 max-w-full" />
          </div>
        </div>

        {/* Actions */}
        <div className="mt-7 border-t border-neutral-200 pt-5">
          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-end">
            {/* Cancel */}
            <Skeleton className="h-10 w-full rounded-lg sm:w-20" />

            {/* Create */}
            <Skeleton className="h-10 w-full rounded-lg sm:w-28" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};