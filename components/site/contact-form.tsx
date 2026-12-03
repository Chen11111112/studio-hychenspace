"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { CheckCircle2Icon, Loader2Icon, SendIcon } from "lucide-react";
import { toast } from "sonner";
import { submitContact } from "@/app/actions/contact";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { budgetValues, initialContactState, serviceValues, type ContactState } from "@/lib/contact";
import type { Dictionary, Locale } from "@/lib/i18n";
import { plans, type PlanId } from "@/lib/pricing";
import { useClientSnapshot } from "@/lib/use-client-snapshot";

const getPlanParam = () => new URLSearchParams(window.location.search).get("plan");

type FormDict = Dictionary["contact"]["form"];

function FieldError({ id, messages }: { id: string; messages?: string[] }) {
  if (!messages?.length) return null;
  return (
    <p id={id} className="animate-in text-micro text-destructive fade-in slide-in-from-top-1">
      {messages[0]}
    </p>
  );
}

export function ContactForm({ locale, dict, planNames }: { locale: Locale; dict: FormDict; planNames: Record<PlanId, string> }) {
  const [formKey, setFormKey] = useState(0);
  return <ContactFormInner key={formKey} locale={locale} dict={dict} planNames={planNames} onReset={() => setFormKey((k) => k + 1)} />;
}

function ContactFormInner({
  locale,
  dict,
  planNames,
  onReset,
}: {
  locale: Locale;
  dict: FormDict;
  planNames: Record<PlanId, string>;
  onReset: () => void;
}) {
  const [state, formAction, pending] = useActionState(async (prev: ContactState, formData: FormData) => {
    const next = await submitContact(prev, formData);
    if (next.status === "success") toast.success(dict.successToast);
    else if (next.status === "error" && Object.keys(next.fieldErrors).length === 0) toast.error(next.message);
    return next;
  }, initialContactState);

  // Select 以受控方式管理，避免 React 表單重設時與 Radix 狀態不同步
  // 從方案頁「詢問這個方案」進來（?plan=starter）：預選服務並預填一句訊息
  const planId = useClientSnapshot(getPlanParam);
  const plan = plans.find((p) => p.id === planId);
  const [pickedService, setService] = useState<string | null>(null);
  const service = pickedService ?? plan?.service ?? "";
  const messageRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const el = messageRef.current;
    if (plan && el && !el.value) el.value = dict.planPrefill.replace("{plan}", planNames[plan.id]) + "\n";
  }, [plan, dict.planPrefill, planNames]);
  const [budget, setBudget] = useState("");

  if (state.status === "success") {
    return (
      <div className="flex animate-in flex-col items-start gap-4 rounded-xl border border-border bg-card p-8 duration-500 fade-in zoom-in-95" role="status">
        <CheckCircle2Icon className="size-8 animate-in text-brand-success duration-700 zoom-in-50 spin-in-12" />
        <h3 className="text-heading font-medium">
          {state.name ? dict.successTitleNamed.replace("{name}", state.name) : dict.successTitle}
        </h3>
        <p className="text-body text-muted-foreground">{dict.successBody}</p>
        <Button variant="outline" onClick={onReset}>
          {dict.again}
        </Button>
      </div>
    );
  }

  const errors = state.status === "error" ? state.fieldErrors : {};
  const values = state.status === "error" ? state.values : undefined;

  return (
    <form
      action={formAction}
      noValidate
      className="relative flex flex-col gap-5 rounded-xl border border-border bg-card p-6 transition-shadow duration-500 focus-within:shadow-[0_0_0_1px_var(--color-brand),0_24px_60px_-24px_var(--color-brand)] md:p-8"
    >
      <input type="hidden" name="locale" value={locale} />
      {/* honeypot：對真人隱藏 */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="name">{dict.name} *</Label>
          <Input
            id="name"
            name="name"
            autoComplete="name"
            placeholder={dict.namePlaceholder}
            defaultValue={values?.name}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
            className="h-10"
          />
          <FieldError id="name-error" messages={errors.name} />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="email">{dict.email} *</Label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder={dict.emailPlaceholder}
            defaultValue={values?.email}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            className="h-10"
          />
          <FieldError id="email-error" messages={errors.email} />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="company">{dict.company}</Label>
        <Input
          id="company"
          name="company"
          autoComplete="organization"
          placeholder={dict.optional}
          defaultValue={values?.company}
          aria-invalid={!!errors.company}
          className="h-10"
        />
        <FieldError id="company-error" messages={errors.company} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="service">{dict.service} *</Label>
          <input type="hidden" name="service" value={service} />
          <Select value={service} onValueChange={setService}>
            <SelectTrigger
              id="service"
              className="h-10! w-full"
              aria-invalid={!!errors.service}
              aria-describedby={errors.service ? "service-error" : undefined}
            >
              <SelectValue placeholder={dict.select} />
            </SelectTrigger>
            <SelectContent>
              {serviceValues.map((v) => (
                <SelectItem key={v} value={v}>
                  {dict.serviceOptions[v]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <FieldError id="service-error" messages={errors.service} />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="budget">{dict.budget}</Label>
          <input type="hidden" name="budget" value={budget} />
          <Select value={budget} onValueChange={setBudget}>
            <SelectTrigger id="budget" className="h-10! w-full">
              <SelectValue placeholder={dict.optional} />
            </SelectTrigger>
            <SelectContent>
              {budgetValues.map((v) => (
                <SelectItem key={v} value={v}>
                  {dict.budgetOptions[v]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="message">{dict.message} *</Label>
        <Textarea
          ref={messageRef}
          id="message"
          name="message"
          rows={5}
          placeholder={dict.messagePlaceholder}
          defaultValue={values?.message}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
          className="min-h-32"
        />
        <FieldError id="message-error" messages={errors.message} />
      </div>

      {state.status === "error" ? (
        <p className="text-caption text-destructive" aria-live="polite">
          {state.message}
        </p>
      ) : null}

      <Button type="submit" size="lg" disabled={pending} className="h-11 self-start px-5 text-body" data-magnetic>
        {pending ? <Loader2Icon className="animate-spin" /> : <SendIcon />}
        {pending ? dict.submitting : dict.submit}
      </Button>
    </form>
  );
}
