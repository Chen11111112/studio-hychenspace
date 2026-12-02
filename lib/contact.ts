import { z } from "zod";
import type { Dictionary } from "@/lib/i18n";

// 聯絡表單的共用定義（client 與 server action 共用）。顯示文字放在字典裡。

export const serviceValues = ["system", "website", "both", "other"] as const;
export const budgetValues = ["lt-10", "10-30", "30-80", "gt-80", "unknown"] as const;

type FormErrors = Dictionary["contact"]["form"]["errors"];

export function makeContactSchema(e: FormErrors) {
  return z.object({
    name: z.string().trim().min(1, e.nameRequired).max(50, e.nameTooLong),
    email: z.email(e.email).max(120, e.email),
    company: z.string().trim().max(80, e.companyTooLong).optional(),
    service: z.enum(serviceValues, e.service),
    budget: z.enum(budgetValues).optional(),
    message: z.string().trim().min(10, e.messageTooShort).max(2000, e.messageTooLong),
  });
}

export type ContactInput = z.infer<ReturnType<typeof makeContactSchema>>;

export type ContactFields = {
  name: string;
  email: string;
  company: string;
  service: string;
  budget: string;
  message: string;
};

export type ContactState =
  | { status: "idle" }
  | {
      status: "error";
      message: string;
      fieldErrors: Partial<Record<keyof ContactInput, string[]>>;
      values: ContactFields;
    }
  | { status: "success"; id: string; name: string };

export const initialContactState: ContactState = { status: "idle" };
