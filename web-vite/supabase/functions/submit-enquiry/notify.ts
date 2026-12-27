// Tells the site owner about a saved enquiry by email, through Resend.
// resend.dev can only deliver to the Resend account's own address, so the account
// must belong to NOTIFY_TO. Verify a domain in Resend before changing either value.
const NOTIFY_FROM = 'Inspire Me website <onboarding@resend.dev>'
const NOTIFY_TO = 'inspiremecc@gmail.com'

const typeLabels = {
  consultation: 'Coaching',
  speaking: 'Public Speaking',
  contact: 'Contact',
} as const

// Keeps short fields on one line, so a visitor cannot fake extra lines in the email.
const oneLine = (value: string) => value.replace(/\s+/g, ' ')

export type EnquiryNotification = {
  type: keyof typeof typeLabels
  name: string
  email: string
  phone: string
  message: string
  program?: string
  organisation?: string
  event_date?: string
  audience_size?: string
  topic?: string
}

// Never throws: the enquiry is already saved, so a failed email is only logged.
// Logs must not contain the API key or the enquirer's details.
export async function notifyOwner(
  enquiry: EnquiryNotification,
  submittedAt: Date,
  apiKey: string | undefined,
): Promise<void> {
  if (!apiKey) {
    console.error('Enquiry email not sent: RESEND_API_KEY is not set.')
    return
  }

  const label = typeLabels[enquiry.type]
  const submitted = new Intl.DateTimeFormat('en-GB', {
    dateStyle: 'long',
    timeStyle: 'short',
    timeZone: 'Asia/Dubai',
  }).format(submittedAt)
  const details: [string, string | undefined][] = [
    ['Type', label],
    ['Name', enquiry.name],
    ['Email', enquiry.email],
    ['Phone', enquiry.phone],
    ['Area of interest', enquiry.program],
    ['Organisation', enquiry.organisation],
    ['Event date', enquiry.event_date],
    ['Audience size', enquiry.audience_size],
    ['Topic', enquiry.topic],
    ['Submitted', `${submitted} (Dubai time)`],
  ]
  const text = [
    ...details.flatMap(([name, value]) => (value ? [`${name}: ${oneLine(value)}`] : [])),
    '',
    'Message:',
    enquiry.message,
  ].join('\n')

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: NOTIFY_FROM,
        to: [NOTIFY_TO],
        reply_to: enquiry.email,
        subject: `New ${label} enquiry from ${oneLine(enquiry.name)}`,
        text,
      }),
      signal: AbortSignal.timeout(10_000),
    })
    if (!response.ok) console.error(`Enquiry email not sent: Resend returned ${response.status}.`)
  } catch (error) {
    console.error('Enquiry email not sent:', error instanceof Error ? error.name : 'unknown error')
  }
}
