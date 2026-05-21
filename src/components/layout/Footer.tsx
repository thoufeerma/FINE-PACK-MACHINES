import Link from "next/link"
import Image from "next/image"
import { MessageCircle, MapPin, Phone, Mail } from "lucide-react"

const Facebook = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
)

const Instagram = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
)

const Linkedin = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
)

export default function Footer() {
  const phoneNumber = "+91987456321"
  const whatsappUrl = `https://wa.me/${phoneNumber}`

  return (
    <footer className="bg-[#f5f5f7] pt-20 pb-10 border-t border-[#d2d2d7]/50 mt-auto">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="flex flex-col gap-6">
            <Link href="/" className="flex items-center gap-3">
              <div className="relative w-12 h-12 overflow-hidden rounded-lg bg-white shadow-sm">
                <Image 
                  src="/images/logo.webp" 
                  alt="Fine Pack Logo" 
                  fill 
                  className="object-contain p-1"
                />
              </div>
              <span className="font-heading font-semibold text-lg tracking-tight text-black">
                FINE PACK
              </span>
            </Link>
            <p className="text-sm text-gray-500 leading-relaxed max-w-xs">
              Advanced Packaging Solutions for Modern Industries. Premium machinery designed for efficiency, reliability, and scale.
            </p>
            <div className="flex items-center gap-4 text-gray-400">
              <a href="#" className="hover:text-black transition-colors"><Facebook size={20} /></a>
              <a href="#" className="hover:text-black transition-colors"><Instagram size={20} /></a>
              <a href="#" className="hover:text-black transition-colors"><Linkedin size={20} /></a>
            </div>
          </div>

          <div>
            <h4 className="font-heading font-medium text-black mb-6">Quick Links</h4>
            <ul className="flex flex-col gap-4 text-sm text-gray-500">
              <li><Link href="/#products" className="hover:text-black transition-colors">Products</Link></li>
              <li><Link href="/#about" className="hover:text-black transition-colors">About Us</Link></li>
              <li><Link href="/#why-choose-us" className="hover:text-black transition-colors">Why Choose Us</Link></li>
              <li><Link href="/#contact" className="hover:text-black transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-medium text-black mb-6">Industries</h4>
            <ul className="flex flex-col gap-4 text-sm text-gray-500">
              <li><span className="hover:text-black transition-colors cursor-default">Food & Beverage</span></li>
              <li><span className="hover:text-black transition-colors cursor-default">FMCG</span></li>
              <li><span className="hover:text-black transition-colors cursor-default">Pharmaceuticals</span></li>
              <li><span className="hover:text-black transition-colors cursor-default">Retail Packaging</span></li>
              <li><span className="hover:text-black transition-colors cursor-default">Industrial</span></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-medium text-black mb-6">Contact Us</h4>
            <ul className="flex flex-col gap-4 text-sm text-gray-500">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-gray-400 shrink-0 mt-0.5" />
                <span>Industrial Area, Phase 1,<br/>New Delhi, India</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-gray-400 shrink-0" />
                <span>+91 987456321</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-gray-400 shrink-0" />
                <span>sales@finepack.demo</span>
              </li>
              <li className="mt-4">
                <a 
                  href={whatsappUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="inline-flex items-center gap-2 text-[#25D366] font-medium hover:underline text-sm"
                >
                  <MessageCircle size={18} /> Chat on WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#d2d2d7]/50 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <p>© {new Date().getFullYear()} Fine Pack Machines and Materials. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="#" className="hover:text-black transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-black transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
