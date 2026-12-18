import { NextResponse } from "next/server";
import * as z from "zod";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { newsletterSchema } from "@/lib/validation";

const MAX_BODY_BYTES = 4 * 1024;

export async function POST(request: Request) {
  try {
    const contentType = request.headers.get("content-type") || "";
    if (!contentType.includes("application/json")) {
      return NextResponse.json(
        { error: "Format permintaan harus berupa JSON." },
        { status: 415 },
      );
    }

    const rawBody = await request.text();
    if (Buffer.byteLength(rawBody, "utf8") > MAX_BODY_BYTES) {
      return NextResponse.json(
        { error: "Ukuran permintaan melebihi batas." },
        { status: 413 },
      );
    }

    const clientIp = getClientIp(request.headers);
    const rate = checkRateLimit(`newsletter:${clientIp}`, 5, 10 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          error:
            "Permintaan terlalu sering. Silakan tunggu beberapa menit sebelum mencoba lagi.",
        },
        {
          status: 429,
          headers: { "Retry-After": String(rate.retryAfterSeconds) },
        },
      );
    }

    let payload: unknown;
    try {
      payload = JSON.parse(rawBody);
    } catch {
      return NextResponse.json(
        { error: "Format JSON tidak valid." },
        { status: 400 },
      );
    }

    const parsed = newsletterSchema.safeParse(payload);
    if (!parsed.success) {
      const flattened = z.flattenError(parsed.error);
      if (flattened.fieldErrors.website?.length) {
        return NextResponse.json(
          { error: "Permintaan ditolak oleh verifikasi keamanan." },
          { status: 400 },
        );
      }
      const firstError =
        flattened.fieldErrors.email?.[0] ||
        flattened.fieldErrors.consent?.[0] ||
        "Mohon periksa alamat email dan persetujuan privasi.";
      return NextResponse.json({ error: firstError }, { status: 400 });
    }

    return NextResponse.json(
      {
        message:
          "Terima kasih. Alamat email Anda telah terdaftar untuk buletin edukasi paru BKPM.",
        email: parsed.data.email,
      },
      { status: 201 },
    );
  } catch {
    return NextResponse.json(
      { error: "Gagal memproses pendaftaran buletin. Silakan coba lagi." },
      { status: 500 },
    );
  }
}
