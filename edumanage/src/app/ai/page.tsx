"use client";

import { useMemo, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import {
  Copy,
  Download,
  FileText,
  Menu,
  MessageSquare,
  Plus,
  RotateCcw,
  Search,
  Send,
  Sparkles,
  Trash2,
  Bookmark,
  Check,
  X,
} from "lucide-react";
import { MockAiProvider } from "@/features/ai/providers/mock-ai-provider";
import { getAiContext, inferRole } from "@/features/ai/services/ai-context-service";
import { useAiStore } from "@/features/ai/stores/ai-store";
import type { AiMessage } from "@/features/ai/types/ai.types";

const rolePrompts = {
  Administrator: ["Give me a summary of Greenfield Academy", "Identify incomplete student records", "Summarize this month's school performance"],
  Principal: ["Compare academic performance across classes", "Summarize attendance for this term", "Prepare a school performance report"],
  Bursar: ["Summarize fee collection this term", "Identify classes with outstanding fee balances", "Compare collections with the previous term"],
  Teacher: ["Create a Grade 7 Mathematics lesson plan on fractions", "Generate ten assessment questions on algebra", "Analyze my class's performance in Mathematics"],
  Parent: ["Explain Brian's latest published report", "Summarize his attendance", "Explain our current fee statement"],
  Student: ["Explain linear equations with examples", "Create a revision plan for Mathematics", "Explain my published assignment feedback"],
};

export default function AiPage() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const baseContext = getAiContext(pathname);
  const returnPath = searchParams.get("return");
  const moduleParam = searchParams.get("module");
  const context = {
    ...baseContext,
    role: returnPath ? inferRole(returnPath) : baseContext.role,
    module: returnPath ? (moduleParam || baseContext.module) : baseContext.module,
  };
  const [prompt, setPrompt] = useState("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [confirmation, setConfirmation] = useState<{ title: string; detail: string } | null>(null);
  const [toast, setToast] = useState("");
  const { conversations, activeId, setActiveId, createConversation, updateConversation } = useAiStore();

  const visibleConversations = useMemo(() => {
    const needle = search.trim().toLowerCase();
    return conversations.filter((conversation) =>
      !needle ||
      conversation.title.toLowerCase().includes(needle) ||
      conversation.messages.some((message) => message.content.toLowerCase().includes(needle)),
    );
  }, [conversations, search]);
  const active = conversations.find((conversation) => conversation.id === activeId) ?? null;

  const sendPrompt = async (text = prompt) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;
    const id = active?.id ?? createConversation(context.role, context.module);
    const history = conversations.find((conversation) => conversation.id === id)?.messages ?? active?.messages ?? [];
    const userMessage: AiMessage = {
      id: `message-${history.length + 1}-user`,
      role: "user",
      content: trimmed,
      createdAt: new Date().toISOString(),
    };
    updateConversation(id, {
      title: trimmed.length > 36 ? `${trimmed.slice(0, 36)}...` : trimmed,
      messages: [...history, userMessage],
    });
    setPrompt("");
    setLoading(true);
    try {
      const response = await new MockAiProvider().respond(trimmed, context, [...history, userMessage]);
      const assistantMessage: AiMessage = {
        id: `message-${history.length + 2}-assistant`,
        role: "assistant",
        content: response,
        createdAt: new Date().toISOString(),
        verified: /^([A-Za-z*])/i.test(response),
      };
      const current = useAiStore.getState().conversations.find((conversation) => conversation.id === id);
      updateConversation(id, { messages: [...(current?.messages ?? [...history, userMessage]), assistantMessage] });
    } finally {
      setLoading(false);
    }
  };

  const copyText = async (text: string) => {
    await navigator.clipboard?.writeText(text);
    setToast("Response copied");
    window.setTimeout(() => setToast(""), 2200);
  };

  const exportConversation = () => {
    if (!active) return;
    const text = active.messages.map((message) => `${message.role === "user" ? "User" : "EduManage AI"}:\n${message.content}`).join("\n\n");
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${active.title.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const recentPrompt = rolePrompts[context.role];

  return (
    <div className="mx-auto flex h-[calc(100vh-152px)] max-w-[1600px] overflow-hidden rounded-xl border border-[#e8ecf2] bg-white shadow-[0_2px_12px_rgba(15,23,42,.04)]">
      <aside className={`${historyOpen ? "absolute inset-y-0 left-0 z-40 flex" : "hidden"} w-[280px] shrink-0 flex-col border-r border-[#edf0f4] bg-[#fbfcfe] lg:relative lg:flex`}>
        <div className="flex h-[68px] items-center justify-between border-b border-[#edf0f4] px-4">
          <div className="flex items-center gap-2"><div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white"><Sparkles size={18} /></div><div><p className="text-sm font-bold text-[#273444]">EduManage AI</p><p className="text-[10px] text-emerald-600">Simulated assistant</p></div></div>
          <button onClick={() => setHistoryOpen(false)} className="rounded-lg p-2 text-slate-400 lg:hidden" aria-label="Close history"><X size={17} /></button>
        </div>
        <div className="p-3">
          <button onClick={() => setActiveId(createConversation(context.role, context.module))} className="flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-blue-600 text-xs font-semibold text-white hover:bg-blue-700"><Plus size={16} /> New conversation</button>
          <label className="mt-3 flex h-9 items-center gap-2 rounded-lg border border-[#e8ecf2] bg-white px-3"><Search size={14} className="text-slate-400" /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search conversations" className="w-full bg-transparent text-xs outline-none" /></label>
        </div>
        <div className="flex-1 overflow-y-auto px-3 pb-3">
          {visibleConversations.map((conversation) => (
            <button key={conversation.id} onClick={() => { setActiveId(conversation.id); setHistoryOpen(false); }} className={`mb-1 flex w-full items-start gap-2 rounded-lg px-3 py-3 text-left ${activeId === conversation.id ? "bg-blue-50" : "hover:bg-slate-50"}`}>
              <MessageSquare size={15} className="mt-0.5 shrink-0 text-slate-400" />
              <span className="min-w-0 flex-1"><span className="block truncate text-xs font-semibold text-[#273444]">{conversation.title}</span><span className="mt-1 block truncate text-[10px] text-slate-400">{conversation.context} · {new Date(conversation.updatedAt).toLocaleDateString()}</span></span>
              {conversation.saved && <Bookmark size={12} className="mt-0.5 fill-blue-100 text-blue-600" />}
            </button>
          ))}
          {visibleConversations.length === 0 && <p className="px-3 py-8 text-center text-xs text-slate-400">No conversations found</p>}
        </div>
      </aside>

      <main className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-[68px] items-center justify-between border-b border-[#edf0f4] px-4 sm:px-6">
          <div className="flex items-center gap-3"><button onClick={() => setHistoryOpen(true)} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden" aria-label="Open conversation history"><Menu size={19} /></button><div><p className="text-xs font-bold text-[#273444]">{active?.title ?? "EduManage AI workspace"}</p><p className="mt-1 text-[10px] text-slate-400">{context.role} · {context.module} context</p></div></div>
          {active && <div className="flex items-center gap-1">
            <button onClick={() => updateConversation(active.id, { saved: !active.saved })} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100" aria-label="Save conversation"><Bookmark size={16} className={active.saved ? "fill-blue-100 text-blue-600" : ""} /></button>
            <button onClick={exportConversation} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100" aria-label="Export conversation"><Download size={16} /></button>
            <button onClick={() => updateConversation(active.id, { messages: [] })} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100" aria-label="Clear conversation"><Trash2 size={16} /></button>
          </div>}
        </header>

        <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-8">
          {!active?.messages.length && (
            <div className="mx-auto max-w-2xl">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-white"><Sparkles size={22} /></div>
              <h1 className="mt-5 text-xl font-bold text-[#273444]">How can I help today?</h1>
              <p className="mt-2 max-w-xl text-sm leading-6 text-[#84909f]">EduManage AI uses your <span className="font-semibold text-[#273444]">{context.role.toLowerCase()}</span> role and the <span className="font-semibold text-[#273444]">{context.module}</span> context. It only discusses authorized application data.</p>
              <div className="mt-6 grid gap-2 sm:grid-cols-2">
                {recentPrompt.map((suggestion) => <button key={suggestion} onClick={() => sendPrompt(suggestion)} className="rounded-lg border border-[#e8ecf2] px-4 py-3 text-left text-xs font-semibold text-[#273444] hover:border-blue-200 hover:bg-blue-50/40">{suggestion}</button>)}
              </div>
            </div>
          )}
          {active?.messages.map((message) => (
            <div key={message.id} className={`mx-auto mb-5 max-w-3xl ${message.role === "user" ? "flex justify-end" : ""}`}>
              {message.role === "assistant" ? (
                <div className="flex gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white"><Sparkles size={15} /></div>
                  <div className="min-w-0 flex-1 rounded-xl border border-[#e8ecf2] bg-[#fbfcfe] px-4 py-4">
                    <div className="mb-3 flex items-center gap-2 text-[10px] font-semibold text-slate-400"><span className="rounded bg-emerald-50 px-2 py-1 text-emerald-700">SIMULATED AI</span><span>Context: {active.context}</span></div>
                    <div className="whitespace-pre-wrap text-[13px] leading-6 text-[#273444]">{message.content}</div>
                    <div className="mt-4 flex flex-wrap gap-2 border-t border-[#edf0f4] pt-3">
                      <button onClick={() => copyText(message.content)} className="inline-flex items-center gap-1.5 rounded-md px-2 py-1.5 text-[10px] font-semibold text-slate-500 hover:bg-slate-100"><Copy size={12} /> Copy</button>
                      <button onClick={() => sendPrompt("Please refine this response and provide an editable version")} className="inline-flex items-center gap-1.5 rounded-md px-2 py-1.5 text-[10px] font-semibold text-slate-500 hover:bg-slate-100"><RotateCcw size={12} /> Regenerate</button>
                      {/draft|lesson plan|assessment|rubric|announcement/i.test(message.content) && <button onClick={() => setConfirmation({ title: "Save generated content as draft?", detail: "This creates an editable draft. It will not publish or modify an official EduManage record." })} className="inline-flex items-center gap-1.5 rounded-md px-2 py-1.5 text-[10px] font-semibold text-blue-600 hover:bg-blue-50"><FileText size={12} /> Save as draft</button>}
                    </div>
                  </div>
                </div>
              ) : <div className="max-w-[75%] rounded-xl bg-[#273444] px-4 py-3 text-xs leading-5 text-white">{message.content}</div>}
            </div>
          ))}
          {loading && <div className="mx-auto flex max-w-3xl gap-3"><div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white"><Sparkles size={15} /></div><div className="flex items-center gap-1 rounded-xl border border-[#e8ecf2] px-4 py-3"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-blue-500" /><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-blue-400 [animation-delay:150ms]" /><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-blue-300 [animation-delay:300ms]" /></div></div>}
        </div>

        <div className="border-t border-[#edf0f4] p-3 sm:px-6 sm:py-4">
          <div className="mx-auto max-w-3xl">
            <div className="flex items-end gap-2 rounded-xl border border-[#dfe5ed] bg-white p-2 shadow-[0_4px_18px_rgba(15,23,42,.04)] focus-within:border-blue-300">
              <textarea value={prompt} onChange={(event) => setPrompt(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); void sendPrompt(); } }} rows={2} placeholder={`Ask EduManage AI about ${context.module.toLowerCase()}...`} className="min-h-[44px] flex-1 resize-none bg-transparent px-2 py-2 text-xs outline-none" />
              <button onClick={() => void sendPrompt()} disabled={!prompt.trim() || loading} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white disabled:cursor-not-allowed disabled:opacity-40" aria-label="Send prompt"><Send size={16} /></button>
            </div>
            <p className="mt-2 text-center text-[9px] text-slate-400">AI-generated content is not a verified school record. Do not include unnecessary child data in prompts.</p>
          </div>
        </div>
      </main>

      {confirmation && <div className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/40 p-4"><button onClick={() => setConfirmation(null)} className="absolute inset-0" aria-label="Cancel confirmation" /><div className="relative z-10 w-full max-w-md rounded-xl border border-[#e8ecf2] bg-white p-5 shadow-2xl"><div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600"><Check size={18} /></div><h2 className="mt-4 text-sm font-bold text-[#273444]">{confirmation.title}</h2><p className="mt-2 text-xs leading-5 text-[#84909f]">{confirmation.detail}</p><div className="mt-5 flex justify-end gap-2"><button onClick={() => setConfirmation(null)} className="h-9 rounded-lg border border-[#e8ecf2] px-3 text-xs font-semibold text-slate-500">Cancel</button><button onClick={() => { setConfirmation(null); setToast("Saved as draft"); window.setTimeout(() => setToast(""), 2200); }} className="h-9 rounded-lg bg-blue-600 px-3 text-xs font-semibold text-white">Save Draft</button></div></div></div>}
      {toast && <div className="fixed bottom-5 right-5 z-[90] rounded-lg bg-[#273444] px-4 py-3 text-xs font-semibold text-white shadow-xl">{toast}</div>}
    </div>
  );
}
