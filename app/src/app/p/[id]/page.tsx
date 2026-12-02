import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { getPlaceholderPage } from "@/lib/placeholder";
import { siteUrl } from "@/lib/site-url";
import type { Item } from "@/lib/types";

export async function generateMetadata({
  params,
}: PageProps<"/p/[id]">): Promise<Metadata> {
  const { id } = await params;
  const page = await getPlaceholderPage(id);
  return {
    metadataBase: await siteUrl(),
    title: page.title,
    description: `${page.displayName}が選んだ、人生を変えた一曲。`,
  };
}

export default function PublicPage({ params }: PageProps<"/p/[id]">) {
  return (
    <main className="flex flex-1 flex-col gap-10 py-12">
      <Suspense fallback={<p className="text-muted">読みこみ中…</p>}>
        {params.then(({ id }) => (
          <PageContent id={id} />
        ))}
      </Suspense>
    </main>
  );
}

async function PageContent({ id }: { id: string }) {
  const page = await getPlaceholderPage(id);
  return (
    <>
      <header className="space-y-2">
        <p className="text-sm tracking-[0.3em] text-muted">LIFE BEST</p>
        <h1 className="font-serif text-3xl leading-snug">{page.title}</h1>
      </header>
      <ol className="flex flex-col gap-6">
        {page.items.map((item, index) => (
          <ItemCard key={item.id} item={item} rank={index + 1} />
        ))}
      </ol>
      <footer className="space-y-4 border-t border-line pt-8 text-center">
        <p className="font-serif text-xl">あなたの人生を変えた一曲は？</p>
        <Link
          href="/new"
          className="block rounded-full bg-ink px-6 py-4 font-bold text-paper"
        >
          自分のページをつくる
        </Link>
      </footer>
    </>
  );
}

function ItemCard({ item, rank }: { item: Item; rank: number }) {
  return (
    <li className="flex gap-4 rounded-2xl bg-card p-4 shadow-sm">
      <div
        className="flex size-20 shrink-0 items-center justify-center rounded-lg bg-line font-serif text-2xl text-muted"
        aria-hidden
      >
        {rank}
      </div>
      <div className="min-w-0 space-y-1">
        <p className="font-bold">{item.title}</p>
        <p className="text-sm text-muted">{item.subtitle}</p>
        {item.comment && <p className="pt-1 text-sm leading-relaxed">{item.comment}</p>}
      </div>
    </li>
  );
}
