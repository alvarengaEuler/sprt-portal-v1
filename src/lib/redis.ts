import "server-only";

// Cliente mínimo da API REST do Upstash Redis.
// A integração da Vercel cria as variáveis KV_*; o painel do Upstash usa UPSTASH_*.
const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
const token = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;

export const redisConfigured = Boolean(url && token);

export async function redis<T>(...command: (string | number)[]): Promise<T> {
  if (!url || !token) throw new Error("Redis não configurado");
  const response = await fetch(url, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(command),
    signal: AbortSignal.timeout(8000),
  });
  const body = (await response.json()) as { result: T; error?: string };
  if (!response.ok || body.error) {
    throw new Error(`Redis respondeu ${response.status}: ${body.error ?? "erro"}`);
  }
  return body.result;
}
