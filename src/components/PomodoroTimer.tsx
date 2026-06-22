import React, { useState, useEffect, useRef, useCallback } from "react";
import { Timer, Play, Pause, RotateCcw, X, Coffee, Brain } from "lucide-react";
import { Button } from "@/components/ui/button";

type TimerMode = "focus" | "break";

const FOCUS_MINUTES = 25;
const BREAK_MINUTES = 5;

const PomodoroTimer: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<TimerMode>("focus");
  const [secondsLeft, setSecondsLeft] = useState(FOCUS_MINUTES * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [sessionsCompleted, setSessionsCompleted] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const totalSeconds = mode === "focus" ? FOCUS_MINUTES * 60 : BREAK_MINUTES * 60;
  const progress = ((totalSeconds - secondsLeft) / totalSeconds) * 100;

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60).toString().padStart(2, "0");
    const s = (secs % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  const tick = useCallback(() => {
    setSecondsLeft((prev) => {
      if (prev <= 1) {
        // Timer finished
        if (mode === "focus") {
          setSessionsCompleted((s) => s + 1);
          setMode("break");
          return BREAK_MINUTES * 60;
        } else {
          setMode("focus");
          return FOCUS_MINUTES * 60;
        }
      }
      return prev - 1;
    });
  }, [mode]);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(tick, 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning, tick]);

  const handleReset = () => {
    setIsRunning(false);
    setMode("focus");
    setSecondsLeft(FOCUS_MINUTES * 60);
  };

  const handleToggle = () => setIsRunning((r) => !r);

  // Circumference for SVG circular progress
  const radius = 58;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <>
      {/* Floating Action Button */}
      <button
        id="pomodoro-fab"
        onClick={() => setIsOpen((o) => !o)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95"
        style={{
          background: mode === "focus"
            ? "linear-gradient(135deg, hsl(234, 85%, 55%), hsl(250, 70%, 55%))"
            : "linear-gradient(135deg, hsl(150, 60%, 45%), hsl(170, 55%, 50%))",
        }}
        title="Pomodoro Timer"
      >
        {isOpen ? (
          <X className="w-6 h-6 text-white" />
        ) : (
          <Timer className="w-6 h-6 text-white" />
        )}
        {/* Pulse ring when running */}
        {isRunning && !isOpen && (
          <span className="absolute inset-0 rounded-full animate-ping opacity-30" style={{
            background: mode === "focus"
              ? "hsl(234, 85%, 55%)"
              : "hsl(150, 60%, 45%)",
          }} />
        )}
      </button>

      {/* Timer Panel */}
      {isOpen && (
        <div
          id="pomodoro-panel"
          className="fixed bottom-24 right-6 z-50 w-72 rounded-2xl shadow-2xl border border-border overflow-hidden transition-all duration-300 animate-in slide-in-from-bottom-4"
          style={{
            background: "hsl(var(--card))",
            backdropFilter: "blur(20px)",
          }}
        >
          {/* Header */}
          <div
            className="px-5 py-3 flex items-center justify-between"
            style={{
              background: mode === "focus"
                ? "linear-gradient(135deg, hsl(234, 85%, 55%), hsl(250, 70%, 55%))"
                : "linear-gradient(135deg, hsl(150, 60%, 45%), hsl(170, 55%, 50%))",
            }}
          >
            <div className="flex items-center gap-2 text-white">
              {mode === "focus" ? (
                <Brain className="w-4 h-4" />
              ) : (
                <Coffee className="w-4 h-4" />
              )}
              <span className="text-sm font-semibold uppercase tracking-wider">
                {mode === "focus" ? "Focus Time" : "Break Time"}
              </span>
            </div>
            <span className="text-white/80 text-xs font-medium">
              {sessionsCompleted} session{sessionsCompleted !== 1 ? "s" : ""}
            </span>
          </div>

          {/* Timer Circle */}
          <div className="flex flex-col items-center py-6">
            <div className="relative w-36 h-36">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 128 128">
                {/* Background ring */}
                <circle
                  cx="64" cy="64" r={radius}
                  fill="none"
                  strokeWidth="6"
                  stroke="hsl(var(--muted))"
                />
                {/* Progress ring */}
                <circle
                  cx="64" cy="64" r={radius}
                  fill="none"
                  strokeWidth="6"
                  strokeLinecap="round"
                  stroke={mode === "focus" ? "hsl(234, 85%, 55%)" : "hsl(150, 60%, 45%)"}
                  strokeDasharray={circumference}
                  strokeDashoffset={offset}
                  style={{ transition: "stroke-dashoffset 0.5s ease" }}
                />
              </svg>
              {/* Time display */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold tabular-nums text-foreground">
                  {formatTime(secondsLeft)}
                </span>
                <span className="text-xs text-muted-foreground mt-1">
                  {mode === "focus" ? "Stay focused" : "Take a breather"}
                </span>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="px-5 pb-5 flex items-center justify-center gap-3">
            <Button
              variant="outline"
              size="icon"
              onClick={handleReset}
              className="rounded-full w-10 h-10"
              title="Reset"
            >
              <RotateCcw className="w-4 h-4" />
            </Button>
            <button
              onClick={handleToggle}
              className="w-12 h-12 rounded-full flex items-center justify-center text-white shadow-lg transition-all hover:scale-105 active:scale-95"
              style={{
                background: mode === "focus"
                  ? "linear-gradient(135deg, hsl(234, 85%, 55%), hsl(250, 70%, 55%))"
                  : "linear-gradient(135deg, hsl(150, 60%, 45%), hsl(170, 55%, 50%))",
              }}
              title={isRunning ? "Pause" : "Start"}
            >
              {isRunning ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
            </button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => {
                setIsRunning(false);
                setMode(mode === "focus" ? "break" : "focus");
                setSecondsLeft(mode === "focus" ? BREAK_MINUTES * 60 : FOCUS_MINUTES * 60);
              }}
              className="rounded-full w-10 h-10"
              title={mode === "focus" ? "Switch to Break" : "Switch to Focus"}
            >
              {mode === "focus" ? <Coffee className="w-4 h-4" /> : <Brain className="w-4 h-4" />}
            </Button>
          </div>
        </div>
      )}
    </>
  );
};

export default PomodoroTimer;
