"use server";

export type SubscribeState = { result: "invalid" | "closed"; email: string } | null;

export async function subscribe(
  _previous: SubscribeState,
  formData: FormData,
): Promise<SubscribeState> {
  const email = String(formData.get("email") ?? "").trim();

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { result: "invalid", email };
  }

  // TODO: enviar para o serviço de newsletter quando ele for escolhido.
  // Até lá, o email não é salvo e a pessoa é avisada disso.
  return { result: "closed", email };
}
