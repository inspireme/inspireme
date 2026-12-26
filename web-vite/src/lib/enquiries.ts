export const enquiryTypes = ["consultation", "speaking", "contact"] as const;
export type EnquiryType = (typeof enquiryTypes)[number];

export const enquiryStatuses = ["new", "contacted", "converted", "closed"] as const;
export type EnquiryStatus = (typeof enquiryStatuses)[number];

export type Enquiry = {
  id: string;
  type: EnquiryType;
  name: string;
  email: string;
  phone: string;
  program: string | null;
  organisation: string | null;
  event_date: string | null;
  audience_size: string | null;
  topic: string | null;
  message: string;
  source_page: string;
  status: EnquiryStatus;
  internal_notes: string | null;
  created_at: string;
};
