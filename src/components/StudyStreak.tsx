import React, { useState, useEffect } from "react";
import { Flame, Calendar, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

/** Reads / writes streak data to localStorage. */
const STREAK_KEY = "studyflow_streak";

interface StreakData {
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: string; // ISO date string (YYYY-MM-DD)
  totalDaysStudied: number;
  weekActivity: boolean[]; // last 7 days, [0] = 6 days ago … [6] = today
}

const defaultStreak: StreakData = {
  currentStreak: 0,
  longestStreak: 0,
  lastActiveDate: "",
  totalDaysStudied: 0,
  weekActivity: [false, false, false, false, false, false, false],
};

const todayISO = () => new Date().toISOString().slice(0, 10);

function loadStreak(): StreakData {
  try {
    const raw = localStorage.getItem(STREAK_KEY);
    if (raw) return JSON.parse(raw) as StreakData;
  } catch {
    // ignore
  }
  return { ...defaultStreak };
}

function saveStreak(data: StreakData) {
  localStorage.setItem(STREAK_KEY, JSON.stringify(data));
}

/**
 * Calculate diff in calendar days between two ISO date strings.
 */
function dayDiff(a: string, b: string): number {
  const da = new Date(a);
  const db = new Date(b);
  return Math.round((db.getTime() - da.getTime()) / (1000 * 60 * 60 * 24));
}

const WEEKDAY_LABELS = ["M", "T", "W", "T", "F", "S", "S"];

const StudyStreak: React.FC = () => {
  const [streak, setStreak] = useState<StreakData>(loadStreak);

  // On mount, reconcile streak with the current date.
  useEffect(() => {
    const today = todayISO();
    const data = loadStreak();

    if (data.lastActiveDate === today) {
      // Already recorded today — just show it.
      setStreak(data);
      return;
    }

    const diff = data.lastActiveDate ? dayDiff(data.lastActiveDate, today) : -1;

    if (diff === 1) {
      // Consecutive day — increment streak.
      data.currentStreak += 1;
    } else if (diff > 1) {
      // Streak broken — reset.
      data.currentStreak = 1;
    } else {
      // First ever visit.
      data.currentStreak = 1;
    }

    data.lastActiveDate = today;
    data.totalDaysStudied += 1;
    if (data.currentStreak > data.longestStreak) {
      data.longestStreak = data.currentStreak;
    }

    // Rebuild last 7 days activity
    data.weekActivity = buildWeekActivity(data);

    saveStreak(data);
    setStreak(data);
  }, []);

  return (
    <Card className="overflow-hidden glow-blue" id="study-streak-card">
      {/* Gradient header bar — Ocean Blue to Teal */}
      <div
        className="h-1.5"
        style={{
          background: "linear-gradient(90deg, hsl(210, 80%, 56%), hsl(195, 75%, 50%), hsl(170, 55%, 55%))",
        }}
      />
      <CardHeader className="pb-2">
        <CardTitle className="text-lg flex items-center gap-2">
          <Flame className="w-5 h-5" style={{ color: "hsl(25, 90%, 55%)" }} />
          Study Streak
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Primary Streak Display */}
        <div className="flex items-center gap-4">
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-inner"
            style={{
              background: streak.currentStreak > 0
                ? "linear-gradient(135deg, hsl(25, 90%, 55%), hsl(35, 85%, 50%))"
                : "hsl(var(--muted))",
            }}
          >
            <span className="text-2xl font-extrabold text-white">{streak.currentStreak}</span>
          </div>
          <div>
            <p className="text-sm font-semibold text-foreground">
              {streak.currentStreak === 0
                ? "Start your streak!"
                : streak.currentStreak === 1
                ? "1 day streak 🔥"
                : `${streak.currentStreak} day streak 🔥`}
            </p>
            <p className="text-xs text-muted-foreground">
              {streak.currentStreak > 0
                ? "Keep it going — come back tomorrow!"
                : "Study today to begin your streak"}
            </p>
          </div>
        </div>

        {/* Weekly Activity Grid */}
        <div>
          <p className="text-xs text-muted-foreground mb-2 uppercase tracking-wider font-medium">
            This Week
          </p>
          <div className="flex gap-1.5">
            {streak.weekActivity.map((active, i) => (
              <div key={i} className="flex flex-col items-center gap-1">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold transition-all duration-300"
                  style={{
                    background: active
                      ? "linear-gradient(135deg, hsl(210, 80%, 56%), hsl(195, 75%, 50%))"
                      : "hsl(var(--muted))",
                    color: active ? "#fff" : "hsl(var(--muted-foreground))",
                    boxShadow: active ? "0 2px 8px hsla(210, 80%, 56%, 0.3)" : "none",
                  }}
                >
                  {active ? "✓" : "–"}
                </div>
                <span className="text-[10px] text-muted-foreground">{getWeekdayLabel(i)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Stats row */}
        <div className="flex items-center justify-between pt-2 border-t border-border">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <TrendingUp className="w-3.5 h-3.5" />
            Best: <span className="font-semibold text-foreground">{streak.longestStreak} days</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Calendar className="w-3.5 h-3.5" />
            Total: <span className="font-semibold text-foreground">{streak.totalDaysStudied} days</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

/* ── Helpers ─────────────────────────────────────── */

function getWeekdayLabel(index: number): string {
  // Map index 0..6 to the correct weekday label for the last 7 days
  const today = new Date();
  const day = new Date(today);
  day.setDate(today.getDate() - (6 - index));
  return WEEKDAY_LABELS[((day.getDay() + 6) % 7)]; // Mon=0 … Sun=6
}

function buildWeekActivity(data: StreakData): boolean[] {
  const result: boolean[] = [];
  const today = new Date();
  for (let i = 6; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const iso = d.toISOString().slice(0, 10);
    // We know today is active. For past days, we check if they'd be in the streak.
    if (iso === data.lastActiveDate) {
      result.push(true);
    } else if (data.currentStreak > 0) {
      const diff = dayDiff(iso, data.lastActiveDate);
      result.push(diff >= 0 && diff < data.currentStreak);
    } else {
      result.push(false);
    }
  }
  return result;
}

export default StudyStreak;
