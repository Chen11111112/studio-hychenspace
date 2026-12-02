"use server";

import { z } from "zod";
import { makeContactSchema, type ContactFields, type ContactState } from "@/lib/contact";
import { defaultLocale, getDictionary, hasLocale } from "@/lib/i18n";

function readFields(formData: FormData): ContactFields {
  const get = (key: string) => {
    const value = formData.get(key);
    return typeof value === "string" ? value : "";
  };
  return {
    name: get("name"),
    email: get("email").trim(),
    company: get("company"),
    service: get("service"),
    budget: get("budget"),
    message: get("message"),
  };
}

/**
 * 聯絡表單 Server Action。
 * - 以 zod 驗證所有輸入（FormData 一律視為不可信），錯誤訊息依表單語系回傳
 * - honeypot 欄位擋掉大部分機器人
 * - 若設定 CONTACT_WEBHOOK_URL，會把詢問轉送到該 webhook（Slack / Discord / n8n 等）
 */
export async function submitContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const rawLocale = formData.get("locale");
  const locale = typeof rawLocale === "string" && hasLocale(rawLocale) ? rawLocale : defaultLocale;
  const errors = getDictionary(locale).contact.form.errors;

  // honeypot：真人看不到這個欄位，有值就當作機器人，假裝成功
  if (formData.get("website")) {
    return { status: "success", id: crypto.randomUUID(), name: "" };
  }

  const values = readFields(formData);
  const parsed = makeContactSchema(errors).safeParse({
    ...values,
    company: values.company || undefined,
    budget: values.budget || undefined,
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: errors.summary,
      fieldErrors: z.flattenError(parsed.error).fieldErrors,
      values,
    };
  }

  const inquiry = { ...parsed.data, locale, receivedAt: new Date().toISOString() };

  try {
    const webhook = process.env.CONTACT_WEBHOOK_URL;
    if (webhook) {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(inquiry),
      });
      if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
    } else {
      // 尚未接上通知管道，先記錄在伺服器 log
      console.info("[contact] new inquiry", JSON.stringify(inquiry));
    }
  } catch (error) {
    console.error("[contact] failed to deliver inquiry", error);
    return { status: "error", message: errors.delivery, fieldErrors: {}, values };
  }

  return { status: "success", id: crypto.randomUUID(), name: parsed.data.name };
}
