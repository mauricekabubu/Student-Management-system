"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sparkles } from "lucide-react";
import { getAiContext } from "@/features/ai/services/ai-context-service";

export function AiAssistantButton() {
  const pathname = usePathname();
  const context = getAiContext(pathname);

  if (pathname === "/ai" || pathname === "/login") return null;

  return (
    <Link
      href={`/ai?role=${encodeURIComponent(context.role)}&module=${encodeURIComponent(context.module)}&return=${encodeURIComponent(pathname)}`}
      className="fixed bottom-5 right-5 z-[45] flex h-12 items-center gap-2 rounded-full bg-[#2563eb] px-4 text-xs font-semibold text-white shadow-[0_8px_24px_rgba(37,99,235,.28)] hover:bg-blue-700 sm:h-14"
      aria-label={`Open EduManage AI for ${context.module}`}
    >
      <Sparkles size={18} />
      <span className="hidden sm:inline">EduManage AI</span>
    </Link>
  );
}
