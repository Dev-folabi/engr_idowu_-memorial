import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Candle } from "@/lib/models/Candle";
import { getCandleStats } from "@/lib/data";
import { rateLimit } from "@/lib/rate-limit";
import { clientIp, isSameOrigin } from "@/lib/request";
import { CandleSchema } from "@/lib/validation";

/** GET /api/candles — total candles lit and the most recent ones. */
export async function GET() {
  try {
    return NextResponse.json(await getCandleStats(), { headers: { "Cache-Control": "no-store" } });
  } catch (err) {
    console.error("[candles:get]", err);
    return NextResponse.json({ error: "Could not load candles." }, { status: 500 });
  }
}

/** POST /api/candles { name? } — light a candle. */
export async function POST(req: Request) {
  if (!isSameOrigin(req)) return NextResponse.json({ error: "Forbidden." }, { status: 403 });
  try {
    const ip = await clientIp();
    if (!(await rateLimit(`candle:${ip}`, 20, 60 * 60))) {
      return NextResponse.json({ error: "Thank you — you have lit many candles. Please try again later." }, { status: 429 });
    }
    const body = await req.json().catch(() => ({}));
    const parsed = CandleSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: "Please keep your name under 60 characters." }, { status: 400 });
    await connectDB();
    await Candle.create({ name: parsed.data.name });
    return NextResponse.json(await getCandleStats(), { status: 201 });
  } catch (err) {
    console.error("[candles:post]", err);
    return NextResponse.json({ error: "Your candle could not be lit just now. Please try again." }, { status: 500 });
  }
}
