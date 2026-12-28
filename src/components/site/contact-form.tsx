"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2 } from "lucide-react";
import { submitContact } from "@/actions/contact";
import { contactSchema, type ContactInput } from "@/lib/validation/contact";
import type { Dictionary } from "@/i18n/get-dictionary";
import type { Locale } from "@/i18n/config";
import { Button } from "@/components/ui/button";
import { FieldError, Input, Label, Select, Textarea } from "@/components/ui/form";

type FormLabels = Dictionary["contact"]["form"];

export function ContactForm({
  locale,
  labels,
  privacyHref,
}: {
  locale: Locale;
  labels: FormLabels;
  privacyHref: string;
}) {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [serverError, setServerError] = useState<string>("");
  const startedAt = useRef<number>(0);
  const honeypot = useRef<HTMLInputElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema(labels.validation)),
    defaultValues: { name: "", email: "", company: "", message: "" },
    mode: "onTouched",
  });

  async function onSubmit(values: ContactInput) {
    setServerError("");
    const result = await submitContact({
      locale,
      values,
      website: honeypot.current?.value ?? "",
      elapsedMs: Date.now() - startedAt.current,
    }).catch(() => ({ ok: false as const, error: "server" as const }));

    if (result.ok) {
      setStatus("success");
      reset();
      requestAnimationFrame(() => successRef.current?.focus());
      return;
    }
    if (result.error === "validation") {
      for (const [field, message] of Object.entries(result.fieldErrors)) {
        setError(field as keyof ContactInput, { message });
      }
      return;
    }
    setStatus("error");
    setServerError(result.error === "rate_limited" ? labels.errorRateLimit : labels.errorGeneric);
  }

  if (status === "success") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="rounded-card border-line bg-surface border p-8 outline-none sm:p-10"
      >
        <CheckCircle2 aria-hidden className="text-success size-10" />
        <h2 className="text-ink mt-5 text-2xl font-semibold">{labels.successTitle}</h2>
        <p className="text-muted mt-3 text-lg">{labels.successBody}</p>
        <Button variant="secondary" className="mt-8" onClick={() => setStatus("idle")}>
          {labels.sendAnother}
        </Button>
      </div>
    );
  }

  const err = (name: keyof ContactInput) => errors[name]?.message;

  return (
    <form
      noValidate
      onSubmit={(event) => void handleSubmit(onSubmit)(event)}
      className="rounded-card border-line bg-surface border p-6 sm:p-10"
      aria-describedby={serverError ? "form-error" : undefined}
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <Label htmlFor="name">{labels.name}</Label>
          <Input
            id="name"
            autoComplete="name"
            aria-invalid={!!err("name")}
            aria-describedby="name-error"
            {...register("name")}
          />
          <FieldError id="name-error" message={err("name")} />
        </div>
        <div>
          <Label htmlFor="email">{labels.email}</Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            aria-invalid={!!err("email")}
            aria-describedby="email-error"
            {...register("email")}
          />
          <FieldError id="email-error" message={err("email")} />
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="company">{labels.companyOptional}</Label>
          <Input id="company" autoComplete="organization" {...register("company")} />
        </div>
        <div>
          <Label htmlFor="projectType">{labels.projectType}</Label>
          <Select
            id="projectType"
            defaultValue=""
            aria-invalid={!!err("projectType")}
            aria-describedby="projectType-error"
            {...register("projectType")}
          >
            <option value="" disabled>
              {labels.select}
            </option>
            {labels.projectTypes.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </Select>
          <FieldError id="projectType-error" message={err("projectType")} />
        </div>
        <div>
          <Label htmlFor="budget">{labels.budget}</Label>
          <Select
            id="budget"
            defaultValue=""
            aria-invalid={!!err("budget")}
            aria-describedby="budget-error"
            {...register("budget")}
          >
            <option value="" disabled>
              {labels.select}
            </option>
            {labels.budgets.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </Select>
          <FieldError id="budget-error" message={err("budget")} />
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="message">{labels.message}</Label>
          <Textarea
            id="message"
            rows={7}
            placeholder={labels.messagePlaceholder}
            aria-invalid={!!err("message")}
            aria-describedby="message-error"
            {...register("message")}
          />
          <FieldError id="message-error" message={err("message")} />
        </div>
      </div>

      {/* Honeypot: visually hidden and skipped by assistive tech and autofill. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Website</label>
        <input
          ref={honeypot}
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {serverError ? (
        <p
          id="form-error"
          role="alert"
          className="bg-danger/10 text-danger mt-6 rounded-xl px-4 py-3 text-sm"
        >
          {serverError}
        </p>
      ) : null}

      <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-muted max-w-md text-xs leading-relaxed">
          {labels.privacy}{" "}
          <Link href={privacyHref} className="text-accent underline-offset-2 hover:underline">
            {labels.privacyLink}
          </Link>
          .
        </p>
        <Button type="submit" size="lg" disabled={isSubmitting} aria-busy={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 aria-hidden className="size-4 animate-spin" />
              {labels.sending}
            </>
          ) : (
            labels.submit
          )}
        </Button>
      </div>
    </form>
  );
}
