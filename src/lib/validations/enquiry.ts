import { z } from "zod";

const honeypotSchema = z.string().max(0).optional();

const contactFields = {
  name: z.string().trim().min(2).max(200),
  email: z.string().trim().email().max(320),
  phone: z.string().trim().min(5).max(50),
  website: honeypotSchema,
  source_page: z.string().trim().max(500).regex(/^\/(?!\/)[^\r\n]*$/).optional(),
};

export const consultationEnquirySchema = z.object({
  type: z.literal("consultation"),
  ...contactFields,
  program: z.string().trim().min(1).max(200),
  message: z.string().trim().min(10).max(5000),
});

export const speakingEnquirySchema = z.object({
  type: z.literal("speaking"),
  ...contactFields,
  organisation: z.string().trim().min(2).max(200),
  event_date: z.iso.date(),
  audience_size: z.string().trim().min(1).max(50),
  topic: z.string().trim().min(1).max(200),
  message: z.string().trim().min(10).max(5000),
});

export const contactEnquirySchema = z.object({
  type: z.literal("contact"),
  ...contactFields,
  message: z.string().trim().min(10).max(5000),
});

export const enquirySubmissionSchema = z.discriminatedUnion("type", [
  consultationEnquirySchema,
  speakingEnquirySchema,
  contactEnquirySchema,
]);

export const enquiryUpdateSchema = z.object({
  status: z.enum(["new", "contacted", "converted", "closed"]),
  internal_notes: z.string().max(10000),
});
