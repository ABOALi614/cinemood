import { NextResponse } from "next/server";
import { getTmdbKey } from "@/lib/tmdb/server";

type Ctx = { params: Promise<{ path: string[] }> };

export async function GET(req: Request, ctx: Ctx) {
  const key = getTmdbKey();
  if (!key) {
    return NextResponse.json({ error: "TMDB_API_KEY not configured" }, { status: 503 });
  }
  const { path: segments } = await ctx.params;
  const path = segments.join("/");
  const url = new URL(`https://api.themoviedb.org/3/${path}`);
  const inc = new URL(req.url).searchParams;
  inc.forEach((v, k) => url.searchParams.set(k, v));
  url.searchParams.set("api_key", key);
  const res = await fetch(url.toString(), { next: { revalidate: 3600 } });
  const text = await res.text();
  return new NextResponse(text, {
    status: res.status,
    headers: { "Content-Type": "application/json" },
  });
}
