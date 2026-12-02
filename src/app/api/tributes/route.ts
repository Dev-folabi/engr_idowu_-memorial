import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Tribute } from "@/lib/models/Tribute";
import { MAX_PHOTO_BYTES, savePhoto, sniffImageType } from "@/lib/media";
import { rateLimit } from "@/lib/rate-limit";
import { clientIp, isSameOrigin } from "@/lib/request";
import { RELATIONSHIP_TO_CATEGORY, TributeSubmissionSchema, fieldErrors, toParagraphs } from "@/lib/validation";

/**
 * POST /api/tributes (multipart/form-data)
 * Fields: name, relationship, email, tribute, consent ("on"), photo (optional file).
 * Every submission is saved as "pending" and only appears after an admin approves it.
 */
export async function POST(req: Request) {
  if (!isSameOrigin(req)) return NextResponse.json({ error: "Forbidden." }, { status: 403 });

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ error: "Invalid form submission." }, { status: 400 });
  }

  const parsed = TributeSubmissionSchema.safeParse({
    name: form.get("name"),
    relationship: form.get("relationship"),
    email: form.get("email"),
    tribute: form.get("tribute"),
    consent: form.get("consent") === "on" || form.get("consent") === "true",
    website: form.get("website") ?? "",
  });
  if (!parsed.success) {
    return NextResponse.json({ error: "Please check the highlighted fields.", fieldErrors: fieldErrors(parsed.error) }, { status: 400 });
  }

  const photo = form.get("photo");
  let photoBuf: Buffer | null = null;
  let photoType: string | null = null;
  if (photo instanceof File && photo.size > 0) {
    if (photo.size > MAX_PHOTO_BYTES) {
      return NextResponse.json({ error: "Photo is too large.", fieldErrors: { photo: "Please choose a photograph under 5 MB." } }, { status: 400 });
    }
    photoBuf = Buffer.from(await photo.arrayBuffer());
    photoType = sniffImageType(photoBuf);
    if (!photoType) {
      return NextResponse.json({ error: "Unsupported photo.", fieldErrors: { photo: "Please upload a JPG, PNG, WebP or GIF image." } }, { status: 400 });
    }
  }

  try {
    const ip = await clientIp();
    if (!(await rateLimit(`tribute:${ip}`, 5, 60 * 60))) {
      return NextResponse.json({ error: "You have shared several tributes recently. Please try again in an hour." }, { status: 429 });
    }
    await connectDB();
    const { name, relationship, email, tribute } = parsed.data;
    const photoId = photoBuf && photoType ? await savePhoto(photoBuf, photoType, (photo as File).name || "photo") : null;
    const { category, subgroup } = RELATIONSHIP_TO_CATEGORY[relationship];

    await Tribute.create({
      category,
      subgroup,
      name,
      role: relationship,
      title: "A memory shared",
      paragraphs: toParagraphs(tribute),
      email,
      relationship,
      consent: true,
      photoId,
      source: "submission",
      status: "pending",
    });

    return NextResponse.json({ ok: true, message: "Your tribute has been received and will be reviewed before publication." }, { status: 201 });
  } catch (err) {
    console.error("[tributes:post]", err);
    return NextResponse.json({ error: "Your tribute could not be saved just now. Please try again." }, { status: 500 });
  }
}
