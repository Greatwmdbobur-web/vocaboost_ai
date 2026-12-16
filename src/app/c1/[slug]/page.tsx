import { notFound } from "next/navigation";
import { c1Topics, getC1Topic } from "@/content";
import { C1TopicView } from "@/components/TopicViews";

export function generateStaticParams() {
  return c1Topics.filter((t) => t.items.length).map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const t = getC1Topic((await params).slug);
  return { title: t ? `C1: ${t.title}` : "Topic" };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const t = getC1Topic((await params).slug);
  if (!t || !t.items.length) notFound();
  return <C1TopicView slug={t.slug} />;
}
