import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { contentSchema, defaultContent, type Content } from "@/data/content";
import { redis, redisConfigured } from "./redis";

const key = "site:content";
export const contentTag = "content";

/** Lê direto do banco e falha se ele falhar, para o painel nunca salvar por cima de dados que não leu. */
export async function readContent(): Promise<Content> {
  const stored = await redis<string | null>("GET", key);
  return stored ? contentSchema.parse(JSON.parse(stored)) : defaultContent;
}

export async function writeContent(content: Content) {
  await redis("SET", key, JSON.stringify(content));
}

/** Versão em cache para as páginas públicas. */
export async function getContent(): Promise<Content> {
  "use cache";
  cacheTag(contentTag);
  if (!redisConfigured) {
    cacheLife("max");
    return defaultContent;
  }
  try {
    const content = await readContent();
    cacheLife("hours");
    return content;
  } catch (error) {
    console.error("Não foi possível ler o conteúdo salvo; usando o padrão.", error);
    cacheLife("minutes");
    return defaultContent;
  }
}
