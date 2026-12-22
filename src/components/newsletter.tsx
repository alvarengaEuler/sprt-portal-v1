"use client";

import { useActionState } from "react";
import { subscribe } from "@/app/actions";
import type { Dictionary } from "@/i18n";

export function Newsletter({ t }: { t: Dictionary["newsletter"] }) {
  const [state, action, pending] = useActionState(subscribe, null);

  return (
    <section>
      <h2 className="text-item mb-3 text-pretty">
        {t.title}
      </h2>
      <form action={action} className="rounded-xl border border-line px-[18px] py-4">
        <div className="flex gap-2">
          <label htmlFor="email" className="sr-only">{t.label}</label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder={t.placeholder}
            defaultValue={state?.email}
            aria-describedby="newsletter-note"
            className="h-11 min-w-0 flex-1 rounded-lg border border-field-line bg-field px-3 text-base placeholder:text-muted"
          />
          <button
            type="submit"
            disabled={pending}
            className="h-11 cursor-pointer rounded-lg bg-ink px-4 text-base font-medium text-paper transition-opacity hover:opacity-85 disabled:opacity-60"
          >
            {t.submit}
          </button>
        </div>
        <p id="newsletter-note" aria-live="polite" className="text-label mt-2.5 text-muted">
          {state ? t[state.result] : t.note}
        </p>
      </form>
    </section>
  );
}
