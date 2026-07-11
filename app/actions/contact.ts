"use server";

import { contactFormSchema } from "@/lib/schema";

export async function submitContactForm(formData: unknown) {
  // 1. Validate data
  const result = contactFormSchema.safeParse(formData);

  if (!result.success) {
    return {
      success: false,
      error: "Data tidak valid. Silakan periksa kembali input Anda.",
      details: result.error.flatten(),
    };
  }

  // 2. Simulate API Call / DB Insert / Email Sending
  try {
    // Di sini Anda bisa mengintegrasikan dengan Resend, Nodemailer, atau Database
    // const { name, email, phone, company, projectType, budget, description } = result.data;
    
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    return {
      success: true,
      message: "Pesan Anda berhasil dikirim! Kami akan menghubungi Anda segera.",
    };
  } catch (error) {
    return {
      success: false,
      error: "Terjadi kesalahan saat mengirim pesan. Silakan coba lagi nanti.",
    };
  }
}
