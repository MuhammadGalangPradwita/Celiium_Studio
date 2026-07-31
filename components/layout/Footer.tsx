import Link from "next/link";
import { Container } from "@/components/ui/Container";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary text-white pt-16 pb-8">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4">
             <Link href="/" className="flex items-center">
              <img 
                src="/images/Logo Celiium Studio No BG.png" 
                alt="Celiium Studio" 
                className="h-10 w-auto lg:h-12 object-contain"
              />
          </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Membantu bisnis membangun solusi digital modern melalui layanan pengembangan software end-to-end dengan teknologi terkini.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-6 font-heading">Quick Links</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><Link href="/#about" className="hover:text-accent transition-colors">Tentang</Link></li>
              <li><Link href="/#services" className="hover:text-accent transition-colors">Layanan</Link></li>
              <li><Link href="/#portfolio" className="hover:text-accent transition-colors">Portfolio</Link></li>
              <li><Link href="/#pricing" className="hover:text-accent transition-colors">Harga</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-6 font-heading">Services</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><Link href="/#services" className="hover:text-accent transition-colors">Website Development</Link></li>
              <li><Link href="/#services" className="hover:text-accent transition-colors">Mobile App Development</Link></li>
              <li><Link href="/#services" className="hover:text-accent transition-colors">UI/UX Design</Link></li>
              <li><Link href="/#services" className="hover:text-accent transition-colors">Custom Software</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-6 font-heading">Contact Us</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              {/* <li>info@celiiumstudio.com</li> */}
              <li>+62 856 4738 4396</li>
              <li>Bandung, Indonesia</li>
            </ul>
          </div>  
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between text-sm text-gray-500">
          <p>© {currentYear} Celiium Studio. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <Link href="#" className="hover:text-accent transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-accent transition-colors">Terms of Service</Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
