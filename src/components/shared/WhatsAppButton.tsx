"use client"

import { MessageCircle } from "lucide-react"
import { motion } from "framer-motion"

export default function WhatsAppButton({ 
  productName, 
  className 
}: { 
  productName?: string;
  className?: string;
}) {
  const phoneNumber = "+91987456321"
  const message = productName 
    ? `Hello, I am enquiring about ${productName} from FINE PACK MACHINES AND MATERIALS.`
    : "Hello, I would like to know more about FINE PACK MACHINES AND MATERIALS."
    
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ${className}`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 1 }}
    >
      <MessageCircle size={28} />
    </motion.a>
  )
}
