import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import {
  Mail,
  MapPin,
  Calendar,
  CheckCircle2,
  ArrowRight,
  Github,
  Linkedin,
  Copy,
  Check,
} from "lucide-react";
import { contactDetails, socialLinks } from "@/data/socials";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Card } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { Input } from "@/components/common/Input";
import { TextArea } from "@/components/common/TextArea";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  subject: z.string().min(5, "Subject must be at least 5 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
  website: z.string().optional(), // Honeypot spam protection
});

type ContactFormData = z.infer<typeof contactSchema>;
const contactApiUrl = import.meta.env.VITE_CONTACT_API_URL || "/api/contact";

export const Contact: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [emailCopied, setEmailCopied] = useState(false);

  useEffect(() => {
    if (emailCopied) {
      const timer = setTimeout(() => setEmailCopied(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [emailCopied]);

  const handleCopyEmail = async (e: React.MouseEvent) => {
    e.preventDefault();
    try {
      await navigator.clipboard.writeText(contactDetails.email);
      setEmailCopied(true);
    } catch (err) {
      console.error("Failed to copy email: ", err);
    }
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    mode: "onTouched",
  });

  const onSubmit = async (data: ContactFormData) => {
    // Honeypot spam check: abort if automated bot populated hidden field
    if (data.website && data.website.trim().length > 0) {
      return;
    }

    const validationResult = contactSchema.safeParse(data);
    if (!validationResult.success) return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const { website: _honeypot, ...payload } = data;
      const response = await fetch(contactApiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json().catch(() => null);

      if (!response.ok || !result?.success) {
        throw new Error(
          result?.error || "Unable to send message right now."
        );
      }

      setIsSuccess(true);
      reset();
    } catch (error) {
      const msg =
        error instanceof Error
          ? error.message
          : "Unable to send message right now.";
      setSubmitError(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative py-20 sm:py-24 md:py-28 px-4 sm:px-6 md:px-12 lg:px-16 bg-[#050505] overflow-hidden"
    >
      <div className="relative container-shell z-10">
        <SectionHeading
          eyebrow="Connect"
          title="Let's Build Something Meaningful."
          subtitle="I'm always interested in connecting with professionals, exploring opportunities, and collaborating on software development and data analytics projects."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start mt-10 md:mt-14">
          {/* Left: Contact details */}
          <div className="lg:col-span-5 flex flex-col gap-6 text-left">
            <div className="flex flex-col gap-4 font-sans text-sm text-[#A8A8A8] select-none">
              <div className="flex items-start gap-3.5">
                <div className="min-w-11 h-11 w-11 rounded-lg bg-[#161616] border border-[#2A2A2A] flex items-center justify-center text-[#EF4444] shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#A8A8A8]">
                    Email Address
                  </span>
                  <div className="flex items-center gap-1.5">
                    <a
                      href={`mailto:${contactDetails.email}`}
                      data-cursor="pointer"
                      className="text-[#F8F8F8] hover:text-[#EF4444] transition-colors outline-none"
                    >
                      {contactDetails.email}
                    </a>
                    <button
                      onClick={handleCopyEmail}
                      data-cursor="pointer"
                      className="min-w-9 h-9 w-9 p-2 text-[#A8A8A8] hover:text-[#F8F8F8] hover:bg-[#161616] rounded-lg transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#EF4444] relative flex items-center justify-center cursor-pointer"
                      aria-label="Copy email address"
                      title="Copy email"
                    >
                      {emailCopied ? (
                        <Check className="w-3.5 h-3.5 text-[#22C55E]" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="min-w-11 h-11 w-11 rounded-lg bg-[#161616] border border-[#2A2A2A] flex items-center justify-center text-[#EF4444] shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#A8A8A8]">
                    Location
                  </span>
                  <span className="text-[#F8F8F8]">{contactDetails.location}</span>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="min-w-11 h-11 w-11 rounded-lg bg-[#161616] border border-[#2A2A2A] flex items-center justify-center text-[#EF4444] shrink-0">
                  <Calendar className="w-4 h-4" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#A8A8A8]">
                    Availability
                  </span>
                  <span className="text-[#F8F8F8] font-medium">
                    {contactDetails.availability}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#2A2A2A]">
              {socialLinks.map((link) => {
                if (link.name === "Email") return null;
                const Icon = link.name === "GitHub" ? Github : Linkedin;
                return (
                  <Button
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="secondary"
                    size="sm"
                    icon={<Icon className="w-4 h-4" />}
                    iconPosition="left"
                    ariaLabel={link.tooltip}
                  >
                    {link.name}
                  </Button>
                );
              })}
            </div>
          </div>

          {/* Right: Form */}
          <div className="lg:col-span-7">
            <Card
              hoverGlow={false}
              borderAccentOnHover={false}
              translateOnHover={false}
              className="p-6 sm:p-8"
            >
              {isSuccess ? (
                <div
                  role="alert"
                  className="flex flex-col items-center justify-center text-center py-10"
                >
                  <div className="w-14 h-14 rounded-full bg-[#DC2626]/10 border border-[#DC2626]/30 flex items-center justify-center mb-5">
                    <CheckCircle2 className="w-7 h-7 text-[#EF4444]" />
                  </div>
                  <h3 className="text-xl font-heading font-bold text-[#F8F8F8] mb-2">
                    Message sent!
                  </h3>
                  <p className="text-sm text-[#A8A8A8] max-w-sm leading-relaxed mb-6">
                    Thank you for reaching out. I will get back to you soon.
                  </p>
                  <Button
                    onClick={() => setIsSuccess(false)}
                    variant="secondary"
                    size="sm"
                    ariaLabel="Send another message"
                  >
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit(onSubmit)}
                  className="contact-form flex flex-col gap-5"
                  noValidate
                >
                  {/* Honeypot field hidden from users for spam protection */}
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

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    <Input
                      id="name"
                      label="Name"
                      type="text"
                      placeholder="Your name"
                      error={errors.name?.message}
                      {...register("name", {
                        required: "Name is required",
                        minLength: {
                          value: 2,
                          message: "Name must be at least 2 characters",
                        },
                      })}
                      disabled={isSubmitting}
                    />
                    <Input
                      id="email"
                      label="Email"
                      type="email"
                      placeholder="you@example.com"
                      error={errors.email?.message}
                      {...register("email", {
                        required: "Email is required",
                        pattern: {
                          value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                          message: "Please enter a valid email address",
                        },
                      })}
                      disabled={isSubmitting}
                    />
                  </div>

                  <Input
                    id="subject"
                    label="Subject"
                    type="text"
                    placeholder="Full Stack Developer / Data Analyst Opportunity"
                    error={errors.subject?.message}
                    {...register("subject", {
                      required: "Subject is required",
                      minLength: {
                        value: 5,
                        message: "Subject must be at least 5 characters",
                      },
                    })}
                    disabled={isSubmitting}
                  />

                  <TextArea
                    id="message"
                    label="Message"
                    placeholder="Share details about your role, project, or collaboration..."
                    error={errors.message?.message}
                    {...register("message", {
                      required: "Message is required",
                      minLength: {
                        value: 10,
                        message: "Message must be at least 10 characters",
                      },
                    })}
                    disabled={isSubmitting}
                  />

                  <div className="flex justify-end pt-1">
                    <Button
                      type="submit"
                      variant="primary"
                      size="md"
                      loading={isSubmitting}
                      icon={<ArrowRight className="w-4 h-4" />}
                      ariaLabel="Send message"
                      className="w-full sm:w-auto"
                    >
                      {isSubmitting ? "Sending..." : "Send Message"}
                    </Button>
                  </div>

                  {submitError && (
                    <p
                      role="alert"
                      className="text-xs sm:text-sm text-amber-300 text-center sm:text-right"
                    >
                      {submitError} Please email directly at{" "}
                      <a
                        href={`mailto:${contactDetails.email}`}
                        className="underline hover:text-[#F8F8F8]"
                      >
                        {contactDetails.email}
                      </a>
                      .
                    </p>
                  )}
                </form>
              )}
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};
