"use client"

import * as React from "react"
import { Select as SelectPrimitive } from "@base-ui/react/select"
import {
  CheckIcon,
  ChevronDownIcon,
  ChevronUpIcon,
} from "lucide-react"

import { cn } from "@/lib/utils"

const Select = SelectPrimitive.Root

function SelectGroup({
  className,
  ...props
}: SelectPrimitive.Group.Props) {
  return (
    <SelectPrimitive.Group
      data-slot="select-group"
      className={cn("scroll-my-1 p-1", className)}
      {...props}
    />
  )
}

function SelectValue({
  className,
  ...props
}: SelectPrimitive.Value.Props) {
  return (
    <SelectPrimitive.Value
      data-slot="select-value"
      className={cn(
        "min-w-0 flex-1 truncate text-left",
        "data-placeholder:text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function SelectTrigger({
  className,
  size = "default",
  children,
  ...props
}: SelectPrimitive.Trigger.Props & {
  size?: "sm" | "default"
}) {
  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      data-size={size}
      className={cn(
        [
          // Layout
          "flex w-fit min-w-0 items-center justify-between gap-2",

          // Shape
          "rounded-md",
          "border border-input",

          // Colors
          "bg-background",
          "text-foreground",

          // Typography
          "text-sm",
          "font-normal",
          "whitespace-nowrap",

          // Spacing
          "px-3",

          // Size
          "data-[size=default]:h-9",
          "data-[size=sm]:h-8",

          // Interaction
          "select-none",
          "outline-none",
          "transition-[color,background-color,border-color,box-shadow]",

          // Hover
          "hover:bg-accent/50",

          // Focus — React Aria style
          "focus-visible:border-ring",
          "focus-visible:ring-2",
          "focus-visible:ring-ring/30",

          // Open state
          "data-popup-open:bg-accent/50",

          // Placeholder
          "data-placeholder:text-muted-foreground",

          // Disabled
          "disabled:pointer-events-none",
          "disabled:cursor-not-allowed",
          "disabled:opacity-50",

          // Invalid
          "aria-invalid:border-destructive",
          "aria-invalid:ring-2",
          "aria-invalid:ring-destructive/20",

          // Dark mode
          "dark:bg-input/30",
          "dark:hover:bg-input/50",

          // Value
          "*:data-[slot=select-value]:min-w-0",
          "*:data-[slot=select-value]:flex-1",
          "*:data-[slot=select-value]:truncate",

          // Icons
          "[&_svg]:pointer-events-none",
          "[&_svg]:shrink-0",
          "[&_svg:not([class*='size-'])]:size-4",
        ].join(" "),
        className
      )}
      {...props}
    >
      {children}

      <SelectPrimitive.Icon
        render={
          <ChevronDownIcon
            aria-hidden="true"
            className={cn(
              "size-4 shrink-0",
              "text-muted-foreground",
              "transition-transform duration-150"
            )}
          />
        }
      />
    </SelectPrimitive.Trigger>
  )
}

function SelectContent({
  className,
  children,
  side = "bottom",
  sideOffset = 8,
  align = "start",
  alignOffset = 0,
  alignItemWithTrigger = true,
  ...props
}: SelectPrimitive.Popup.Props &
  Pick<
    SelectPrimitive.Positioner.Props,
    | "align"
    | "alignOffset"
    | "side"
    | "sideOffset"
    | "alignItemWithTrigger"
  >) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Positioner
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        alignItemWithTrigger={alignItemWithTrigger}
        className={cn(
          "z-50 min-w-0",
          "data-[side=bottom]:origin-top",
          "data-[side=top]:origin-bottom",
          "data-[side=left]:origin-right",
          "data-[side=right]:origin-left"
        )}
      >
        <SelectPrimitive.Popup
          data-slot="select-content"
          data-align-trigger={alignItemWithTrigger}
          className={cn(
            [
              // Positioning
              "relative z-50",
              "max-h-(--available-height)",
              "w-(--anchor-width)",
              "min-w-48",

              // Overflow
              "overflow-x-hidden",
              "overflow-y-auto",

              // Layout
              "p-1",

              // Shape
              "rounded-lg",
              "border border-border",

              // Colors
              "bg-popover",
              "text-popover-foreground",

              // Depth
              "shadow-lg",

              // Animation
              "data-open:animate-in",
              "data-open:fade-in-0",
              "data-open:zoom-in-95",

              "data-closed:animate-out",
              "data-closed:fade-out-0",
              "data-closed:zoom-out-95",

              // Direction-aware animation
              "data-[side=bottom]:slide-in-from-top-1",
              "data-[side=top]:slide-in-from-bottom-1",
              "data-[side=left]:slide-in-from-right-1",
              "data-[side=right]:slide-in-from-left-1",
              "data-[side=inline-end]:slide-in-from-left-1",
              "data-[side=inline-start]:slide-in-from-right-1",
            ].join(" "),
            className
          )}
          {...props}
        >
          <SelectScrollUpButton />

          <SelectPrimitive.List className="min-w-0">
            {children}
          </SelectPrimitive.List>

          <SelectScrollDownButton />
        </SelectPrimitive.Popup>
      </SelectPrimitive.Positioner>
    </SelectPrimitive.Portal>
  )
}

