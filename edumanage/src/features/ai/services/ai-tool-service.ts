import type { AiContext } from "../types/ai.types";

const schoolData = {
  students: 1248,
  attendance: 94.6,
  collection: "KES 8.42M",
  outstanding: "KES 1.86M",
  classes: 42,
};

export class AiToolService {
  static respond(prompt: string, context: AiContext): string {
    const text = prompt.toLowerCase();

    if (context.role === "Student") {
      if (/mark|result|grade|score/.test(text)) {
        return "**Verified scope:** I can explain only published results for the linked student.\n\nYour latest published Mathematics result is 86% (A-). The result reflects CAT and examination scores. For unpublished marks or another student's records, I cannot provide access.";
      }
      if (/assignment|homework/.test(text)) {
        return "**Verified school record:** Linear equations practice is due on 18 December 2026 for Grade 8 Red.\n\n**Study guidance:** Complete fractions preparation first, then solve five linear equations in stages. This is AI study guidance, not a change to the official assignment.";
      }
      return "I can explain concepts, revise published assignments and create study practice for Grade 8. I cannot reveal unpublished marks or other students' information.";
    }

    if (context.role === "Parent") {
      if (/fee|balance|payment/.test(text)) {
        return "**Verified family record:** Brian Mwangi has a fee balance of KES 12,500, due 20 December 2026. Angela Mwangi has no current balance.\n\nThese figures are available only for your linked children.";
      }
      return "**Verified child information:** Brian Mwangi is in Grade 8 Blue with 96.2% attendance and an 82% current average.\n\nI can explain his published report, attendance, fee statement or school announcements. I will not show information for unrelated children.";
    }

    if (context.role === "Teacher") {
      if (/lesson plan|fractions|cbc/.test(text)) {
        return "## Draft lesson plan\n\n**Subject:** Mathematics  \n**Class:** Grade 7 Blue  \n**Topic:** Fractions  \n**Duration:** 40 minutes\n\n### Learning outcomes\n- Represent fractions using diagrams.\n- Add and subtract fractions with unlike denominators.\n- Explain the method used to solve each problem.\n\n### Learning activities\n1. Starter review of equivalent fractions.\n2. Teacher demonstration using fraction bars.\n3. Paired problem solving.\n4. Individual exit ticket.\n\n**Assessment:** Five short questions and an observation rubric.\n\nThis is an editable DRAFT. It has not been saved to the official lesson plan record.";
      }
      if (/assessment|questions|quiz|rubric/.test(text)) {
        return "## Draft assessment\n\n**Mathematics — Linear equations**\n\n1. Solve \(2x + 5 = 17\).\n2. Find \(x\) when \(3x - 4 = 20\).\n3. State the inverse operation used in a three-step equation.\n4. Represent a real-life situation with a linear equation.\n5. Explain whether \(x = 3\) satisfies \(2x + 1 = 7\).\n\n**Rubric:**\n- 4 points: accurate and clearly explained\n- 3 points: accurate with minor omission\n- 2 points: partial understanding\n- 1 point: basic attempt\n- 0 points: no evidence\n\nThis draft may be edited before saving.";
      }
      if (/attendance|absent|absentee/.test(text)) {
        return "**Verified assigned-class data:** Grade 8 Red is currently at 95.0% attendance: 38 present, 1 absent and 1 late.\n\n**Observation:** Attendance is slightly below the school-wide 94.6% summary but remains above the registered class baseline. Follow-up is suggested only for assigned students.";
      }
      return `**Current context:** ${context.module}\n\nI can prepare draft lesson plans, assessments, assignments, feedback and authorized performance summaries for your assigned classes and subjects. I cannot access unrelated classes or modify published records.`;
    }

    if (context.role === "Bursar") {
      if (/collection|outstanding|fee|financial|payment/.test(text)) {
        return `## Authorized finance summary\n\n- Fee collection: **${schoolData.collection}**\n- Outstanding balances: **${schoolData.outstanding}**\n- Scope: current fee records\n\n**Data note:** These figures come from authorized mock application totals. Reversals and suspicious payments require verification in Finance before action.`;
      }
    }

    if (/summary|performance|school/.test(text)) {
      return `## Greenfield Academy overview\n\n- Students: **${schoolData.students.toLocaleString()}**\n- Classes: **${schoolData.classes}**\n- Attendance: **${schoolData.attendance}%**\n- Fee collection: **${schoolData.collection}**\n- Outstanding balances: **${schoolData.outstanding}**\n\n**Verified data:** These totals reflect the current authorized mock application data. **AI insight:** Prioritize incomplete assessments and outstanding fee accounts, but confirm details in the source module.`;
    }
    if (/attendance|absentee/.test(text)) {
      return `**Verified school attendance:** ${schoolData.attendance}% present today. Grade 8 Red is at 95.0% and should be reviewed against other class records before intervention.`;
    }
    return `I am ready to work with the ${context.module} module. Ask for a verified summary, a draft report or an editable school workflow. I will distinguish retrieved data from AI-generated suggestions.`;
  }
}
