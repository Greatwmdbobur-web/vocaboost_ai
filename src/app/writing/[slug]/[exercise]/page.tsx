import { ExerciseView } from "@/components/ExerciseView";

export default async function Page({ params }: { params: Promise<{ slug: string; exercise: string }> }) {
  const p = await params;
  return <ExerciseView module="writing" slug={p.slug} exercise={p.exercise} />;
}
