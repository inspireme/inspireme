"use client";

import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Check, LoaderCircle } from "lucide-react";
import { useLocation } from "react-router-dom";
import Link from "next/link";
import FadeUp from "@/components/motion/FadeUp";
import { submitEnquiry } from "@/lib/enquiry-submit";
import { speakingTopics } from "@/lib/speaking-topics";

export type EnquiryFormType = "consultation" | "speaking";

const privacyNote =
  "Privacy note: Your details are used only to respond to this enquiry. Trusted third-party service providers may process them for us, to store the enquiry and deliver it by email.";

const topicTitles = speakingTopics.map((topic) => topic.title);

const consultationSchema = z.object({
  name: z.string().min(2, "Please enter your name."),
  email: z.string().email("Please enter a valid email."),
  phone: z.string().min(5, "Please enter your phone or WhatsApp number."),
  area: z.enum([
    "Human Potential Coaching",
    "1-1 Public Speaking",
    "Mindset Coaching",
  ]),
  note: z.string().min(10, "Please share a little more detail."),
  website: z.string().max(0),
  consent: z.boolean().refine((value) => value, "Consent is required."),
});

const speakingSchema = z.object({
  name: z.string().min(2, "Please enter your name."),
  email: z.string().email("Please enter a valid email."),
  phone: z.string().min(5, "Please enter your phone or WhatsApp number."),
  organisation: z.string().min(2, "Please enter the organisation."),
  eventDate: z.string().min(1, "Please select an event date."),
  audienceSize: z.enum(["Under 50", "50 – 200", "200 – 500", "500+"]),
  topic: z.enum(topicTitles),
  message: z.string().min(10, "Please add more event details."),
  website: z.string().max(0),
  consent: z.boolean().refine((value) => value, "Consent is required."),
});

type ConsultationValues = z.infer<typeof consultationSchema>;
type SpeakingValues = z.infer<typeof speakingSchema>;

const fieldClass =
  "mt-2 w-full rounded-sm border border-border bg-background px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/25 focus:shadow-[0_0_0_4px_rgba(163,163,128,0.12)]";
const errorClass = "mt-1 text-xs text-red-700";

