"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

export function TeachTimer({ minutes }: { minutes: number }) {
  const [tick, setTick] = useState(0);
  const [running, setRunning] = useState(false);
  const total = Math.max(0, minutes * 60 - tick);
  const mm = String(Math.floor(total / 60)).padStart(2, "0");
  const ss = String(total % 60).padStart(2, "0");

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => setTick((value) => value + 1), 1000);
    return () => clearInterval(timer);
  }, [running]);

  return (
    <div className="flex items-center gap-2 rounded-2xl bg-white px-3 py-2 border border-line">
      <span className="font-mono text-lg font-bold">{mm}:{ss}</span>
      <Button size="sm" variant="secondary" onClick={() => setRunning((value) => !value)}>
        {running ? "Jeda" : "Timer"}
      </Button>
    </div>
  );
}
