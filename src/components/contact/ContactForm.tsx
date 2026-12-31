"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useNotification } from "@/components/provider/NotificationContext";
import { CONTACT_LIMITS, EMAIL_REGEX } from "@/lib/contact";

type FormState = {
  firstname: string;
  lastname: string;
  email: string;
  description: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const initialState: FormState = { firstname: "", lastname: "", email: "", description: "" };

function validate(form: FormState): FormErrors {
  const errors: FormErrors = {};

  if (!form.firstname.trim()) errors.firstname = "Your name is required.";

  if (!form.email.trim()) errors.email = "Email is required.";
  else if (!EMAIL_REGEX.test(form.email.trim())) errors.email = "Enter a valid email address.";

  if (!form.description.trim()) errors.description = "Please add a short message.";

  return errors;
}

export function ContactForm() {
  const { notify } = useNotification();
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  // Hidden from people; only bots fill it in.
  const [website, setWebsite] = useState("");

  const handleChange = (field: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    setErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      notify("Please fix the highlighted fields.", "error");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstname: form.firstname.trim(),
          lastname: form.lastname.trim(),
          email: form.email.trim(),
          description: form.description.trim(),
          website,
        }),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => null);
        notify(body?.error ?? "Something went wrong sending that. Please try again.", "error");
        return;
      }

      notify("Message sent — I'll get back to you within 1–2 business days.", "success");
      setForm(initialState);
      setErrors({});
    } catch {
      notify("Something went wrong sending that. Please try again.", "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
      <div className="hidden" aria-hidden>
        <label htmlFor="website">Leave this empty</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
      </div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="firstname" className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Your name*</Label>
          <Input
            id="firstname"
            maxLength={CONTACT_LIMITS.firstname}
            required
            value={form.firstname}
            onChange={handleChange("firstname")}
            autoComplete="given-name"
            aria-invalid={!!errors.firstname}
            aria-describedby={errors.firstname ? "firstname-error" : undefined}
            className={errors.firstname ? "border-destructive focus-visible:ring-destructive" : undefined}
          />
          {errors.firstname && (
            <p id="firstname-error" className="text-xs text-destructive">{errors.firstname}</p>
          )}
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="lastname" className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Last name</Label>
          <Input id="lastname" maxLength={CONTACT_LIMITS.lastname} value={form.lastname} onChange={handleChange("lastname")} autoComplete="family-name" />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="email" className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Email*</Label>
        <Input
          id="email"
          maxLength={CONTACT_LIMITS.email}
          type="email"
          required
          value={form.email}
          onChange={handleChange("email")}
          autoComplete="email"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-error" : undefined}
          className={errors.email ? "border-destructive focus-visible:ring-destructive" : undefined}
        />
        {errors.email && <p id="email-error" className="text-xs text-destructive">{errors.email}</p>}
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="description" className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Your message*</Label>
        <Textarea
          id="description"
          maxLength={CONTACT_LIMITS.description}
          required
          rows={5}
          value={form.description}
          onChange={handleChange("description")}
          aria-invalid={!!errors.description}
          aria-describedby={errors.description ? "description-error" : undefined}
          className={errors.description ? "border-destructive focus-visible:ring-destructive" : undefined}
        />
        {errors.description && (
          <p id="description-error" className="text-xs text-destructive">{errors.description}</p>
        )}
      </div>

      <Button type="submit" size="lg" disabled={submitting} className="mt-2 w-fit">
        {submitting ? "Sending…" : "Send message"} <Send className="h-4 w-4" aria-hidden />
      </Button>
    </form>
  );
}
