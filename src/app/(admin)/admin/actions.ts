"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { contentSchema, type Content } from "@/data/content";
import { contentTag, writeContent } from "@/lib/content";
import { isSignedIn, signIn, signOut } from "@/lib/session";

export async function login(_previous: string | null, formData: FormData): Promise<string | null> {
  let result: Awaited<ReturnType<typeof signIn>>;
  try {
    result = await signIn(String(formData.get("password") ?? ""));
  } catch (error) {
    console.error("Falha no login", error);
    return "Não consegui verificar a senha agora. Tente de novo em instantes.";
  }
  if (result === "blocked") return "Muitas tentativas. Espere 15 minutos e tente de novo.";
  if (result === "wrong") return "Senha incorreta.";
  redirect("/admin");
}

export async function logout() {
  await signOut();
  redirect("/admin");
}

export type SaveResult = { ok: true } | { ok: false; message: string; errors: Record<string, string> };

export async function save(content: Content): Promise<SaveResult> {
  try {
    if (!(await isSignedIn())) {
      return { ok: false, message: "Sua sessão expirou. Entre de novo em outra aba e salve outra vez.", errors: {} };
    }
    const parsed = contentSchema.safeParse(content);
    if (!parsed.success) {
      const errors = Object.fromEntries(parsed.error.issues.map((i) => [i.path.join("."), i.message]));
      return { ok: false, message: "Nada foi salvo. Corrija os campos marcados.", errors };
    }
    await writeContent(parsed.data);
  } catch (error) {
    console.error("Falha ao salvar", error);
    return { ok: false, message: "Não consegui salvar agora. Tente de novo em instantes.", errors: {} };
  }
  updateTag(contentTag);
  return { ok: true };
}
