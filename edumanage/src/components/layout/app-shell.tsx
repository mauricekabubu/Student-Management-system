"use client";

import { Suspense } from "react";
import { useState } from "react";
import { AppSidebar } from "./app-sidebar";
import { AppTopbar } from "./app-topbar";
import { AiAssistantButton } from "./ai-assistant-button";

export function AppShell({ children }: { children: React.ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-[#f3f5f9]">
      <div className="hidden lg:block">
        <AppSidebar />
      </div>

      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <button
            className="absolute inset-0 bg-slate-950/50"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close navigation overlay"
          />
          <div className="relative z-10 h-full shadow-2xl">
<Suspense
  fallback={
    <aside className="hidden w-64 shrink-0 border-r bg-white lg:block">
      <div className="p-6">
        <div className="h-8 w-32 animate-pulse rounded bg-gray-200" />
      </div>
    </aside>
  }
>
  <AppSidebar onClose={() => setMobileMenuOpen(false)} />
</Suspense>          </div>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <AppTopbar onMenuClick={() => setMobileMenuOpen(true)} />
        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
        <footer className="border-t border-[#e5eaf1] bg-white px-6 py-4 text-center text-[11px] text-slate-400">
          © 2026 EduManage · Greenfield Academy · Demonstration environment
        </footer>
        <AiAssistantButton />
      </div>
    </div>
  );
}
