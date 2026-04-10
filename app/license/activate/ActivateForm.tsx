"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { z } from "zod";
import { Button } from "@/app/components/ui/Button";
import { SITE } from "@/lib/site";

const softwareKeyRegex = /^M2C2-(PRO|FAMILY|DEV)(-[A-Z0-9]{4}){4}$/i;
const legacyKeyRegex = /^M2C2-[A-Z0-9]+-[A-Z0-9]+$/i;

const schema = z.object({
  key: z
    .string()
    .min(12, "Enter your license key")
    .refine((s) => softwareKeyRegex.test(s.trim()) || legacyKeyRegex.test(s.trim()), {
      message: "Use the key from your email (e.g. M2C2-PRO-XXXX-XXXX-XXXX-XXXX)",
    }),
  email: z.string().email("Valid email required"),
});

type FormValues = z.infer<typeof schema>;

export function ActivateForm() {
  const [done, setDone] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  function onSubmit() {
    toast.success("If web validation is enabled for your account, this key format looks valid — complete activation on the mirror.");
    setDone(true);
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div>
        <label htmlFor="key" className="text-sm font-medium text-[var(--color-text)]">
          License key
        </label>
        <input
          id="key"
          autoComplete="off"
          placeholder="M2C2-PRO-XXXX-XXXX-XXXX-XXXX"
          className="mt-1.5 w-full rounded-[var(--radius-button)] border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-2.5 font-mono text-sm text-[var(--color-text)] outline-none focus:border-[var(--color-border-glow)] focus:ring-2 focus:ring-[var(--color-primary)]/30"
          {...register("key")}
        />
        {errors.key ? <p className="mt-1 text-xs text-[var(--color-error)]">{errors.key.message}</p> : null}
      </div>
      <div>
        <label htmlFor="email" className="text-sm font-medium text-[var(--color-text)]">
          Account email
        </label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          className="mt-1.5 w-full rounded-[var(--radius-button)] border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-2.5 text-sm text-[var(--color-text)] outline-none focus:border-[var(--color-border-glow)] focus:ring-2 focus:ring-[var(--color-primary)]/30"
          {...register("email")}
        />
        {errors.email ? <p className="mt-1 text-xs text-[var(--color-error)]">{errors.email.message}</p> : null}
      </div>
      <Button type="submit" variant="primary" disabled={done}>
        {done ? "Submitted" : "Check key format"}
      </Button>
      <p className="text-xs text-[var(--color-text-muted)]">
        Full activation always happens on the mirror. Problems?{" "}
        <a href={`mailto:${SITE.supportEmail}`} className="text-[var(--color-primary)] hover:underline">
          {SITE.supportEmail}
        </a>
      </p>
    </form>
  );
}
