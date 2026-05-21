"use client"
import { motion } from "framer-motion"

export default function About() {
  return (
    <section id="about" className="py-32 bg-white">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="text-4xl md:text-5xl font-heading font-semibold text-black mb-8 tracking-tight">
              Engineering the Future of Packaging.
            </h2>
            <div className="space-y-6 text-lg text-gray-500 leading-relaxed">
              <p>
                At Fine Pack Machines and Materials, we believe that packaging is more than just containment—it&apos;s the critical final step in your product&apos;s journey. We supply state-of-the-art packaging machinery designed to elevate your operational efficiency.
              </p>
              <p>
                From food and beverage to pharmaceutical and heavy industrial applications, our solutions are built to withstand the rigors of modern manufacturing while delivering uncompromising quality and reliability.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-2 gap-6"
          >
            <div className="apple-card p-8 bg-[#f5f5f7]">
              <div className="text-4xl font-heading font-bold text-black mb-2">15+</div>
              <div className="text-sm text-gray-500 font-medium">Years of Innovation</div>
            </div>
            <div className="apple-card p-8 bg-[#f5f5f7]">
              <div className="text-4xl font-heading font-bold text-black mb-2">500+</div>
              <div className="text-sm text-gray-500 font-medium">Installations</div>
            </div>
            <div className="apple-card p-8 bg-[#f5f5f7]">
              <div className="text-4xl font-heading font-bold text-black mb-2">24/7</div>
              <div className="text-sm text-gray-500 font-medium">Support Network</div>
            </div>
            <div className="apple-card p-8 bg-[#f5f5f7]">
              <div className="text-4xl font-heading font-bold text-black mb-2">100%</div>
              <div className="text-sm text-gray-500 font-medium">Quality Guaranteed</div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
