"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { z } from "zod";
import { Button } from "@/app/components/ui/Button";

const subjects = ["Support", "Sales", "Wholesale", "Developer", "Other"] as const;

const schema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email required"),
  subject: z.enum(subjects, { message: "Choose a topic" }),
  message: z.string().min(10, "Tell us a bit more (10+ characters)"),
});

type FormValues = z.infer<typeof schema>;

export function ContactForm() {
  const [submitting, setSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema), defaultValues: { subject: "Support" } });

  async function onSubmit(data: FormValues) {
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Something went wrong");
      toast.success("Message sent. We typically respond within 24 hours.");
      reset({ subject: "Support" });
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Failed to send");
    } finally {
      setSubmitting(false);
    }
  }

  const inputClass =
    "mt-1.5 w-full rounded-[var(--radius-button)] border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-2.5 text-sm text-[var(--color-text)] outline-none focus:border-[var(--color-border-glow)] focus:ring-2 focus:ring-[var(--color-primary)]/30";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div>
        <label htmlFor="name" className="text-sm font-medium text-[var(--color-text)]">
          Name
        </label>
        <input id="name" className={inputClass} autoComplete="name" {...register("name")} />
        {errors.name ? <p className="mt-1 text-xs text-[var(--color-error)]">{errors.name.message}</p> : null}
      </div>
      <div>
        <label htmlFor="email" className="text-sm font-medium text-[var(--color-text)]">
          Email
        </label>
        <input id="email" type="email" autoComplete="email" className={inputClass} {...register("email")} />
        {errors.email ? <p className="mt-1 text-xs text-[var(--color-error)]">{errors.email.message}</p> : null}
      </div>
      <div>
        <label htmlFor="subject" className="text-sm font-medium text-[var(--color-text)]">
          Subject
        </label>
        <select id="subject" className={inputClass} {...register("subject")}>
          {subjects.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        {errors.subject ? <p className="mt-1 text-xs text-[var(--color-error)]">{errors.subject.message}</p> : null}
      </div>
      <div>
        <label htmlFor="message" className="text-sm font-medium text-[var(--color-text)]">
          Message
        </label>
        <textarea id="message" rows={5} className={inputClass} {...register("message")} />
        {errors.message ? (
          <p className="mt-1 text-xs text-[var(--color-error)]">{errors.message.message}</p>
        ) : null}
      </div>
      <Button type="submit" variant="primary" disabled={submitting} className="w-full sm:w-auto">
        {submitting ? "Sending…" : "Send message"}
      </Button>
    </form>
  );
}
