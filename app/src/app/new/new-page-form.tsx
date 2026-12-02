"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { defaultTitle } from "@/lib/title";

// ページを作る API（#47）ができるまでは、仮のページの編集画面に進む。
export function NewPageForm() {
  const router = useRouter();
  const [name, setName] = useState("");

  return (
    <form
      className="flex flex-col gap-6"
      onSubmit={(event) => {
        event.preventDefault();
        router.push("/p/demo/edit");
      }}
    >
      <label className="flex flex-col gap-2">
        <span className="text-sm text-muted">ページに出す名前（本名でなくてよい）</span>
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          className="rounded-xl border border-line bg-card px-4 py-3 text-lg"
          placeholder="そうた"
          maxLength={20}
        />
      </label>
      <p className="font-serif text-xl">{defaultTitle(name)}</p>
      <button
        type="submit"
        className="rounded-full bg-ink px-6 py-4 font-bold text-paper"
      >
        はじめる
      </button>
    </form>
  );
}
