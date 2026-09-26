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
  placeholder = "Due date",
  dateFormat = "MMM d, yyyy",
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
              "h-9 w-45 justify-start gap-2 rounded-md border-neutral-200 bg-white px-3 text-sm font-normal shadow-none",
              "hover:bg-neutral-50",
              "focus-visible:border-neutral-400 focus-visible:ring-2 focus-visible:ring-neutral-200",
              "data-[empty=true]:text-neutral-400",
              error &&
                "border-destructive focus-visible:border-destructive focus-visible:ring-destructive/20",
              className
            )}
          />
        }
      >
        <CalendarIcon className="size-4 shrink-0 text-neutral-500" />

        <span
          className={cn(
            "min-w-0 truncate",
            value ? "text-neutral-700" : "text-neutral-500"
          )}
        >
          {value ? format(value, dateFormat) : placeholder}
        </span>
      </PopoverTrigger>

      <PopoverContent
        side="bottom"
        align="start"
        sideOffset={8}
        collisionAvoidance={{
          side: "shift",
          align: "shift",
          fallbackAxisSide: "none",
        }}
        className="w-auto rounded-xl border-neutral-200 bg-white p-0 shadow-lg"
      >
        <Calendar
          mode="single"
          selected={value}
          onSelect={onChange}
          disabled={(date) => date < minimumDate}
          fixedWeeks
        />
      </PopoverContent>
    </Popover>
  );
};