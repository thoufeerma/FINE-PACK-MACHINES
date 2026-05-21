"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion, AnimatePresence } from "framer-motion"

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Products", href: "/#products" },
    { name: "About", href: "/#about" },
    { name: "Contact", href: "/#contact" },
  ]

  const phoneNumber = "+91987456321"
  const defaultMessage = "Hello, I would like to know more about your packaging solutions."
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(defaultMessage)}`

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled ? "py-4 apple-glass" : "py-6 bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6 max-w-7xl flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 z-50">
          <div className="relative w-12 h-12 overflow-hidden rounded-lg bg-white">
            <Image 
              src="/images/logo.webp" 
              alt="Fine Pack Logo" 
              fill 
              className="object-contain p-1"
            />
          </div>
          <span className={`font-heading font-semibold text-lg tracking-tight transition-colors duration-300 ${scrolled ? 'text-black' : 'text-black'}`}>
            FINE PACK
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              className="text-sm font-medium text-gray-600 hover:text-black transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <Button asChild className="rounded-full px-6 shadow-sm">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
              <MessageCircle size={16} />
              <span>Enquire Now</span>
            </a>
          </Button>
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden z-50 text-black p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Nav */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="absolute top-0 left-0 right-0 bg-white shadow-xl h-screen flex flex-col pt-24 px-6 md:hidden"
            >
              <nav className="flex flex-col gap-6 text-xl font-medium">
                {navLinks.map((link) => (
                  <Link 
                    key={link.name} 
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="border-b border-gray-100 pb-4"
                  >
                    {link.name}
                  </Link>
                ))}
                <Button asChild size="lg" className="w-full mt-4">
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex justify-center items-center gap-2">
                    <MessageCircle size={20} />
                    <span>WhatsApp Enquire</span>
                  </a>
                </Button>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}
