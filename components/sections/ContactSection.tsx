"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Mail, Phone, MapPin, Send, Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactFormSchema, type ContactFormValues } from "@/lib/schema";
import { submitContactForm } from "@/app/actions/contact";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export function ContactSection() {
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
  });

  const onSubmit = (data: ContactFormValues) => {
    try {
      const waNumber = "6285647384396";
      const message = `Halo Celiium Studio, saya ingin berkonsultasi mengenai proyek.

*Detail Kontak:*
- Nama: ${data.name}
- WhatsApp: ${data.phone}
${data.company ? `- Perusahaan: ${data.company}` : ''}

*Detail Proyek:*
- Layanan: ${data.projectType}
- Estimasi Budget: ${data.budget}

*Deskripsi:*
${data.description}
`;

      const encodedMessage = encodeURIComponent(message);
      const waUrl = `https://wa.me/${waNumber}?text=${encodedMessage}`;
      
      window.open(waUrl, "_blank");
      
      toast.success("Membuka WhatsApp...");
      reset();
    } catch (error) {
      toast.error("Terjadi kesalahan sistem. Silakan coba lagi nanti.");
    }
  };

  return (
    <section id="contact" className="py-20 lg:py-32 bg-white">
      <Container>
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl lg:text-4xl font-bold text-secondary font-heading mb-4"
          >
            Mulai Proyek Anda
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-600 text-lg"
          >
            Konsultasikan ide Anda secara gratis dan mari bangun produk digital yang luar biasa bersama Celiium Studio.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12 lg:gap-8">
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-1 space-y-8"
          >
            {/* <div className="flex gap-4 items-start">
              <div className="w-12 h-12 bg-gray-50 border border-gray-100 shadow-sm rounded-xl flex items-center justify-center text-primary flex-shrink-0">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-secondary mb-1">Email</h4>
                <p className="text-gray-600">info@celiiumstudio.com</p>
                <p className="text-gray-500 text-sm">Respon dalam 24 jam</p>
              </div>
            </div> */}
            
            <div className="flex gap-4 items-start">
              <div className="w-12 h-12 bg-gray-50 border border-gray-100 shadow-sm rounded-xl flex items-center justify-center text-primary flex-shrink-0">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-secondary mb-1">Telepon / WhatsApp</h4>
                <p className="text-gray-600">0856 4738 4396</p>
                <p className="text-gray-500 text-sm">Senin - Jumat (09:00 - 17:00)</p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="w-12 h-12 bg-gray-50 border border-gray-100 shadow-sm rounded-xl flex items-center justify-center text-primary flex-shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-secondary mb-1">Alamat</h4>
                <p className="text-gray-600">Perumahan Cherryfield Cluster Cistena No.A2, Bojongsoang, Kec. Bojongsoang, Kab. Bandung (40288)</p>
                <p className="text-gray-500 text-sm">Jawa Barat, Indonesia</p>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 bg-white p-8 sm:p-10 rounded-3xl shadow-lg shadow-gray-100 border border-gray-100"
          >
            <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              <div className="space-y-2">
                <Label htmlFor="name">Nama Lengkap</Label>
                <Input id="name" placeholder="Masukkan Nama Lengkap..." {...register("name")} />
                {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="john@example.com" {...register("email")} />
                {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Nomor WhatsApp</Label>
                <Input id="phone" type="tel" placeholder="Masukkan Nomor WhatsApp..." {...register("phone")} />
                {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone.message}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="company">Nama Perusahaan <span className="text-gray-400 font-normal">(Opsional)</span></Label>
                <Input id="company" placeholder="Masukkan Nama Perusahaan..." {...register("company")} />
              </div>

              <div className="space-y-2">
                <Label>Jenis Layanan</Label>
                <Select onValueChange={(value: string | null) => { if (value) setValue("projectType", value) }}>
                  <SelectTrigger>
                    <SelectValue placeholder="Pilih layanan..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Landing Page">Landing Page</SelectItem>
                    <SelectItem value="Company Profile">Company Profile</SelectItem>
                    <SelectItem value="Web Application">Web Application</SelectItem>
                    <SelectItem value="Mobile App">Mobile App</SelectItem>
                    <SelectItem value="UI/UX Design">UI/UX Design</SelectItem>
                    <SelectItem value="Lainnya">Lainnya / Diskusi Dulu</SelectItem>
                  </SelectContent>
                </Select>
                {errors.projectType && <p className="text-xs text-red-500 mt-1">{errors.projectType.message}</p>}
              </div>

              <div className="space-y-2">
                <Label>Estimasi Budget</Label>
                <Select onValueChange={(value: string | null) => { if (value) setValue("budget", value) }}>
                  <SelectTrigger>
                    <SelectValue placeholder="Pilih estimasi budget..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="< 5 Juta">Kurang dari Rp 5 Juta</SelectItem>
                    <SelectItem value="5 - 15 Juta">Rp 5 Juta - Rp 15 Juta</SelectItem>
                    <SelectItem value="15 - 50 Juta">Rp 15 Juta - Rp 50 Juta</SelectItem>
                    <SelectItem value="> 50 Juta">Lebih dari Rp 50 Juta</SelectItem>
                  </SelectContent>
                </Select>
                {errors.budget && <p className="text-xs text-red-500 mt-1">{errors.budget.message}</p>}
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="description">Detail Proyek</Label>
                <Textarea 
                  id="description" 
                  rows={4} 
                  placeholder="Ceritakan secara singkat tentang bisnis dan proyek Anda..." 
                  {...register("description")} 
                  className="resize-none"
                />
                {errors.description && <p className="text-xs text-red-500 mt-1">{errors.description.message}</p>}
              </div>

              <div className="md:col-span-2 pt-4">
                <Button 
                  type="submit" 
                  className="w-full sm:w-auto px-8 h-12 rounded-xl text-md font-semibold group" 
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Mengirim...</>
                  ) : (
                    <>Kirim Permintaan <Send className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" /></>
                  )}
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
