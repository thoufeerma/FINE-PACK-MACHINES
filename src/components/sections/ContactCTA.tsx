"use client"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { MessageCircle } from "lucide-react"

export default function ContactCTA() {
  const whatsappUrl = `https://wa.me/+91987456321?text=${encodeURIComponent("Hello, I would like to enquire about your packaging machinery.")}`

  return (
    <section id="contact" className="py-32 bg-white">
      <div className="container mx-auto px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="bg-[#1e4b43] rounded-3xl p-12 md:p-20 text-center relative overflow-hidden"
        >
          {/* Subtle gradient glow inside the black box */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-white/5 rounded-full blur-[100px] pointer-events-none" />

          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-heading font-semibold text-white mb-6 tracking-tight">
              Ready to Upgrade Your Production?
            </h2>
            <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
              Connect with our experts today for a free consultation and find the perfect packaging machinery for your business.
            </p>
            <Button asChild size="lg" className="bg-white text-[#1e4b43] hover:bg-gray-100 rounded-full h-14 px-8 text-lg shadow-xl">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                <MessageCircle size={22} />
                <span>Chat with us on WhatsApp</span>
              </a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
