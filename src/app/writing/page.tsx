import { writingTopics } from "@/content";
import { TopicGrid } from "@/components/TopicGrid";
import { PageHeader } from "@/components/ui";

export const metadata = { title: "Writing Vocabulary" };

export default function WritingPage() {
  const ready = writingTopics.filter((t) => t.items.length).length;
  return (
    <>
      <PageHeader title="Writing Vocabulary" subtitle={`Academic vocabulary for IELTS Writing Task 2 and essays. 25 topics × 25 items. ${ready} of 25 topics available; the rest are being written and checked.`} />
      <TopicGrid module="writing" topics={writingTopics} />
    </>
  );
}
