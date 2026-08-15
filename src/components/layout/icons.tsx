import {
  BookOpen,
  Bot,
  Building2,
  ClipboardCheck,
  Gamepad2,
  Home,
  Library,
  LineChart,
  NotebookPen,
  Presentation,
  Settings,
  Sparkles,
  UserRound,
  Users,
  FileSpreadsheet,
  ListChecks,
  Baby,
} from "lucide-react";

const map = {
  home: Home,
  spark: Sparkles,
  teach: Presentation,
  game: Gamepad2,
  sheet: FileSpreadsheet,
  quiz: ListChecks,
  check: ClipboardCheck,
  class: Users,
  chart: LineChart,
  note: NotebookPen,
  bank: BookOpen,
  lib: Library,
  ai: Bot,
  kid: Baby,
  user: UserRound,
  school: Building2,
  settings: Settings,
};

export function NavIcon({ name, className }: { name: string; className?: string }) {
  const Icon = map[name as keyof typeof map] ?? Home;
  return <Icon className={className ?? "h-5 w-5"} />;
}
