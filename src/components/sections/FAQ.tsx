"use client"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Plus, Minus } from "lucide-react"

export default function FAQ() {
  const faqs = [
    {
      q: "Do you provide installation and training?",
      a: "Yes, our technical team provides complete on-site installation and comprehensive training for your operators to ensure smooth operation."
    },
    {
      q: "What is the warranty period on your machines?",
      a: "All our standard packaging machinery comes with a 1-year comprehensive warranty covering manufacturing defects and critical components."
    },
    {
      q: "Can the machines be customized for specific products?",
      a: "Absolutely. We can adapt sealing mechanisms, conveyor speeds, and dimensions based on your specific product and pouch requirements."
    },
    {
      q: "Do you supply spare parts?",
      a: "Yes, we maintain a complete inventory of spare parts for all our models, ensuring minimal downtime for your production line."
    }
  ]

  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="py-32 bg-[#f5f5f7]">
      <div className="container mx-auto px-6 max-w-3xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-semibold text-black mb-6 tracking-tight">Common Questions</h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className="bg-white rounded-2xl overflow-hidden border border-[#d2d2d7]/30"
            >
              <button
                className="w-full px-8 py-6 text-left flex justify-between items-center focus:outline-none"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-heading font-medium text-lg text-black">{faq.q}</span>
                <span className="text-gray-400 shrink-0 ml-4">
                  {openIndex === index ? <Minus size={20} /> : <Plus size={20} />}
                </span>
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="px-8 pb-6 text-gray-500 leading-relaxed">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
