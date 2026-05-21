"use client"
import { motion } from "framer-motion"

export default function Timeline() {
  const steps = [
    { title: "Enquiry", desc: "Share your packaging requirements." },
    { title: "Consultation", desc: "Our experts recommend the optimal machine." },
    { title: "Order", desc: "Secure your order with transparent terms." },
    { title: "Delivery", desc: "Swift dispatch and professional installation." },
    { title: "Support", desc: "Ongoing maintenance and technical assistance." }
  ]

  return (
    <section className="py-32 bg-[#f5f5f7]">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-20 max-w-2xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-heading font-semibold text-black mb-6 tracking-tight">Our Process</h2>
          <p className="text-xl text-gray-500">From initial contact to lifetime support.</p>
        </div>

        <div className="relative">
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-[#d2d2d7] -translate-y-1/2 hidden md:block" />
          
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative z-10 text-center flex flex-col items-center"
              >
                <div className="w-12 h-12 rounded-full bg-[#03bf49] text-white flex items-center justify-center font-heading font-bold text-lg mb-6 ring-8 ring-[#f5f5f7]">
                  {index + 1}
                </div>
                <h3 className="text-xl font-heading font-semibold text-black mb-2">{step.title}</h3>
                <p className="text-gray-500 text-sm max-w-[200px]">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
