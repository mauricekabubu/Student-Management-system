export type AiRole = "Administrator" | "Principal" | "Bursar" | "Teacher" | "Parent" | "Student";

export type AiActionCategory = "READ" | "DRAFT" | "WRITE";

export type AiMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  createdAt: string;
  category?: AiActionCategory;
  verified?: boolean;
};

export type AiConversation = {
  id: string;
  title: string;
  role: AiRole;
  context: string;
  saved: boolean;
  updatedAt: string;
  messages: AiMessage[];
};

export type AiContext = {
  role: AiRole;
  module: string;
  route: string;
};
