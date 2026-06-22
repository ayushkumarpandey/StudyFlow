import React, { useRef, useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import AddMultipleTasksModal from "./AddMultipleTasksModal";

type DayType = "work" | "vacation" | "sickness";
const colorMap: Record<DayType, string> = {
  work: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300",
  vacation: "bg-teal-100 text-teal-800 dark:bg-teal-900/30 dark:text-teal-300",
  sickness: "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300",
};

interface TodayInfoBoxProps {
  dayType: DayType;
  events: string[];
  date: Date;
  doneMap: boolean[];
  onToggleDone: (eventIdx: number) => void;
  isToday: boolean;
  isSelected: boolean;
  onDayTypeChange: (t: DayType) => void;
  onAddEvent: (e: string) => void;
  onRemoveEvent: (i: number) => void;
  onAddTasks: (tasks: string[]) => void;
}

export default function TodayInfoBox({
  dayType,
  events,
  date,
  doneMap,
  onToggleDone,
  isToday,
  isSelected,
  onDayTypeChange,
  onAddEvent,
  onRemoveEvent,
  onAddTasks,
}: TodayInfoBoxProps) {
  // Evaluate if this day is in the past (strictly before today)
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  const isPast = date < now;

  return (
    <div className="bg-card shadow-md rounded-xl p-4 flex flex-col min-w-[260px] gap-2 border border-border/50">
      <div className="flex items-center mb-1">
        <div className={`px-2 py-1 rounded-lg text-xs font-semibold capitalize ${colorMap[dayType]}`}>
          {dayType}
        </div>
        <div className="ml-auto font-medium text-xs text-muted-foreground">
          {date.toLocaleDateString()}
        </div>
      </div>
      {/* Show day type selector only if selected and NOT past date */}
      {isSelected && !isPast && (
        <div className="mb-2">
          <div className="text-xs text-muted-foreground mb-1">Change Day Type</div>
          <RadioGroup
            value={dayType}
            onValueChange={(val) => onDayTypeChange(val as DayType)}
            className="flex gap-4"
          >
            <div className="flex items-center gap-2">
              <RadioGroupItem value="work" id="side-work" />
              <label htmlFor="side-work" className="text-blue-600 dark:text-blue-400 cursor-pointer">Work</label>
            </div>
            <div className="flex items-center gap-2">
              <RadioGroupItem value="vacation" id="side-vacation" />
              <label htmlFor="side-vacation" className="text-teal-600 dark:text-teal-400 cursor-pointer">Vacation</label>
            </div>
            <div className="flex items-center gap-2">
              <RadioGroupItem value="sickness" id="side-sickness" />
              <label htmlFor="side-sickness" className="text-orange-600 dark:text-orange-400 cursor-pointer">Sickness</label>
            </div>
          </RadioGroup>
        </div>
      )}

      <div className="text-xs text-muted-foreground mb-1">
        Events for {isToday ? "today" : date.toLocaleDateString()}:
      </div>
      <ul className="space-y-1">
        {events.length
          ? events.map((e, i) => (
              <li key={i} className="text-sm bg-muted/60 rounded-lg px-2 py-1 flex items-center gap-2 transition-colors hover:bg-muted">
                <Checkbox
                  checked={!!doneMap[i]}
                  onCheckedChange={() => {
                    if (!isPast) onToggleDone(i);
                  }}
                  className="border-blue-400 mr-1 data-[state=checked]:bg-blue-500 data-[state=checked]:border-blue-500"
                  aria-label={doneMap[i] ? "Mark as not done" : "Mark as done"}
                  id={`event-checkbox-${i}`}
                  disabled={isPast}
                />
                {doneMap[i] && (
                  <Check size={18} className="text-blue-500 mr-1" />
                )}
                <span className={doneMap[i] ? "line-through text-muted-foreground" : ""}>{e}</span>
                {/* Remove button only if not past */}
                {!isPast && (
                  <Button
                    variant="ghost"
                    size="icon"
                    className="ml-auto text-destructive hover:bg-red-50 dark:hover:bg-red-900/20"
                    onClick={() => onRemoveEvent(i)}
                    aria-label="Remove"
                    title="Remove"
                  >
                    ✕
                  </Button>
                )}
              </li>
            ))
          : null /* No placeholder or empty message */ }
      </ul>
      
      {/* Only show 'Add To Do' button if not past */}
      {isSelected && !isPast && (
        <div className="flex flex-col gap-2 mt-3">
          <div className="flex gap-2">
            <AddMultipleTasksModal 
              onAddTasks={onAddTasks}
              buttonLabel="Add multiple To Dos"
            />
          </div>
        </div>
      )}
    </div>
  );
}
