"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Mail, Send, Loader2, CheckCircle2 } from "lucide-react";
import { Section, Card, Input, Textarea, Button } from "@/components/ui";
import { COMPANY_INFO } from "@/lib/constants";

// Zod validation schema
const contactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(100, "Name is too long"),
  email: z.string().email("Please enter a valid email address"),
  company: z.string().max(100, "Company name is too long").optional(),
  message: z.string().min(10, "Message must be at least 10 characters").max(1000, "Message is too long"),
});

type ContactFormData = z.infer<typeof contactFormSchema>;

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      // Simulate form submission (replace with actual API call)
      await new Promise((resolve) => setTimeout(resolve, 1500));
      
      console.log("Form data:", data);
      
      setSubmitStatus("success");
      reset();
      
      // Reset success message after 5 seconds
      setTimeout(() => setSubmitStatus("idle"), 5000);
    } catch (error) {
      console.error("Form submission error:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Hero Section */}
      <Section className="pt-32 pb-20 lg:pt-40 lg:pb-32" background="default">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            Let's Build Something <span className="gradient-text">Amazing</span>
          </h1>
          <p className="text-lg sm:text-xl text-[var(--foreground-muted)]">
            Have a project in mind? We'd love to hear from you. Send us a message 
            and we'll respond as soon as possible.
          </p>
        </div>
      </Section>

      {/* Contact Form & Info */}
      <Section background="elevated">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Contact Information */}
          <div className="lg:col-span-1 space-y-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[var(--foreground)] mb-6">
                Get in Touch
              </h2>
              <p className="text-[var(--foreground-muted)] mb-8">
                Whether you have a question, a project idea, or just want to say hello, 
                we're here to help.
              </p>
            </div>

            {/* Contact Details */}
            <Card className="p-6 space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[var(--accent-purple-light)] to-[var(--accent-purple-dark)] flex items-center justify-center flex-shrink-0">
                  <Mail size={20} className="text-white" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-semibold text-[var(--foreground)] mb-1">Email</h3>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="text-[var(--foreground-muted)] hover:text-[var(--accent-purple)] transition-colors"
                  >
                    {COMPANY_INFO.email}
                  </a>
                  <p className="text-sm text-[var(--foreground-muted)] mt-2">
                    We typically respond within 24 hours
                  </p>
                </div>
              </div>
            </Card>

            {/* Business Hours */}
            <Card className="p-6">
              <h3 className="font-semibold text-[var(--foreground)] mb-4">Response Time</h3>
              <div className="space-y-3 text-sm text-[var(--foreground-muted)]">
                <p>
                  We review all inquiries promptly and typically respond within 1-2 business days.
                </p>
                <p>
                  For urgent matters, please mention it in your message and we'll prioritize your request.
                </p>
              </div>
            </Card>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="p-6 sm:p-8">
              <h2 className="text-2xl font-bold text-[var(--foreground)] mb-6">
                Send us a Message
              </h2>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <Input
                    label="Name"
                    placeholder="John Doe"
                    {...register("name")}
                    error={errors.name?.message}
                    disabled={isSubmitting}
                    required
                  />
                  <Input
                    label="Email"
                    type="email"
                    placeholder="john@example.com"
                    {...register("email")}
                    error={errors.email?.message}
                    disabled={isSubmitting}
                    required
                  />
                </div>

                <Input
                  label="Company (Optional)"
                  placeholder="Your Company Name"
                  {...register("company")}
                  error={errors.company?.message}
                  disabled={isSubmitting}
                />

                <Textarea
                  label="Message"
                  placeholder="Tell us about your project..."
                  rows={6}
                  {...register("message")}
                  error={errors.message?.message}
                  disabled={isSubmitting}
                  required
                />

                {/* Success Message */}
                {submitStatus === "success" && (
                  <div className="flex items-center gap-3 p-4 rounded-lg bg-[var(--success)]/10 border border-[var(--success)]/20">
                    <CheckCircle2 size={20} className="text-[var(--success)] flex-shrink-0" aria-hidden="true" />
                    <p className="text-sm text-[var(--success)]">
                      Thank you for your message! We'll get back to you soon.
                    </p>
                  </div>
                )}

                {/* Error Message */}
                {submitStatus === "error" && (
                  <div className="flex items-center gap-3 p-4 rounded-lg bg-[var(--error)]/10 border border-[var(--error)]/20">
                    <p className="text-sm text-[var(--error)]">
                      Something went wrong. Please try again or email us directly.
                    </p>
                  </div>
                )}

                <Button
                  type="submit"
                  size="lg"
                  className="w-full sm:w-auto"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={20} className="mr-2 animate-spin" aria-hidden="true" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={20} className="mr-2" aria-hidden="true" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </Section>

      {/* FAQ Section */}
      <Section background="default">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Frequently Asked <span className="gradient-text">Questions</span>
            </h2>
            <p className="text-lg text-[var(--foreground-muted)]">
              Quick answers to common questions
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                question: "What is your typical project timeline?",
                answer: "Project timelines vary based on scope and complexity. A typical website project takes 4-8 weeks, while more complex applications may take 3-6 months. We'll provide a detailed timeline during our initial consultation.",
              },
              {
                question: "Do you offer ongoing support and maintenance?",
                answer: "Yes! We provide comprehensive support and maintenance packages to ensure your digital solutions continue to perform optimally. This includes updates, security patches, and technical support.",
              },
              {
                question: "What is your pricing structure?",
                answer: "Our pricing is project-based and depends on the scope, complexity, and requirements. We provide detailed quotes after understanding your needs. Contact us for a free consultation and estimate.",
              },
              {
                question: "Can you work with our existing team?",
                answer: "Absolutely! We're experienced in collaborating with in-house teams, other agencies, and stakeholders. We adapt our workflow to integrate seamlessly with your existing processes.",
              },
            ].map((faq, index) => (
              <Card key={index} className="p-6">
                <h3 className="text-lg font-semibold text-[var(--foreground)] mb-2">
                  {faq.question}
                </h3>
                <p className="text-[var(--foreground-muted)]">
                  {faq.answer}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
