"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useNotification } from "@/components/provider/NotificationContext";

type FormState = {
  firstname: string;
  lastname: string;
  email: string;
  description: string;
};

const initialState: FormState = { firstname: "", lastname: "", email: "", description: "" };

export function ContactForm() {
  const { notify } = useNotification();
  const [form, setForm] = useState<FormState>(initialState);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (field: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.firstname || !form.email || !form.description) {
      notify("Please fill in your name, email, and message.", "error");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Request failed");

      notify("Message sent — I'll get back to you within 24 hours.", "success");
      setForm(initialState);
    } catch {
      notify("Something went wrong sending that. Please try again.", "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="firstname" className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">Your name*</Label>
          <Input id="firstname" required value={form.firstname} onChange={handleChange("firstname")} autoComplete="given-name" />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="lastname" className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">Last name</Label>
          <Input id="lastname" value={form.lastname} onChange={handleChange("lastname")} autoComplete="family-name" />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="email" className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">Email*</Label>
        <Input id="email" type="email" required value={form.email} onChange={handleChange("email")} autoComplete="email" />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="description" className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">Your message*</Label>
        <Textarea id="description" required rows={5} value={form.description} onChange={handleChange("description")} />
      </div>

      <Button type="submit" size="lg" disabled={submitting} className="mt-2 w-fit">
        {submitting ? "Sending…" : "Send message"} <Send className="h-4 w-4" aria-hidden />
      </Button>
    </form>
  );
}
