import { speakingTopics } from "@/content";
import { TopicGrid } from "@/components/TopicGrid";
import { PageHeader } from "@/components/ui";

export const metadata = { title: "Speaking Vocabulary" };

export default function SpeakingPage() {
  const ready = speakingTopics.filter((t) => t.items.length).length;
  return (
    <>
      <PageHeader title="Speaking Vocabulary" subtitle={`Natural phrases and idioms for IELTS Speaking and everyday conversation. 25 topics × 25 phrases + idioms. ${ready} of 25 topics available; the rest are being written and checked.`} />
      <TopicGrid module="speaking" topics={speakingTopics} />
    </>
  );
}
