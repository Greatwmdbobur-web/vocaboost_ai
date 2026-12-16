import { c1Topics } from "@/content";
import { TopicGrid } from "@/components/TopicGrid";
import { PageHeader } from "@/components/ui";

export const metadata = { title: "C1 Vocabulary" };

export default function C1Page() {
  const ready = c1Topics.filter((t) => t.items.length).length;
  return (
    <>
      <PageHeader title="C1 Vocabulary" subtitle={`Advanced (C1) words for IELTS Writing and Speaking, grouped by what they help you do: argue, evaluate, describe change and more. 25 topics × 25 items. ${ready} of 25 topics available; the rest are being written and checked.`} />
      <TopicGrid module="c1" topics={c1Topics} />
    </>
  );
}
