"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useMemo, useState } from "react";

const slots = ["09:00 AM", "11:30 AM", "02:00 PM", "04:30 PM", "06:00 PM"];

function sameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export default function Calendar() {
  const today = new Date();
  const [viewDate, setViewDate] = useState(new Date(today.getFullYear(), today.getMonth(), 1));
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedSlot, setSelectedSlot] = useState("");

  const days = useMemo(() => {
    const firstDay = new Date(viewDate.getFullYear(), viewDate.getMonth(), 1);
    const start = new Date(firstDay);
    start.setDate(firstDay.getDate() - firstDay.getDay());

    return Array.from({ length: 42 }, (_, index) => {
      const date = new Date(start);
      date.setDate(start.getDate() + index);
      return date;
    });
  }, [viewDate]);

  const monthLabel = viewDate.toLocaleString("en", { month: "long", year: "numeric" });

  const moveMonth = (direction: number) => {
    setViewDate((current) => new Date(current.getFullYear(), current.getMonth() + direction, 1));
  };

  return (
    <div>
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => moveMonth(-1)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 text-brand"
          aria-label="Previous month"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-brand">{monthLabel}</p>
        <button
          type="button"
          onClick={() => moveMonth(1)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 text-brand"
          aria-label="Next month"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-6 grid grid-cols-7 gap-2 text-center text-xs font-semibold uppercase tracking-[0.12em] text-secondary">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
          <span key={day}>{day}</span>
        ))}
      </div>

      <div className="mt-3 grid grid-cols-7 gap-2">
        {days.map((date) => {
          const isCurrentMonth = date.getMonth() === viewDate.getMonth();
          const isPast = date < new Date(today.getFullYear(), today.getMonth(), today.getDate());
          const isSelected = selectedDate ? sameDay(date, selectedDate) : false;

          return (
            <button
              key={date.toISOString()}
              type="button"
              disabled={!isCurrentMonth || isPast}
              onClick={() => {
                setSelectedDate(date);
                setSelectedSlot("");
              }}
              className={`aspect-square rounded-full text-sm font-semibold ${
                isSelected
                  ? "bg-brand text-white"
                  : isCurrentMonth && !isPast
                    ? "text-black hover:bg-brand hover:text-white"
                    : "text-black/20"
              }`}
            >
              {date.getDate()}
            </button>
          );
        })}
      </div>

      <div className="mt-8">
        <p className="text-sm font-semibold text-black">Preferred time</p>
        <div className="mt-3 flex flex-wrap gap-3">
          {slots.map((slot) => (
            <button
              key={slot}
              type="button"
              disabled={!selectedDate}
              onClick={() => setSelectedSlot(slot)}
              className={`rounded-full border px-4 py-2 text-sm font-semibold ${
                selectedSlot === slot
                  ? "border-brand bg-brand text-white"
                  : "border-black/10 text-black hover:border-brand disabled:text-secondary"
              }`}
            >
              {slot}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
