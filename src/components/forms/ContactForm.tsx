"use client";

import React, { useRef, useState } from "react";
import { AlertCircle, CheckCircle2, Info, Send } from "lucide-react";
import { submitContactForm } from "@/services/vahanrideApi";
import type { ContactFormPayload, ContactSubmissionResult } from "@/types/vahanride";

type FieldName = "fullName" | "email" | "phone" | "topic" | "message";
type FormErrors = Partial<Record<FieldName, string>>;

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<ContactFormPayload>({
    fullName: "",
    email: "",
    phone: "",
    topic: "general",
    message: "",
    website: "",
  });
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<ContactSubmissionResult | null>(null);

  function validateField(name: FieldName, val: string): string | undefined {
    if (name === "fullName") {
      if (!val.trim()) return "Please enter your full name.";
      if (val.trim().length < 2) return "Name must be at least 2 characters.";
    }
    if (name === "email") {
      if (!val.trim()) return "Please enter your email address.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim())) {
        return "Please enter a valid email address.";
      }
    }
    if (name === "phone" && val.trim()) {
      const digits = val.replace(/\D/g, "");
      if (digits.length < 10 || digits.length > 13) {
        return "Please enter a valid 10-digit Indian phone number (or leave blank).";
      }
    }
    if (name === "message") {
      if (!val.trim()) return "Please enter your message.";
      if (val.trim().length < 10) return "Message must be at least 10 characters.";
    }
    return undefined;
  }

  function handleChange(field: FieldName, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      const nextErr = validateField(field, value);
      if (!nextErr) {
        setErrors((prev) => {
          const copy = { ...prev };
          delete copy[field];
          return copy;
        });
      }
    }
  }

  function handleBlur(field: FieldName) {
    if (!touched[field]) {
      setTouched((prev) => ({ ...prev, [field]: true }));
    }
    const val = String(values[field] ?? "");
    const err = validateField(field, val);
    setErrors((prev) => {
      const copy = { ...prev };
      if (err) copy[field] = err;
      else delete copy[field];
      return copy;
    });
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setResult(null);

    const nextErrors: FormErrors = {};
    (["fullName", "email", "phone", "message"] as FieldName[]).forEach((field) => {
      const err = validateField(field, String(values[field] ?? ""));
      if (err) nextErrors[field] = err;
    });

    setErrors(nextErrors);
    setTouched({
      fullName: true,
      email: true,
      phone: true,
      topic: true,
      message: true,
    });

    const firstInvalid = Object.keys(nextErrors)[0] as FieldName | undefined;
    if (firstInvalid) {
      const el = formRef.current?.querySelector<HTMLElement>(
        `[name="${firstInvalid}"]`
      );
      el?.focus();
      return;
    }

    setSubmitting(true);
    const response = await submitContactForm(values);
    setSubmitting(false);
    setResult(response);

    if (response.status === "submitted") {
      setValues({
        fullName: "",
        email: "",
        phone: "",
        topic: "general",
        message: "",
        website: "",
      });
      setTouched({});
    }
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby="contact-form-heading"
      className="rounded-xl border border-[#E6E8EB] bg-white p-6 sm:p-8 space-y-5"
    >
      <div>
        <h2
          id="contact-form-heading"
          className="text-2xl font-bold text-[#111827]"
        >
          Send Us a Message
        </h2>
        <p className="mt-1 text-sm text-[#606875]">
          Fields marked with <span aria-hidden="true">*</span> are required.
        </p>
      </div>

      {/* Honeypot field */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) =>
            setValues((prev) => ({ ...prev, website: e.target.value }))
          }
        />
      </div>

      {/* Full Name */}
      <div className="space-y-1.5">
        <label
          htmlFor="contact-fullName"
          className="block text-sm font-semibold text-[#111827]"
        >
          Full Name <span aria-hidden="true">*</span>
        </label>
        <input
          id="contact-fullName"
          name="fullName"
          type="text"
          required
          autoComplete="name"
          enterKeyHint="next"
          value={values.fullName}
          onChange={(e) => handleChange("fullName", e.target.value)}
          onBlur={() => handleBlur("fullName")}
          aria-invalid={Boolean(errors.fullName)}
          aria-describedby={errors.fullName ? "err-fullName" : undefined}
          className="w-full rounded-lg border border-[#E6E8EB] bg-[#F6F7F8] px-4 py-3 text-base text-[#111827] min-h-[48px] focus:border-[#2457A6] focus:bg-white focus:outline-none"
          placeholder="Your full name"
        />
        {errors.fullName && (
          <p id="err-fullName" className="text-xs font-medium text-red-700 flex items-center gap-1">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{errors.fullName}</span>
          </p>
        )}
      </div>

      {/* Email & Phone */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label
            htmlFor="contact-email"
            className="block text-sm font-semibold text-[#111827]"
          >
            Email Address <span aria-hidden="true">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="next"
            value={values.email}
            onChange={(e) => handleChange("email", e.target.value)}
            onBlur={() => handleBlur("email")}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "err-email" : undefined}
            className="w-full rounded-lg border border-[#E6E8EB] bg-[#F6F7F8] px-4 py-3 text-base text-[#111827] min-h-[48px] focus:border-[#2457A6] focus:bg-white focus:outline-none"
            placeholder="you@example.com"
          />
          {errors.email && (
            <p id="err-email" className="text-xs font-medium text-red-700 flex items-center gap-1">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.email}</span>
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="contact-phone"
            className="block text-sm font-semibold text-[#111827]"
          >
            Phone Number <span className="text-xs font-normal text-[#606875]">(Optional)</span>
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            enterKeyHint="next"
            value={values.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
            onBlur={() => handleBlur("phone")}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "err-phone" : undefined}
            className="w-full rounded-lg border border-[#E6E8EB] bg-[#F6F7F8] px-4 py-3 text-base text-[#111827] min-h-[48px] focus:border-[#2457A6] focus:bg-white focus:outline-none"
            placeholder="+91 98XXXXXXXX"
          />
          {errors.phone && (
            <p id="err-phone" className="text-xs font-medium text-red-700 flex items-center gap-1">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.phone}</span>
            </p>
          )}
        </div>
      </div>

      {/* Topic */}
      <div className="space-y-1.5">
        <label
          htmlFor="contact-topic"
          className="block text-sm font-semibold text-[#111827]"
        >
          Inquiry Topic
        </label>
        <select
          id="contact-topic"
          name="topic"
          value={values.topic}
          onChange={(e) =>
            setValues((prev) => ({
              ...prev,
              topic: e.target.value as ContactFormPayload["topic"],
            }))
          }
          className="w-full rounded-lg border border-[#E6E8EB] bg-[#F6F7F8] px-4 py-3 text-base text-[#111827] min-h-[48px] focus:border-[#2457A6] focus:bg-white focus:outline-none"
        >
          <option value="general">General Inquiry</option>
          <option value="ride-support">Customer App &amp; Ride Inquiry</option>
          <option value="load-vehicle">Load Vehicle &amp; Goods Transport</option>
          <option value="partnership">City / Business Inquiry</option>
          <option value="other">Other</option>
        </select>
      </div>

      {/* Message */}
      <div className="space-y-1.5">
        <label
          htmlFor="contact-message"
          className="block text-sm font-semibold text-[#111827]"
        >
          Message <span aria-hidden="true">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          enterKeyHint="send"
          value={values.message}
          onChange={(e) => handleChange("message", e.target.value)}
          onBlur={() => handleBlur("message")}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "err-message" : undefined}
          className="w-full rounded-lg border border-[#E6E8EB] bg-[#F6F7F8] px-4 py-3 text-base text-[#111827] focus:border-[#2457A6] focus:bg-white focus:outline-none"
          placeholder="How can we help you?"
        />
        {errors.message && (
          <p id="err-message" className="text-xs font-medium text-red-700 flex items-center gap-1">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{errors.message}</span>
          </p>
        )}
      </div>

      {/* Submission Status Region */}
      <div aria-live="polite">
        {result && (
          <div
            role="status"
            className={`rounded-lg border p-4 text-sm flex items-start gap-3 ${
              result.status === "submitted"
                ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                : result.status === "requires_integration"
                ? "border-amber-200 bg-amber-50 text-amber-950"
                : "border-red-200 bg-red-50 text-red-900"
            }`}
          >
            {result.status === "submitted" ? (
              <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-700 mt-0.5" aria-hidden="true" />
            ) : result.status === "requires_integration" ? (
              <Info className="h-5 w-5 shrink-0 text-amber-700 mt-0.5" aria-hidden="true" />
            ) : (
              <AlertCircle className="h-5 w-5 shrink-0 text-red-700 mt-0.5" aria-hidden="true" />
            )}
            <div className="space-y-1">
              <p className="font-semibold">
                {result.status === "submitted"
                  ? "Message Sent"
                  : result.status === "requires_integration"
                  ? "Backend Integration Pending"
                  : "Submission Error"}
              </p>
              <p>{result.message}</p>
              {result.referenceId && (
                <p className="text-xs opacity-80">Reference ID: {result.referenceId}</p>
              )}
            </div>
          </div>
        )}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-[#2457A6] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#1b4382] disabled:opacity-60 min-h-[48px]"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        <span>{submitting ? "Sending..." : "Send Message"}</span>
      </button>
    </form>
  );
}
