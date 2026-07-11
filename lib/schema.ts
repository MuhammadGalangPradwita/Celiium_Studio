import { z } from "zod";

export const contactFormSchema = z.object({
  name: z.string().min(2, {
    message: "Nama harus memiliki minimal 2 karakter.",
  }),
  email: z.string().email({
    message: "Harap masukkan email yang valid.",
  }),
  phone: z.string().min(10, {
    message: "Nomor telepon harus memiliki minimal 10 digit.",
  }),
  company: z.string().optional(),
  projectType: z.string().min(1, {
    message: "Harap pilih jenis layanan.",
  }),
  budget: z.string().min(1, {
    message: "Harap pilih estimasi budget.",
  }),
  description: z.string().min(10, {
    message: "Deskripsi proyek minimal 10 karakter.",
  }),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
