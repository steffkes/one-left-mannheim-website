import Airtable from "airtable";
import * as z from "zod";
import type { H3Event } from "h3";

const required = z.string().trim().min(1).max(200);

const Schema = z.strictObject({
  name: required,
  phone: required,
  origin: required,
  // honeypot: hidden in the form, only bots fill it in
  website: z.string().optional(),
});

// page the form was sent from, taken from the Referer header; without query
// and hash, so no tracking parameters end up in Airtable. Without a usable
// Referer we fall back to this request's origin: the path is lost, but the
// domain still tells which site it came from.
function pageUrl(event: H3Event) {
  try {
    const url = new URL(getRequestHeader(event, "referer") ?? "");
    if (url.protocol === "https:" || url.protocol === "http:") {
      return url.origin + url.pathname;
    }
  } catch {}
  return getRequestURL(event).origin;
}

// Ziel in Airtable: runtimeConfig.interest in der nuxt.config.ts,
// Zugang: AIRTABLE_API_KEY in der Umgebung
export default defineEventHandler(async (event) => {
  const { interest } = useRuntimeConfig(event);

  const result = Schema.safeParse(await readBody(event));

  if (!result.success) {
    setResponseStatus(event, 400);
    return { status: 400, message: z.treeifyError(result.error) };
  }

  const { website, ...data } = result.data;

  // pretend it worked, so bots don't retry
  if (website) {
    return setResponseStatus(event, 202);
  }

  try {
    await new Airtable()
      .base(interest.base)
      .table(interest.table)
      .create({ ...data, url: pageUrl(event) });

    return setResponseStatus(event, 202);
  } catch (error) {
    console.error({ error });
    setResponseStatus(event, 502);
    return { status: 502, message: "Could not save your data" };
  }
});
