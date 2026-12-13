import { notFound } from "next/navigation";
import { getWritingTopic, writingTopics } from "@/content";
import { WritingTopicView } from "@/components/TopicViews";

export function generateStaticParams() {
  return writingTopics.filter((t) => t.items.length).map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const t = getWritingTopic((await params).slug);
  return { title: t ? `Writing: ${t.title}` : "Topic" };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const t = getWritingTopic((await params).slug);
  if (!t || !t.items.length) notFound();
  return <WritingTopicView slug={t.slug} />;
}
