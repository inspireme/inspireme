import EnquirySection from '@/components/site/contact/EnquirySection'
import SpeakingFormats from '@/components/site/speaking/SpeakingFormats'
import SpeakingHeader from '@/components/site/speaking/SpeakingHeader'
import SpeakingTopics from '@/components/site/speaking/SpeakingTopics'

export default function Speaking() {
  return <>
    <SpeakingHeader />
    <SpeakingTopics />
    <SpeakingFormats />
    <EnquirySection
      type="speaking"
      title="Invite me to speak."
      text="Share the event, the audience and the topic you have in mind."
    />
  </>
}
