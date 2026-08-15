import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function greetingByHour(date = new Date()) {
  const hour = date.getHours();
  if (hour < 11) return "Selamat pagi";
  if (hour < 15) return "Selamat siang";
  if (hour < 18) return "Selamat sore";
  return "Selamat malam";
}

export function teacherHonorific(name: string, gender?: string | null) {
  const clean = name.replace(/^(bu|pak|ibu|bapak)\s+/i, "");
  if (gender === "L") return `Pak ${clean}`;
  return `Bu ${clean}`;
}

export function firstName(name: string) {
  return name.split(" ")[0] ?? name;
}

export function formatPercent(value: number) {
  return `${Math.round(value)}%`;
}

export function safeJsonParse<T>(value: string | null | undefined, fallback: T): T {
  if (!value) return fallback;
  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
}

export function generateRoomCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  return Array.from({ length: 6 }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
}

export function masteryLabel(level: "MASTERED" | "NEEDS_PRACTICE" | "NEEDS_SUPPORT") {
  if (level === "MASTERED") return "Menguasai";
  if (level === "NEEDS_PRACTICE") return "Perlu Latihan";
  return "Perlu Pendampingan";
}

export function scoreToMastery(score: number) {
  if (score >= 80) return "MASTERED" as const;
  if (score >= 60) return "NEEDS_PRACTICE" as const;
  return "NEEDS_SUPPORT" as const;
}
