import ContactForms, { type EnquiryFormType } from "./ContactForms";

type EnquirySectionProps = {
  type: EnquiryFormType;
  title: string;
  text: string;
  program?: string;
};

/** One enquiry form for one service, so coaching and speaking requests stay separate. */
export default function EnquirySection({ type, title, text, program }: EnquirySectionProps) {
  return (
    <section className="bg-[#EAE5DA]/40 py-16 md:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-8 px-6 lg:grid-cols-12">
        <div className="flex flex-col gap-4 lg:col-span-5">
          <p className="text-xs font-semibold uppercase tracking-[0.8px] text-foreground/60">
            {type === "speaking" ? "Speaking Enquiry" : "Coaching Enquiry"}
          </p>
          <h2 className="font-display text-3xl font-medium leading-[34px] md:text-[40px] md:leading-[48px]">{title}</h2>
          <p className="max-w-prose text-lg leading-7 text-foreground/60">{text}</p>
          <p className="text-base text-foreground/60">Enquiries are answered within 24 hours.</p>
        </div>
        <ContactForms only={type} program={program} />
      </div>
    </section>
  );
}
