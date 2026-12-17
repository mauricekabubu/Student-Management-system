import type { AiContext, AiRole } from "../types/ai.types";

export function inferRole(pathname: string): AiRole {
  if (pathname.startsWith("/teacher-portal")) return "Teacher";
  if (pathname.startsWith("/parent-portal")) return "Parent";
  if (pathname.startsWith("/student-portal")) return "Student";
  if (pathname.startsWith("/finance")) return "Bursar";
  return "Administrator";
}

export function getAiContext(pathname: string): AiContext {
  const moduleName = pathname.split("/").filter(Boolean)[0] ?? "dashboard";
  const moduleLabel =
    moduleName === "teacher-portal"
      ? "Teacher Workspace"
      : moduleName.charAt(0).toUpperCase() + moduleName.slice(1).replace(/-/g, " ");
  return {
    role: inferRole(pathname),
    module: moduleLabel,
    route: pathname,
  };
}
