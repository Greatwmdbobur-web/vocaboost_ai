import { notFound } from "next/navigation";
import { getSpeakingTopic, speakingTopics } from "@/content";
import { SpeakingTopicView } from "@/components/TopicViews";

export function generateStaticParams() {
  return speakingTopics.filter((t) => t.items.length).map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const t = getSpeakingTopic((await params).slug);
  return { title: t ? `Speaking: ${t.title}` : "Topic" };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const t = getSpeakingTopic((await params).slug);
  if (!t || !t.items.length) notFound();
  return <SpeakingTopicView slug={t.slug} />;
}
