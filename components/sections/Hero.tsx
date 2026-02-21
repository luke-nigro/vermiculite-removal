"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <section className="pt-32 pb-20 bg-gradient-to-b from-blue-50 via-blue-50 to-white overflow-hidden" style={{ backgroundColor: '#EBF6FF' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          {/* Left Column - Text Content */}
          <div className="space-y-6">
            <motion.div variants={item}>
              <span className="inline-block px-4 py-1.5 bg-safety-100 text-safety-700 rounded-full text-sm font-semibold">
                ✓ Licensed & Insured Since 1987
              </span>
            </motion.div>

            <motion.h1
              variants={item}
              className="text-5xl md:text-6xl font-bold text-navy-900 leading-tight"
            >
              Expert Vermiculite & Asbestos{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-safety-600 to-safety-500">
                Removal
              </span>
            </motion.h1>

            <motion.p
              variants={item}
              className="text-lg text-gray-600 max-w-lg leading-relaxed"
            >
              Trusted by thousands of Massachusetts homeowners. Safe, certified
              removal with guaranteed results using our proprietary BEST Vacuum
              System technology.
            </motion.p>

            {/* Key Benefits */}
            <motion.div variants={item} className="space-y-3 pt-4">
              {[
                "Fully licensed and EPA-compliant",
                "Mass Save program eligible",
                "Free professional assessment",
              ].map((benefit, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <CheckCircle2 size={20} className="text-safety-600 flex-shrink-0" />
                  <span className="text-gray-700">{benefit}</span>
                </div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              variants={item}
              className="flex flex-col sm:flex-row gap-4 pt-6"
            >
              <Link
                href="#contact"
                className="inline-flex items-center justify-center px-8 py-3.5 bg-gradient-to-r from-safety-500 to-safety-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl hover:from-safety-600 hover:to-safety-700 transition-all duration-200 group"
              >
                Get Free Estimate
                <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="#services"
                className="inline-flex items-center justify-center px-8 py-3.5 border-2 border-navy-900 text-navy-900 font-semibold rounded-lg hover:bg-navy-50 transition-colors duration-200"
              >
                Learn More
              </Link>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div
              variants={item}
              className="flex items-center gap-6 pt-8 border-t border-gray-200 text-sm text-gray-600"
            >
              <div>
                <p className="font-semibold text-navy-900">5000+</p>
                <p>Homes Treated</p>
              </div>
              <div>
                <p className="font-semibold text-navy-900">100%</p>
                <p>Satisfaction</p>
              </div>
              <div>
                <p className="font-semibold text-navy-900">24/7</p>
                <p>Support</p>
              </div>
            </motion.div>
          </div>

          {/* Right Column - Hero Image */}
          <motion.div
            variants={item}
            className="relative flex justify-center"
          >
            <Image
              src="/hero-image.svg"
              alt="Professional vermiculite and asbestos removal illustration"
              width={500}
              height={400}
              className="w-full h-auto"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
