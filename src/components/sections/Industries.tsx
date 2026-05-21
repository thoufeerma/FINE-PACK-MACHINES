"use client"
import { motion } from "framer-motion"

export default function Industries() {
  const industries = [
    "Food & Beverage",
    "FMCG",
    "Pharmaceuticals",
    "Retail Packaging",
    "Industrial Goods",
    "Cosmetics"
  ]

  return (
    <section className="py-32 bg-white">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          <div className="w-full lg:w-1/3">
            <h2 className="text-4xl md:text-5xl font-heading font-semibold text-black mb-6 tracking-tight">Industries We Serve</h2>
            <p className="text-xl text-gray-500 mb-8 text-balance">
              Versatile packaging machinery engineered to meet the strict demands of diverse sectors.
            </p>
          </div>

          <div className="w-full lg:w-2/3">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {industries.map((industry, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className="bg-[#f5f5f7] rounded-2xl p-6 text-center flex items-center justify-center h-32 hover:bg-gray-100 transition-colors"
                >
                  <span className="font-medium text-black">{industry}</span>
                </motion.div>
              ))}
            </div>
          </div>
          
        </div>
      </div>
    </section>
  )
}
