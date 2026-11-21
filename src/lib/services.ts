/*
 * The three services, in display order. Copy lives in
 * t.serviceCatalog.items (same order); pages live under /services.
 */
import { Cpu, GraduationCap, Sparkles } from "lucide-react";
import { PAGE_PATHS } from "@/lib/i18n";

export const SERVICES = [
  { key: "transform", path: PAGE_PATHS.aiTransformation, icon: GraduationCap },
  { key: "build", path: PAGE_PATHS.fde, icon: Cpu },
  { key: "grow", path: PAGE_PATHS.contentStudio, icon: Sparkles },
] as const;

export type ServiceKey = (typeof SERVICES)[number]["key"];
