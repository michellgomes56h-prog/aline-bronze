"use client";

// Calendar no padrão shadcn/ui, em PT-BR, com as cores da marca.
import * as React from "react";
import { DayPicker } from "react-day-picker";
import { ptBR } from "react-day-picker/locale";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function Calendar({
  className,
  classNames,
  ...props
}: React.ComponentProps<typeof DayPicker>) {
  return (
    <DayPicker
      locale={ptBR}
      showOutsideDays
      className={cn("w-full", className)}
      classNames={{
        root: "relative w-full",
        months: "w-full",
        month: "w-full space-y-3",
        month_caption: "flex h-11 items-center justify-center",
        caption_label: "font-serif text-xl font-medium capitalize text-chocolate",
        nav: "absolute inset-x-0 top-0 flex h-11 items-center justify-between",
        button_previous:
          "inline-flex size-11 items-center justify-center rounded-full text-chocolate transition-colors hover:bg-champanhe disabled:opacity-30",
        button_next:
          "inline-flex size-11 items-center justify-center rounded-full text-chocolate transition-colors hover:bg-champanhe disabled:opacity-30",
        month_grid: "w-full border-collapse",
        weekdays: "flex",
        weekday:
          "flex-1 pb-1 text-center text-[12px] font-medium uppercase tracking-wider text-chocolate-suave",
        week: "flex w-full",
        day: "flex-1 p-0.5 text-center",
        day_button:
          "mx-auto inline-flex size-10 items-center justify-center rounded-full text-[15px] text-chocolate transition-colors hover:bg-champanhe focus-visible:outline-2 focus-visible:outline-dourado disabled:pointer-events-none",
        selected:
          "[&>button]:bg-chocolate [&>button]:text-creme [&>button]:hover:bg-chocolate",
        today: "[&>button]:ring-1 [&>button]:ring-dourado",
        outside: "opacity-40",
        disabled: "[&>button]:text-chocolate-suave/40 [&>button]:line-through",
        hidden: "invisible",
        ...classNames,
      }}
      components={{
        Chevron: ({ orientation, ...p }) =>
          orientation === "left" ? (
            <ChevronLeft className="size-5" strokeWidth={1.5} {...p} />
          ) : (
            <ChevronRight className="size-5" strokeWidth={1.5} {...p} />
          ),
      }}
      {...props}
    />
  );
}
