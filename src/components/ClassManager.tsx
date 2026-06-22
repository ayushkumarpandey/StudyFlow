
import React, { useState } from "react";
import { Button } from "@/components/ui/button";

type ClassManagerProps = {
  classes: string[];
  onAddClass: (c: string) => void;
  onDeleteClass: (c: string) => void;
};

export default function ClassManager({
  classes,
  onAddClass,
  onDeleteClass,
}: ClassManagerProps) {
  const [input, setInput] = useState("");
  return (
    <div className="mb-2">
      <form
        className="flex gap-2"
        onSubmit={e => {
          e.preventDefault();
          const v = input.trim();
          if (v && !classes.includes(v)) {
            onAddClass(v);
            setInput("");
          }
        }}
      >
        <input
          className="border border-blue-200 dark:border-blue-700 bg-white dark:bg-blue-950/20 px-2 py-1 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Add a class (e.g., codeforces)"
          aria-label="Class name"
        />
        <Button type="submit" size="sm" className="bg-blue-500 hover:bg-blue-600 text-white">Add</Button>
      </form>
      <div className="mt-1 flex flex-wrap gap-2">
        {classes.map(c => (
          <span className="bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded-lg px-2 py-0.5 flex items-center gap-1 text-sm transition-all hover:bg-blue-200 dark:hover:bg-blue-800/40" key={c}>
            <span>{c}</span>
            <button
              aria-label={`Delete ${c}`}
              className="ml-1 text-red-500 hover:text-red-700 text-xs transition-colors"
              onClick={() => onDeleteClass(c)}
              type="button"
            >✕</button>
          </span>
        ))}
      </div>
    </div>
  );
}

