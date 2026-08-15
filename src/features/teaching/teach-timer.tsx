"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

export function TeachTimer({ minutes }: { minutes: number }) {
  const [seconds, setSeconds] = useState(minutes * 60);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    setSeconds(minutes * 60);
    setRunning(false);
  }, [minutes]);

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => setSeconds((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(timer);
  }, [running]);

  const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");

  return (
    <div className="flex items-center gap-2 rounded-2xl bg-white px-3 py-2 border border-line">
      <span className="font-mono text-lg font-bold">{mm}:{ss}</span>
      <Button size="sm" variant="secondary" onClick={() => setRunning((v) => !v)}>
        {running ? "Jeda" : "Timer"}
      </Button>
    </div>
  );
}
