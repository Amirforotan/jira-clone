"use client";

import * as React from "react";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

interface DatePickerProps {
  value?: Date;
  onChange?: (date: Date | undefined) => void;
  disabled?: boolean;
  error?: boolean;
  placeholder?: string;
  dateFormat?: string;
  minDate?: Date;
  className?: string;
}

export const DatePicker = ({
  value,
  onChange,
  disabled = false,
  error = false,
  placeholder = "Select a date",
  dateFormat = "PPP",
  minDate,
  className,
}: DatePickerProps) => {
  const today = React.useMemo(() => {
    const date = new Date();

    date.setHours(0, 0, 0, 0);

    return date;
  }, []);

  const minimumDate = minDate ?? today;

  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button
            type="button"
            variant="outline"
            disabled={disabled}
            aria-invalid={error}
            data-empty={!value}
            className={cn(
              "group h-auto min-h-14 w-full justify-between rounded-lg border-neutral-200 bg-white px-3.5 py-2.5 text-left shadow-sm transition-all",
              "hover:border-neutral-300 hover:bg-neutral-50",
              "focus-visible:border-neutral-400 focus-visible:ring-2 focus-visible:ring-neutral-200",
              "data-[empty=true]:text-neutral-400",
              error &&
                "border-destructive focus-visible:border-destructive focus-visible:ring-destructive/20",
              className
            )}
          />
        }
      >
        <div className="flex min-w-0 items-center gap-3">
          <div
            className={cn(
              "flex size-9 shrink-0 items-center justify-center rounded-md border transition-colors",
              value
                ? "border-neutral-200 bg-neutral-50 text-neutral-700"
                : "border-neutral-200 bg-neutral-50 text-neutral-400 group-hover:text-neutral-600"
            )}
          >
            <CalendarIcon className="size-4" />
          </div>

          <div className="min-w-0">
            <p className="text-xs font-medium text-neutral-500">
              Due date
            </p>

            <p
              className={cn(
                "truncate text-sm font-medium",
                value ? "text-neutral-900" : "text-neutral-400"
              )}
            >
              {value ? format(value, dateFormat) : placeholder}
            </p>
          </div>
        </div>

        <span className="ml-3 shrink-0 text-xs font-medium text-neutral-400 transition-colors group-hover:text-neutral-600">
          {value ? "Change" : "Select"}
        </span>
      </PopoverTrigger>

      <PopoverContent
        side="bottom"
        align="start"
        sideOffset={8}
        className="w-auto rounded-xl border-neutral-200 bg-white p-0 shadow-lg"
      >
        <Calendar
          mode="single"
          selected={value}
          onSelect={onChange}
          disabled={(date) => date < minimumDate}
        />
      </PopoverContent>
    </Popover>
  );
};