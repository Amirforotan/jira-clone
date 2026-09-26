import { useState } from "react";
import { CalendarIcon, ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import {
  format,
  getDay,
  parse,
  startOfWeek,
  addMonths,
  subMonths,
} from "date-fns";
import { enUS } from "date-fns/locale";
import { Calendar, dateFnsLocalizer } from "react-big-calendar";
import "react-big-calendar/lib/css/react-big-calendar.css";

import { Button } from "@/components/ui/button";

import { Task } from "../types";
import { EventCard } from "./event-card";

const locales = {
  "en-US": enUS
};

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek,
  getDay,
  locales
});

interface DataCalendarProps {
  data: Task[];
};

interface CustomToolbarProps {
  date: Date;
  onNavigate: (action: "PREV" | "NEXT" | "TODAY") => void;
}

const CustomToolbar = ({
  date,
  onNavigate,
}: CustomToolbarProps) => {
  return (
    <div className="flex mb-4 gap-x-2 items-center w-full lg:w-auto justify-center lg:justify-start">
      <Button
        onClick={() => onNavigate("PREV")}
        variant="secondary"
        size="icon"
      >
        <ChevronLeftIcon className="size-4" />
      </Button>
      <div className="flex items-center border border-input rounded-md px-3 py-2 h-8 justify-center w-full lg:w-auto">
        <CalendarIcon className="size-4 mr-2" />
        <p className="text-sm">{format(date, "MMMM yyyy")}</p>
      </div>
      <Button
        onClick={() => onNavigate("NEXT")}
        variant="secondary"
        size="icon"
      >
        <ChevronRightIcon className="size-4" />
      </Button>
    </div>
  )
}

export const DataCalendar = ({
  data,
}: DataCalendarProps) => {
  const [value, setValue] = useState(
    data.length > 0 ? new Date(data[0].dueDate) : new Date()
  );

  const events = data.map((task) => ({
    start: new Date(task.dueDate),
    end: new Date(task.dueDate),
    title: task.name,
    project: task.project,
    assignee: task.assignee,
    status: task.status,
    id: task.$id,
  }));

  const handleNavigate = (
    action: "PREV" | "NEXT" | "TODAY"
  ) => {
    if (action === "PREV") {
      setValue(subMonths(value, 1));
    } else if (action === "NEXT") {
      setValue(addMonths(value, 1));
    } else if (action === "TODAY") {
      setValue(new Date());
    }
  };

  return (
    <div
      className="
      h-full

      [&_.rbc-month-view]:border-0!

      [&_.rbc-header]:border-b-0
      [&_.rbc-header]:text-sm
      [&_.rbc-header]:font-normal
      [&_.rbc-header]:pb-4
      [&_.rbc-header]:text-muted-foreground

      [&_.rbc-button-link]:text-sm
      [&_.rbc-button-link]:font-normal
      [&_.rbc-button-link]:text-muted-foreground

      [&_.rbc-month-row]:min-h-35

      lg:[&_.rbc-month-row]:min-h-42.5
      lg:[&_.rbc-month-row]:border-t
      lg:[&_.rbc-month-row]:border-x

      [&_.rbc-month-row:last-of-type]:border-b
      [&_.rbc-month-row:last-of-type]:rounded-b-md
    "
    >
      <Calendar
        localizer={localizer}
        date={value}
        events={events}
        view="month"
        defaultView="month"
        toolbar
        showAllEvents
        max={
          new Date(
            new Date()
              .setFullYear(
                new Date().getFullYear() + 1
              )
          )}
        formats={{
          weekdayFormat: (
            date,
            culture,
            localizer
          ) =>
            localizer?.format(
              date,
              "EEE",
              culture
            ) ?? "",
        }}
        components={{
          eventWrapper: ({ event }) => (
            <EventCard
              id={event.id}
              title={event.title}
              assignee={event.assignee.name}
              project={event.project}
              status={event.status}
            />
          ),
          toolbar: () => (
            <CustomToolbar
              date={value}
              onNavigate={handleNavigate}
            />
          )
        }}
      />
    </div>
  )
}