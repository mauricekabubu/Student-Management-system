"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { AiConversation, AiRole } from "../types/ai.types";

type AiStore = {
  conversations: AiConversation[];
  activeId: string | null;
  setActiveId: (id: string) => void;
  createConversation: (role: AiRole, context: string) => string;
  updateConversation: (id: string, conversation: Partial<AiConversation>) => void;
  deleteConversation: (id: string) => void;
};

export const useAiStore = create<AiStore>()(
  persist(
    (set, get) => ({
      conversations: [],
      activeId: null,
      setActiveId: (id) => set({ activeId: id }),
      createConversation: (role, context) => {
        const id = `conv-${Date.now()}`;
        const conversation: AiConversation = {
          id,
          title: "New conversation",
          role,
          context,
          saved: false,
          updatedAt: new Date().toISOString(),
          messages: [],
        };
        set({ conversations: [conversation, ...get().conversations], activeId: id });
        return id;
      },
      updateConversation: (id, updates) =>
        set({
          conversations: get()
            .conversations.map((conversation) =>
              conversation.id === id
                ? { ...conversation, ...updates, updatedAt: new Date().toISOString() }
                : conversation,
            )
            .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)),
        }),
      deleteConversation: (id) =>
        set({
          conversations: get().conversations.filter((conversation) => conversation.id !== id),
          activeId: get().activeId === id ? null : get().activeId,
        }),
    }),
    { name: "edumanage-ai-conversations" },
  ),
);
