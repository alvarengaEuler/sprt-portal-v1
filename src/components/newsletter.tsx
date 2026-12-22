"use client";

import { useActionState } from "react";
import { subscribe } from "@/app/actions";

export function Newsletter() {
  const [state, action, pending] = useActionState(subscribe, null);

  return (
    <section>
      <h2 className="text-item mb-3 text-pretty">
        De 0 a 3 emails por ano, quando eu lançar algo novo ou tiver algo bom para contar
      </h2>
      <form action={action} className="rounded-xl border border-line px-[18px] py-4">
        <div className="flex gap-2">
          <label htmlFor="email" className="sr-only">Seu email</label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="seu email"
            defaultValue={state?.email}
            aria-describedby="newsletter-note"
            className="h-11 min-w-0 flex-1 rounded-lg border border-[#cfcfcf] bg-[#fafafa] px-3 text-base placeholder:text-muted"
          />
          <button
            type="submit"
            disabled={pending}
            className="h-11 cursor-pointer rounded-lg bg-ink px-4 text-base font-medium text-white transition-colors hover:bg-[#333] disabled:opacity-60"
          >
            Assinar
          </button>
        </div>
        <p id="newsletter-note" aria-live="polite" className="text-label mt-2.5 text-muted">
          {state?.message ?? "cancele quando quiser"}
        </p>
      </form>
    </section>
  );
}
