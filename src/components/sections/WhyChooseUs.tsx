"use client"
import { motion } from "framer-motion"
import { Shield, Zap, Wrench, Clock } from "lucide-react"

export default function WhyChooseUs() {
  const features = [
    {
      icon: <Zap size={24} className="text-black" />,
      title: "High Performance",
      description: "Optimized for maximum throughput with minimal energy consumption."
    },
    {
      icon: <Shield size={24} className="text-black" />,
      title: "Robust Build Quality",
      description: "Constructed with premium industrial-grade materials for longevity."
    },
    {
      icon: <Wrench size={24} className="text-black" />,
      title: "Low Maintenance",
      description: "Designed for easy servicing and reduced downtime."
    },
    {
      icon: <Clock size={24} className="text-black" />,
      title: "Rapid Deployment",
      description: "Quick setup and integration into your existing production lines."
    }
  ]

  return (
    <section id="why-choose-us" className="py-32 bg-[#f5f5f7]">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="mb-16 text-center max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-heading font-semibold text-black mb-6 tracking-tight">The Fine Pack Advantage</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white p-8 rounded-3xl border border-[#d2d2d7]/30 transition-transform duration-500 hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-full bg-[#f5f5f7] flex items-center justify-center mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-heading font-semibold text-black mb-3">{feature.title}</h3>
              <p className="text-gray-500 leading-relaxed text-sm">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
