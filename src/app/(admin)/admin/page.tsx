import { Suspense } from "react";
import { Editor } from "@/components/admin/editor";
import { LoginForm } from "@/components/admin/login-form";
import { readContent } from "@/lib/content";
import { adminConfigured, isSignedIn } from "@/lib/session";

export default function AdminPage() {
  return (
    <main className="mx-auto max-w-[680px] px-5 pt-10 pb-32 sm:px-6">
      <Suspense fallback={<p className="text-label text-muted">Carregando…</p>}>
        <Admin />
      </Suspense>
    </main>
  );
}

async function Admin() {
  const signedIn = await isSignedIn();
  if (!adminConfigured) {
    return (
      <>
        <h1 className="text-[25px] leading-[30px]">Área privada</h1>
        <p className="mt-3 text-body">
          Ainda falta configurar o banco de dados e a senha. O passo a passo está no README do projeto.
        </p>
      </>
    );
  }
  return signedIn ? <Editor initial={await readContent()} /> : <LoginForm />;
}
