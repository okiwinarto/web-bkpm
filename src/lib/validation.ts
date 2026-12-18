import * as z from "zod";

export const appointmentSchema = z.object({
  patientType: z.enum(["bpjs", "umum"], {
    error: "Pilih jenis kepesertaan pasien.",
  }),
  serviceSlug: z
    .string()
    .trim()
    .min(2, "Pilih layanan atau poliklinik tujuan.")
    .max(80, "Layanan tidak valid."),
  doctorId: z
    .string()
    .trim()
    .min(2, "Pilih dokter pemeriksa atau opsi dokter yang tersedia.")
    .max(80, "Pilihan dokter tidak valid."),
  preferredDate: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Format tanggal kunjungan harus YYYY-MM-DD."),
  session: z.enum(["Pagi", "Siang", "Sore"], {
    error: "Pilih sesi kunjungan (Pagi, Siang, atau Sore).",
  }),
  fullName: z
    .string()
    .trim()
    .min(3, "Nama lengkap minimal 3 karakter.")
    .max(100, "Nama lengkap maksimal 100 karakter."),
  phone: z
    .string()
    .trim()
    .regex(/^(0|\+?62)[0-9\s-]{8,16}$/, "Masukkan nomor WhatsApp/telepon Indonesia yang valid."),
  bpjsNumber: z
    .string()
    .trim()
    .max(20, "Nomor kartu BPJS maksimal 20 karakter.")
    .optional()
    .default(""),
  notes: z
    .string()
    .trim()
    .max(500, "Catatan keluhan maksimal 500 karakter.")
    .optional()
    .default(""),
  // Honeypot anti-bot: harus selalu kosong
  website: z.string().max(0, "Permintaan tidak valid.").optional().default(""),
});

export type AppointmentInput = z.infer<typeof appointmentSchema>;

export const newsletterSchema = z.object({
  email: z
    .string()
    .trim()
    .max(120, "Alamat email terlalu panjang.")
    .pipe(z.email({ error: "Masukkan alamat email yang valid." })),
  consent: z.literal(true, {
    error: "Mohon setujui kebijakan privasi sebelum berlangganan buletin.",
  }),
  website: z.string().max(0, "Permintaan tidak valid.").optional().default(""),
});

export type NewsletterInput = z.infer<typeof newsletterSchema>;