/** Shows both forms with a switch, or a single form when `only` is set. */
export default function ContactForms({ program, only }: { program?: string; only?: EnquiryFormType }) {
  const { hash, key } = useLocation();
  const containerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<EnquiryFormType>(
    only ?? (hash === "#speaking" ? "speaking" : "consultation"),
  );

  // Links such as /speaking#enquiry open the right form and scroll to it.
  useEffect(() => {
    if (!["#enquiry", "#consultation", "#speaking"].includes(hash)) return;
    const frame = window.requestAnimationFrame(() => {
      if (!only && hash !== "#enquiry") setActive(hash === "#speaking" ? "speaking" : "consultation");
      containerRef.current?.scrollIntoView({ block: "start" });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [hash, key, only]);

  const initialArea: ConsultationValues["area"] =
    program === "public-speaking"
      ? "1-1 Public Speaking"
      : program === "mindset-coaching"
        ? "Mindset Coaching"
        : "Human Potential Coaching";

  const consultation = useForm<ConsultationValues>({
    resolver: zodResolver(consultationSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      area: initialArea,
      note: "",
      website: "",
      consent: false,
    },
  });

  const { setValue } = consultation;
  useEffect(() => {
    setValue("area", initialArea);
  }, [initialArea, setValue]);

  const speaking = useForm<SpeakingValues>({
    resolver: zodResolver(speakingSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      organisation: "",
      eventDate: "",
      audienceSize: "Under 50",
      topic: "Unleash Your Potential",
      message: "",
      website: "",
      consent: false,
    },
  });

  const [submitted, setSubmitted] = useState<"consultation" | "speaking" | null>(null);
  const [submissionError, setSubmissionError] = useState<string | null>(null);

  const submitConsultation = async (values: ConsultationValues) => {
    setSubmissionError(null);
    setSubmitted(null);

    try {
      await submitEnquiry({
        type: "consultation",
        name: values.name,
        email: values.email,
        phone: values.phone,
        program: values.area,
        message: values.note,
        website: values.website,
        source_page: window.location.pathname,
      });
      consultation.reset();
      setSubmitted("consultation");
    } catch (error) {
      setSubmissionError(
        error instanceof Error
          ? error.message
          : "We couldn’t send your enquiry. Please check your connection and try again.",
      );
    }
  };

  const submitSpeaking = async (values: SpeakingValues) => {
    setSubmissionError(null);
    setSubmitted(null);

    try {
      await submitEnquiry({
        type: "speaking",
        name: values.name,
        email: values.email,
        phone: values.phone,
        organisation: values.organisation,
        event_date: values.eventDate,
        audience_size: values.audienceSize,
        topic: values.topic,
        message: values.message,
        website: values.website,
        source_page: window.location.pathname,
      });
      speaking.reset();
      setSubmitted("speaking");
    } catch (error) {
      setSubmissionError(
        error instanceof Error
          ? error.message
          : "We couldn’t send your enquiry. Please check your connection and try again.",
      );
    }
  };

  return (
    <div ref={containerRef} className="scroll-mt-24 lg:col-span-7">
      <div className="rounded-md border border-border bg-background p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border/50 pb-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.8px] text-foreground/60">Send a Message</p>
            <h2 className="[font-family:var(--font-display),Georgia,serif] mt-2 text-[28px] font-medium leading-9">{active === "speaking" ? "Speaking Enquiry" : "Coaching Enquiry"}</h2>
          </div>
          {!only && <div className="flex flex-wrap gap-1" role="group" aria-label="Enquiry type">
            <button type="button" aria-pressed={active === "consultation"} onClick={() => setActive("consultation")} className={`rounded-sm px-4 py-2 text-sm font-semibold ${active === "consultation" ? "bg-primary text-primary-foreground" : "border border-border text-foreground/60"}`}>Coaching</button>
            <button type="button" aria-pressed={active === "speaking"} onClick={() => setActive("speaking")} className={`rounded-sm px-4 py-2 text-sm font-semibold ${active === "speaking" ? "bg-primary text-primary-foreground" : "border border-border text-foreground/60"}`}>Speaking</button>
          </div>}
        </div>

        {submitted === "consultation" && active === "consultation" && (
          <FadeUp as="p" className="mt-6 flex items-center gap-2 rounded-sm border border-border bg-[#EAE5DA]/60 p-4 text-sm">
            <Check className="size-4 text-primary" aria-hidden="true" /> We&apos;ll be in touch within 24 hours.
          </FadeUp>
        )}
        {submitted === "speaking" && active === "speaking" && (
          <FadeUp as="p" className="mt-6 flex items-center gap-2 rounded-sm border border-border bg-[#EAE5DA]/60 p-4 text-sm">
            <Check className="size-4 text-primary" aria-hidden="true" /> We&apos;ll be in touch within 24 hours.
          </FadeUp>
        )}
        {submissionError && (
          <FadeUp as="p" role="alert" className="mt-6 rounded-sm border border-red-300 bg-red-50 p-4 text-sm text-red-800">
            {submissionError}
          </FadeUp>
        )}

        {active === "consultation" ? (
          <form id="consultation" className="mt-6 flex flex-col gap-4" onSubmit={consultation.handleSubmit(submitConsultation)}>
            <label className="sr-only" aria-hidden="true">Leave this field empty<input {...consultation.register("website")} tabIndex={-1} autoComplete="off" /></label>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="text-sm font-semibold">Name<input className={fieldClass} {...consultation.register("name")} placeholder="Your full name" /><p className={errorClass}>{consultation.formState.errors.name?.message}</p></label>
              <label className="text-sm font-semibold">Email<input type="email" className={fieldClass} {...consultation.register("email")} placeholder="you@domain.com" /><p className={errorClass}>{consultation.formState.errors.email?.message}</p></label>
            </div>
            <label className="text-sm font-semibold">Phone / WhatsApp<input className={fieldClass} {...consultation.register("phone")} placeholder="+971..." /><p className={errorClass}>{consultation.formState.errors.phone?.message}</p></label>
            <label className="text-sm font-semibold">Area of interest
              <select className={fieldClass} {...consultation.register("area")}>
                <option>Human Potential Coaching</option>
                <option>1-1 Public Speaking</option>
                <option>Mindset Coaching</option>
              </select>
            </label>
            <label className="text-sm font-semibold">Short note<textarea rows={4} className={fieldClass} {...consultation.register("note")} placeholder="What would you like to explore?" /><p className={errorClass}>{consultation.formState.errors.note?.message}</p></label>
            <label className="flex items-start gap-3 text-sm text-foreground/70"><input type="checkbox" className="mt-1" {...consultation.register("consent")} /><span>I consent to Inspire Me Coaching Community storing my contact details to reply to this enquiry. See our <Link href="/privacy" className="underline underline-offset-2 hover:text-primary">Privacy Policy</Link>.</span></label>
            <p className={errorClass}>{consultation.formState.errors.consent?.message}</p>
            <button type="submit" disabled={consultation.formState.isSubmitting} className="inline-flex items-center justify-center gap-2 rounded-sm bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-[#939371] disabled:cursor-not-allowed disabled:opacity-60">
              {consultation.formState.isSubmitting ? <><LoaderCircle className="size-4 animate-spin" aria-hidden="true" /> Sending...</> : submitted === "consultation" ? <><Check className="size-4" aria-hidden="true" /> Sent</> : "Send Coaching Enquiry"}
            </button>
            <p className="text-xs text-foreground/60">{privacyNote}</p>
          </form>
        ) : (
          <form id="speaking" className="mt-6 flex flex-col gap-4" onSubmit={speaking.handleSubmit(submitSpeaking)}>
            <label className="sr-only" aria-hidden="true">Leave this field empty<input {...speaking.register("website")} tabIndex={-1} autoComplete="off" /></label>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="text-sm font-semibold">Name<input className={fieldClass} {...speaking.register("name")} placeholder="Your full name" /><p className={errorClass}>{speaking.formState.errors.name?.message}</p></label>
              <label className="text-sm font-semibold">Email<input type="email" className={fieldClass} {...speaking.register("email")} placeholder="you@domain.com" /><p className={errorClass}>{speaking.formState.errors.email?.message}</p></label>
              <label className="text-sm font-semibold">Phone / WhatsApp<input className={fieldClass} {...speaking.register("phone")} placeholder="+971..." /><p className={errorClass}>{speaking.formState.errors.phone?.message}</p></label>
              <label className="text-sm font-semibold">Organisation<input className={fieldClass} {...speaking.register("organisation")} placeholder="Company or event name" /><p className={errorClass}>{speaking.formState.errors.organisation?.message}</p></label>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="text-sm font-semibold">Event date<input type="date" className={fieldClass} {...speaking.register("eventDate")} /><p className={errorClass}>{speaking.formState.errors.eventDate?.message}</p></label>
              <label className="text-sm font-semibold">Audience size<select className={fieldClass} {...speaking.register("audienceSize")}><option>Under 50</option><option>50 – 200</option><option>200 – 500</option><option>500+</option></select></label>
            </div>
            <label className="text-sm font-semibold">Topic<select className={fieldClass} {...speaking.register("topic")}>{topicTitles.map((topic) => <option key={topic}>{topic}</option>)}</select></label>
            <label className="text-sm font-semibold">Message<textarea rows={4} className={fieldClass} {...speaking.register("message")} placeholder="Share event details, location, and goals..." /><p className={errorClass}>{speaking.formState.errors.message?.message}</p></label>
            <label className="flex items-start gap-3 text-sm text-foreground/70"><input type="checkbox" className="mt-1" {...speaking.register("consent")} /><span>I consent to Inspire Me Coaching Community storing my speaking enquiry details to respond to this request. See our <Link href="/privacy" className="underline underline-offset-2 hover:text-primary">Privacy Policy</Link>.</span></label>
            <p className={errorClass}>{speaking.formState.errors.consent?.message}</p>
            <button type="submit" disabled={speaking.formState.isSubmitting} className="inline-flex items-center justify-center gap-2 rounded-sm bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-[#939371] disabled:cursor-not-allowed disabled:opacity-60">
              {speaking.formState.isSubmitting ? <><LoaderCircle className="size-4 animate-spin" aria-hidden="true" /> Sending...</> : submitted === "speaking" ? <><Check className="size-4" aria-hidden="true" /> Sent</> : "Submit Speaking Enquiry"}
            </button>
            <p className="text-xs text-foreground/60">{privacyNote}</p>
          </form>
        )}
      </div>
    </div>
  );
}
