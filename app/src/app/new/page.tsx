import type { Metadata } from "next";
import { NewPageForm } from "./new-page-form";

export const metadata: Metadata = { title: "つくる" };

export default function NewPage() {
  return (
    <main className="flex flex-1 flex-col gap-8 py-12">
      <div className="space-y-2">
        <p className="text-sm text-muted">お題</p>
        <h1 className="font-serif text-3xl">人生を変えた一曲</h1>
      </div>
      <NewPageForm />
    </main>
  );
}
