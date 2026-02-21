"use client";

import { motion } from "framer-motion";
import {
  Wind,
  Zap,
  Shield,
  Droplets,
  AlertCircle,
  TrendingUp,
} from "lucide-react";

export default function BestSystem() {
  const features = [
    {
      icon: Wind,
      title: "Advanced Filtration",
      description:
        "Our BEST Vacuum System features 99.97% HEPA filtration, capturing particles as small as 0.3 microns.",
      color: "from-safety-500 to-safety-600",
    },
    {
      icon: Zap,
      title: "Containment Protocol",
      description:
        "Complete negative pressure containment ensures zero contamination escape during removal operations.",
      color: "from-safety-400 to-safety-500",
    },
    {
      icon: Shield,
      title: "Safety Certified",
      description:
        "EPA, OSHA, and MASS SAVE certified. Full compliance with all federal and state regulations.",
      color: "from-industrial-600 to-industrial-700",
    },
    {
      icon: Droplets,
      title: "Controlled Removal",
      description:
        "Specialized misting prevents fiber release. Every particle is captured and safely disposed.",
      color: "from-navy-600 to-navy-700",
    },
  ];

  const process = [
    {
      number: "01",
      title: "Assessment",
      description: "Professional inspection and testing of attic materials",
    },
    {
      number: "02",
      title: "Containment",
      description: "Full negative pressure containment setup",
    },
    {
      number: "03",
      title: "Removal",
      description: "Safe extraction using BEST System technology",
    },
    {
      number: "04",
      title: "Verification",
      description: "Post-removal testing and certification",
    },
  ];

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-safety-100 text-safety-700 rounded-full text-sm font-semibold mb-4">
            PROPRIETARY TECHNOLOGY
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-navy-900 mb-4">
            The BEST Vacuum System
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Industry-leading vermiculite and asbestos removal technology with
            99.97% HEPA filtration and complete containment protocols.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            const gradients: Record<string, string> = {
              "from-safety-500 to-safety-600": "linear-gradient(135deg, #f9951f 0%, #d4710f 100%)",
              "from-safety-400 to-safety-500": "linear-gradient(135deg, #faa943 0%, #f9951f 100%)",
              "from-industrial-600 to-industrial-700": "linear-gradient(135deg, #16a34a 0%, #15803d 100%)",
              "from-navy-600 to-navy-700": "linear-gradient(135deg, #4a6fa8 0%, #375588 100%)",
            };
            return (
              <motion.div
                key={idx}
                variants={item}
                whileHover={{ translateY: -8 }}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow"
              >
                <div
                  style={{ background: gradients[feature.color] }}
                  className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
                >
                  <Icon size={24} className="text-white" />
                </div>
                <h3 className="font-bold text-navy-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Process Timeline */}
        <div className="mb-16">
          <motion.h3
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-2xl font-bold text-navy-900 mb-8 text-center"
          >
            Our Removal Process
          </motion.h3>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid md:grid-cols-4 gap-6"
          >
            {process.map((step, idx) => (
              <motion.div key={idx} variants={item} className="relative">
                <div className="bg-white p-6 rounded-lg shadow-md text-center h-full flex flex-col justify-between">
                  <div>
                    <div className="text-4xl font-bold text-safety-500 mb-2">
                      {step.number}
                    </div>
                    <h4 className="font-bold text-navy-900 mb-2">
                      {step.title}
                    </h4>
                    <p className="text-gray-600 text-sm">{step.description}</p>
                  </div>
                </div>

                {/* Connector Line */}
                {idx < process.length - 1 && (
                  <div className="hidden md:block absolute top-1/3 left-full w-6 h-0.5 bg-gradient-to-r from-safety-500 to-transparent" />
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Why BEST System */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-r from-navy-900 to-navy-800 rounded-2xl p-8 md:p-12 text-white"
        >
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <div className="flex items-start gap-4">
                <AlertCircle size={32} className="text-safety-400 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-xl mb-2">Why Choose BEST?</h4>
                  <p className="text-gray-300">
                    Our proprietary system is the only vacuum technology
                    specifically engineered for vermiculite and asbestos
                    removal. Certified, tested, and proven effective.
                  </p>
                </div>
              </div>
            </div>
            <div>
              <div className="flex items-start gap-4">
                <TrendingUp size={32} className="text-industrial-400 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-xl mb-2">Proven Results</h4>
                  <p className="text-gray-300">
                    5,000+ homes safely treated. Post-removal testing confirms
                    100% material elimination with zero fiber count.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
