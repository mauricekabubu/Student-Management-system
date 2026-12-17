import type { AiProvider } from "./ai-provider";
import type { AiContext, AiMessage } from "../types/ai.types";
import { AiToolService } from "../services/ai-tool-service";

export class MockAiProvider implements AiProvider {
  async respond(prompt: string, context: AiContext, history: AiMessage[]) {
    await new Promise((resolve) => window.setTimeout(resolve, 650));
    const response = AiToolService.respond(prompt, context);
    if (history.length > 8) return `${response}\n\nThis conversation has preserved recent context for continuity.`;
    return response;
  }
}
