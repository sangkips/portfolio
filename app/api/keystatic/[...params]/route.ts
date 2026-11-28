import { makeRouteHandler } from "@keystatic/next/route-handler";
import config from "../../../../keystatic.config";

// Local mode writes straight to disk, so it must never be reachable on the
// live site. In production the editor only works once GitHub mode is set up.
const enabled =
  config.storage.kind !== "local" || process.env.NODE_ENV === "development";

const notFound = () => new Response("Not Found", { status: 404 });
const handler = enabled ? makeRouteHandler({ config }) : { GET: notFound, POST: notFound };

export const { GET, POST } = handler;
