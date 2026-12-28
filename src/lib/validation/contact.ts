import { z } from "zod";

export const projectTypeValues = [
  "custom-software",
  "web-application",
  "mobile-app",
  "consulting",
  "dedicated-developers",
  "automation",
  "other",
] as const;

export const budgetValues = [
  "under-10k",
  "10k-25k",
  "25k-50k",
  "50k-100k",
  "100k-plus",
  "unknown",
] as const;

export type ContactMessages = {
  name: string;
  email: string;
  projectType: string;
  budget: string;
  messageMin: string;
  messageMax: string;
};

const fallback: ContactMessages = {
  name: "Please enter your name.",
  email: "Please enter a valid email address.",
  projectType: "Please choose a project type.",
  budget: "Please choose a budget range.",
  messageMin: "Please write at least 20 characters.",
  messageMax: "Please keep your message under 5,000 characters.",
};

/** Shared by the client form (instant feedback) and the server action (authoritative). */
export function contactSchema(m: ContactMessages = fallback) {
  return z.object({
    name: z.string().trim().min(2, m.name).max(120, m.name),
    email: z.string().trim().max(254, m.email).pipe(z.email(m.email)),
    company: z.string().trim().max(160).optional().default(""),
    projectType: z.enum(projectTypeValues, { error: m.projectType }),
    budget: z.enum(budgetValues, { error: m.budget }),
    message: z.string().trim().min(20, m.messageMin).max(5000, m.messageMax),
  });
}

export type ContactInput = z.input<ReturnType<typeof contactSchema>>;
