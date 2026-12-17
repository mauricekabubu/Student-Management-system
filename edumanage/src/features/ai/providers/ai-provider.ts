import type { AiContext, AiMessage } from "../types/ai.types";

export interface AiProvider {
  respond(prompt: string, context: AiContext, history: AiMessage[]): Promise<string>;
}