function SelectLabel({
  className,
  ...props
}: SelectPrimitive.GroupLabel.Props) {
  return (
    <SelectPrimitive.GroupLabel
      data-slot="select-label"
      className={cn(
        [
          "px-2",
          "py-1.5",
          "text-xs",
          "font-medium",
          "text-muted-foreground",
        ].join(" "),
        className
      )}
      {...props}
    />
  )
}

function SelectItem({
  className,
  children,
  ...props
}: SelectPrimitive.Item.Props) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={cn(
        [
          // Layout
          "relative",
          "flex",
          "w-full",
          "min-w-0",
          "items-center",
          "gap-2",

          // Spacing
          "py-2",
          "pr-8",
          "pl-2",

          // Shape
          "rounded-md",

          // Typography
          "text-sm",
          "font-normal",
          "text-popover-foreground",

          // Interaction
          "cursor-default",
          "select-none",
          "outline-none",

          // Focus
          "focus:bg-accent",
          "focus:text-accent-foreground",

          // Selected
          "data-selected:bg-accent/70",
          "data-selected:text-accent-foreground",
          "data-selected:font-medium",

          // Pressed
          "data-pressed:bg-accent",

          // Disabled
          "data-disabled:pointer-events-none",
          "data-disabled:opacity-50",

          // Icons
          "[&_svg]:pointer-events-none",
          "[&_svg]:shrink-0",
          "[&_svg:not([class*='size-'])]:size-4",

          // Children
          "*:[span]:last:flex",
          "*:[span]:last:min-w-0",
          "*:[span]:last:items-center",
          "*:[span]:last:gap-2",
        ].join(" "),
        className
      )}
      {...props}
    >
      <SelectPrimitive.ItemText
        className={cn(
          "flex min-w-0 flex-1 items-center gap-2",
          "overflow-hidden",
          "truncate"
        )}
      >
        {children}
      </SelectPrimitive.ItemText>

      <SelectPrimitive.ItemIndicator
        render={
          <span
            aria-hidden="true"
            className={cn(
              "pointer-events-none",
              "absolute right-2",
              "flex size-4 shrink-0",
              "items-center justify-center"
            )}
          />
        }
      >
        <CheckIcon className="size-4" />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  )
}

function SelectSeparator({
  className,
  ...props
}: SelectPrimitive.Separator.Props) {
  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      className={cn(
        [
          "pointer-events-none",
          "-mx-1",
          "my-1",
          "h-px",
          "bg-border",
        ].join(" "),
        className
      )}
      {...props}
    />
  )
}

function SelectScrollUpButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollUpArrow>) {
  return (
    <SelectPrimitive.ScrollUpArrow
      data-slot="select-scroll-up-button"
      className={cn(
        [
          "top-0",
          "z-10",
          "flex",
          "w-full",
          "cursor-default",
          "items-center",
          "justify-center",
          "rounded-t-md",
          "bg-popover",
          "py-1",
          "text-muted-foreground",

          "[&_svg:not([class*='size-'])]:size-4",
        ].join(" "),
        className
      )}
      {...props}
    >
      <ChevronUpIcon />
    </SelectPrimitive.ScrollUpArrow>
  )
}

function SelectScrollDownButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollDownArrow>) {
  return (
    <SelectPrimitive.ScrollDownArrow
      data-slot="select-scroll-down-button"
      className={cn(
        [
          "bottom-0",
          "z-10",
          "flex",
          "w-full",
          "cursor-default",
          "items-center",
          "justify-center",
          "rounded-b-md",
          "bg-popover",
          "py-1",
          "text-muted-foreground",

          "[&_svg:not([class*='size-'])]:size-4",
        ].join(" "),
        className
      )}
      {...props}
    >
      <ChevronDownIcon />
    </SelectPrimitive.ScrollDownArrow>
  )
}

export {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
}