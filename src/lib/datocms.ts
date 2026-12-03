import "server-only";
import { executeQuery } from "@datocms/cda-client";
import { cacheLife, cacheTag } from "next/cache";

/** Published content from the Content Delivery API, cached by Next. */
export async function query<T>(
  document: string,
  variables?: Record<string, unknown>,
): Promise<T> {
  "use cache";
  cacheLife("minutes");
  cacheTag("datocms");

  const token = process.env.DATOCMS_CDA_TOKEN;
  if (!token) throw new Error("DATOCMS_CDA_TOKEN is missing from .env.local");

  return executeQuery<T>(document, {
    token,
    excludeInvalid: true,
    variables,
  });
}
