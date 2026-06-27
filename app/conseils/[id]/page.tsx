import { notFound } from "next/navigation";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function ConseilDetailPage({ params }: Props) {
  const { id } = await params;
  if (!id) notFound();

  const { default: ConseilDetailClient } = await import(
    "@/components/ConseilDetailClient"
  );
  return <ConseilDetailClient id={id} />;
}
