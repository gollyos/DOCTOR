"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  format,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addMonths,
  subMonths,
  eachDayOfInterval,
  isSameDay,
  isSameMonth,
  isToday,
} from "date-fns";
import { isPastDate, isDateAvailable } from "@/lib/utils";

interface CalendarProps {
  selected: Date | null;
  onSelect: (date: Date) => void;
}

export default function AppointmentCalendar({ selected, onSelect }: CalendarProps) {
  const [viewMonth, setViewMonth] = useState(new Date());

  const monthStart = startOfMonth(viewMonth);
  const monthEnd = endOfMonth(viewMonth);
  const calStart = startOfWeek(monthStart, { weekStartsOn: 1 });
  const calEnd = endOfWeek(monthEnd, { weekStartsOn: 1 });
  const days = eachDayOfInterval({ start: calStart, end: calEnd });

  const weekDays = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

  return (
    <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-card">
      {/* Month navigator */}
      <div className="flex items-center justify-between mb-4">
        <motion.button
          onClick={() => setViewMonth(subMonths(viewMonth, 1))}
          className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center text-[#64748B] transition-colors"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <ChevronLeft className="w-4 h-4" />
        </motion.button>

        <div className="font-bold text-[#1A1A2E] text-sm">
          {format(viewMonth, "MMMM yyyy")}
        </div>

        <motion.button
          onClick={() => setViewMonth(addMonths(viewMonth, 1))}
          className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center text-[#64748B] transition-colors"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <ChevronRight className="w-4 h-4" />
        </motion.button>
      </div>

      {/* Weekday headers */}
      <div className="grid grid-cols-7 mb-2">
        {weekDays.map((d) => (
          <div key={d} className="text-center text-xs font-semibold text-[#64748B] py-1">
            {d}
          </div>
        ))}
      </div>

      {/* Day grid */}
      <div className="grid grid-cols-7 gap-0.5">
        {days.map((day) => {
          const past = isPastDate(day);
          const unavailable = !isDateAvailable(day) && !past;
          const disabled = past || !isSameMonth(day, viewMonth);
          const isSelected = selected ? isSameDay(day, selected) : false;
          const todayDay = isToday(day);

          let className =
            "relative h-9 w-full flex items-center justify-center text-xs rounded-xl transition-all duration-150 font-medium ";

          if (disabled) {
            className += "text-gray-200 cursor-default ";
          } else if (isSelected) {
            className += "text-white cursor-pointer ";
          } else if (unavailable) {
            className += "text-gray-300 cursor-not-allowed ";
          } else if (todayDay) {
            className += "text-[#0D9488] cursor-pointer hover:bg-[#0D9488]/10 border border-[#0D9488]/30 ";
          } else {
            className += "text-[#1A1A2E] cursor-pointer hover:bg-[#0D9488]/10 ";
          }

          return (
            <motion.button
              key={day.toString()}
              disabled={disabled || past || unavailable}
              onClick={() => onSelect(day)}
              className={className}
              style={
                isSelected
                  ? { background: "linear-gradient(135deg, #0D9488, #0F766E)" }
                  : undefined
              }
              whileHover={!disabled && !past && !unavailable ? { scale: 1.1 } : {}}
              whileTap={!disabled && !past && !unavailable ? { scale: 0.95 } : {}}
            >
              {format(day, "d")}
              {/* Availability dot */}
              {!disabled && !past && isSameMonth(day, viewMonth) && (
                <span
                  className={`absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full ${
                    unavailable ? "bg-red-300" : "bg-[#10B981]"
                  } ${isSelected ? "opacity-0" : "opacity-100"}`}
                />
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Legend */}
      <div className="mt-3 flex items-center gap-4 text-xs text-[#64748B]">
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#10B981]" />
          Available
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-red-300" />
          Unavailable
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#0D9488]" />
          Selected
        </span>
      </div>
    </div>
  );
}
