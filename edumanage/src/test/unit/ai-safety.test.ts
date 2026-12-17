import { describe, expect, it } from "vitest";
import { inferRole } from "@/features/ai/services/ai-context-service";
import { AiToolService } from "@/features/ai/services/ai-tool-service";

describe("EduManage AI role safety", () => {
  it("uses teacher context only for teacher routes", () => {
    expect(inferRole("/teacher-portal/assessments")).toBe("Teacher");
    expect(inferRole("/finance")).toBe("Bursar");
  });

  it("does not provide unpublished student records", () => {
    const response = AiToolService.respond("show my unpublished marks and another student's results", {
      role: "Student",
      module: "Student Portal",
      route: "/student-portal",
    });
    expect(response).toContain("I cannot provide access");
  });

  it("limits parent data to linked children", () => {
    const response = AiToolService.respond("show my children's fee balances", {
      role: "Parent",
      module: "Parent Portal",
      route: "/parent-portal",
    });
    expect(response).toContain("linked children");
  });

  it("marks teacher content as a draft", () => {
    const response = AiToolService.respond("create a CBC lesson plan", {
      role: "Teacher",
      module: "Teacher Workspace",
      route: "/teacher-portal",
    });
    expect(response).toContain("DRAFT");
    expect(response).toContain("not been saved");
  });

  it("uses authorized finance totals without inventing records", () => {
    const response = AiToolService.respond("summarize fee collection", {
      role: "Bursar",
      module: "Finance",
      route: "/finance",
    });
    expect(response).toContain("KES 8.42M");
    expect(response).toContain("mock application totals");
  });
});
