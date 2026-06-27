import { notFound } from "next/navigation";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function ArticleDetailPage({ params }: Props) {
  const { id } = await params;
  if (!id) notFound();

  const { default: ArticleDetailClient } = await import(
    "@/components/ArticleDetailClient"
  );
  return <ArticleDetailClient id={id} />;
}
