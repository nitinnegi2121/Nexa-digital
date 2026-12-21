"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  Send,
  ShieldCheck,
} from "lucide-react";
import { Section, Input, Textarea, Button } from "@/components/ui";
import { COMPANY_INFO } from "@/lib/constants";

const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name is too long"),
  email: z.string().trim().email("Please enter a valid email address"),
  company: z.string().trim().max(100, "Company name is too long").optional(),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters")
    .max(2000, "Message is too long"),
  website: z.string().max(200).optional(),
});

type ContactFormData = z.infer<typeof contactFormSchema>;

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [cooldownActive, setCooldownActive] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      message: "",
      website: "",
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    if (isSubmitting || cooldownActive) return;

    setIsSubmitting(true);
    setSubmitStatus("idle");
    setStatusMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        success?: boolean;
        message?: string;
        error?: string;
        fieldErrors?: Record<string, string[] | undefined>;
      };

      if (!response.ok) {
        if (payload.fieldErrors) {
          for (const [field, messages] of Object.entries(payload.fieldErrors)) {
            const firstMessage = messages?.[0];
            if (
              firstMessage &&
              (field === "name" ||
                field === "email" ||
                field === "company" ||
                field === "message")
            ) {
              setError(field, { type: "server", message: firstMessage });
            }
          }
        }
        setSubmitStatus("error");
        setStatusMessage(
          payload.error ||
            `We could not send your message right now. Please email us directly at ${COMPANY_INFO.email}.`
        );
        return;
      }

      setSubmitStatus("success");
      setStatusMessage(
        payload.message ||
          "Thank you for your inquiry. We will respond by email."
      );
      reset();

      // Brief client-side duplicate submit cooldown
      setCooldownActive(true);
      window.setTimeout(() => setCooldownActive(false), 15000);
    } catch {
      setSubmitStatus("error");
      setStatusMessage(
        `Unable to reach the server. Please check your connection or email us directly at ${COMPANY_INFO.email}.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Hero Section */}
      <Section className="pt-20 pb-14 lg:pt-24 lg:pb-16" background="default">
        <div className="text-center max-w-3xl mx-auto">
          <div className="section-pill mb-5">Contact</div>
          <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-bold mb-5 text-white tracking-tight">
            Start a <span className="gradient-text">Project Inquiry</span>
          </h1>
          <p className="text-base sm:text-lg text-[#A1A1B5] leading-relaxed">
            Share what you want to build—whether it is a business website,
            landing page, custom web app, API integration, or ongoing
            maintenance.
          </p>
        </div>
      </Section>

      {/* Contact Form & Info */}
      <Section background="elevated">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Contact Information */}
          <div className="lg:col-span-4 space-y-5">
            <div>
              <h2 className="text-2xl font-bold text-white mb-3">
                Get in Touch
              </h2>
              <p className="text-[14.5px] text-[#A1A1B5] leading-relaxed">
                Send a short note about your goals, timeline, and required
                features. No obligation or sales pressure.
              </p>
            </div>

            <div className="glass-card rounded-xl p-6">
              <div className="flex items-start gap-4">
                <div className="icon-tile w-11 h-11 rounded-xl flex items-center justify-center shrink-0">
                  <Mail size={19} className="text-white" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-semibold text-white mb-1">Direct Email</h3>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="text-[14px] text-[#D8B4FE] hover:text-white transition-colors break-all"
                  >
                    {COMPANY_INFO.email}
                  </a>
                  <p className="text-[12.5px] text-[#9E9EB5] mt-2 leading-relaxed">
                    Best option for sending briefs, attachments, or urgent
                    questions.
                  </p>
                </div>
              </div>
            </div>

            <div className="glass-card rounded-xl p-6 space-y-3">
              <div className="flex items-center gap-2 text-white font-semibold text-[15px]">
                <ShieldCheck size={17} className="text-[#C084FC]" aria-hidden="true" />
                <h3>Privacy &amp; Data Use</h3>
              </div>
              <p className="text-[13px] text-[#9E9EB5] leading-relaxed">
                Details submitted through this form are used solely to review
                and reply to your project inquiry. We do not sell your contact
                information or add you to marketing lists. See our{" "}
                <Link href="/privacy" className="text-[#C084FC] hover:underline">
                  Privacy Policy
                </Link>
                .
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-8">
            <div className="glass-card rounded-2xl p-6 sm:p-8">
              <h2 className="text-2xl font-bold text-white mb-6">
                Send a Message
              </h2>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
                {/* Honeypot anti-spam field */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website">Website</label>
                  <input
                    id="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    {...register("website")}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <Input
                    label="Name"
                    placeholder="Your full name"
                    autoComplete="name"
                    {...register("name")}
                    error={errors.name?.message}
                    disabled={isSubmitting}
                    required
                  />
                  <Input
                    label="Email"
                    type="email"
                    placeholder="you@company.com"
                    autoComplete="email"
                    {...register("email")}
                    error={errors.email?.message}
                    disabled={isSubmitting}
                    required
                  />
                </div>

                <Input
                  label="Company (Optional)"
                  placeholder="Your company or project name"
                  autoComplete="organization"
                  {...register("company")}
                  error={errors.company?.message}
                  disabled={isSubmitting}
                />

                <Textarea
                  label="Project Details"
                  placeholder="Tell us about what you want to build, key features, and your target timeline..."
                  rows={6}
                  {...register("message")}
                  error={errors.message?.message}
                  disabled={isSubmitting}
                  required
                />

                {/* Success Message */}
                {submitStatus === "success" && (
                  <div
                    role="status"
                    className="flex items-start gap-3 p-4 rounded-lg bg-emerald-500/10 border border-emerald-400/30"
                  >
                    <CheckCircle2
                      size={19}
                      className="text-emerald-400 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <p className="text-sm text-emerald-200 leading-relaxed">
                      {statusMessage}
                    </p>
                  </div>
                )}

                {/* Error Message */}
                {submitStatus === "error" && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 p-4 rounded-lg bg-red-500/10 border border-red-400/30"
                  >
                    <AlertCircle
                      size={19}
                      className="text-red-400 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="text-sm text-red-200 leading-relaxed">
                      <p>{statusMessage}</p>
                      <a
                        href={`mailto:${COMPANY_INFO.email}`}
                        className="inline-block mt-1.5 font-medium underline hover:text-white"
                      >
                        Email {COMPANY_INFO.email} directly
                      </a>
                    </div>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                  <Button
                    type="submit"
                    size="lg"
                    className="btn-purple rounded-lg w-full sm:w-auto"
                    disabled={isSubmitting || cooldownActive}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={18} className="mr-2 animate-spin" aria-hidden="true" />
                        Sending...
                      </>
                    ) : cooldownActive ? (
                      <>
                        <CheckCircle2 size={18} className="mr-2" aria-hidden="true" />
                        Message Sent
                      </>
                    ) : (
                      <>
                        <Send size={17} className="mr-2" aria-hidden="true" />
                        Send Inquiry
                      </>
                    )}
                  </Button>
                  <p className="text-[12px] text-[#8E8EA6]">
                    By submitting, you agree to our{" "}
                    <Link href="/privacy" className="text-[#C084FC] hover:underline">
                      Privacy Policy
                    </Link>
                    .
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </Section>

      {/* FAQ Section */}
      <Section background="default">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <div className="section-pill mb-4">FAQ</div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">
              Common <span className="gradient-text">Questions</span>
            </h2>
            <p className="text-[15px] text-[#A1A1B5]">
              Straightforward answers before you reach out.
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                question: "What types of projects do you focus on?",
                answer:
                  "We focus on business websites, landing pages, custom web applications (such as Next.js + FastAPI + MongoDB apps), API and payment integrations, and ongoing website maintenance.",
              },
              {
                question: "How do timelines and pricing work?",
                answer:
                  "Timelines and estimates depend on your scope, features, and integrations. After reviewing your inquiry, we outline realistic deliverables and milestones before work starts.",
              },
              {
                question: "Do you offer ongoing maintenance after launch?",
                answer:
                  "Yes. We can provide ongoing website maintenance for content updates, bug fixes, dependency upkeep, and technical improvements.",
              },
              {
                question: "What happens after I submit the form?",
                answer:
                  "Your inquiry is validated on the server and forwarded to our monitored contact inbox when email delivery is configured. If online email delivery is unavailable, you can always email us directly.",
              },
            ].map((faq) => (
              <div key={faq.question} className="glass-card rounded-xl p-6">
                <h3 className="text-[16.5px] font-semibold text-white mb-2">
                  {faq.question}
                </h3>
                <p className="text-[14px] text-[#A1A1B5] leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
