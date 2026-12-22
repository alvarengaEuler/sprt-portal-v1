"use server";

export type SubscribeState = { message: string; email: string } | null;

export async function subscribe(
  _previous: SubscribeState,
  formData: FormData,
): Promise<SubscribeState> {
  const email = String(formData.get("email") ?? "").trim();

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { message: "Confira o email e tente de novo.", email };
  }

  // TODO: enviar para o serviço de newsletter quando ele for escolhido.
  // Até lá, o email não é salvo e a pessoa é avisada disso.
  return { message: "As inscrições ainda não abriram. Seu email não foi salvo.", email };
}
