"use client";

import { motion } from "framer-motion";
import { Shield, CheckCircle2, TestTube, Scroll, Lock, Award } from "lucide-react";

export default function TrustCenter() {
  const trustItems = [
    {
      icon: Shield,
      title: "ZAI Trust Claim Process",
      description:
        "Our streamlined ZAI Trust claim process handles all documentation and submissions, ensuring you receive maximum compensation for eligible claims.",
      details: [
        "Expert documentation preparation",
        "Complete claim submission support",
        "Consistent claim approval tracking",
      ],
      color: "from-safety-500 to-safety-600",
    },
    {
      icon: TestTube,
      title: "Barium Testing & Verification",
      description:
        "Post-removal barium sulfate testing confirms complete material elimination with zero trace contamination.",
      details: [
        "Laboratory-certified testing",
        "Detailed verification reports",
        "Compliance documentation provided",
      ],
      color: "from-industrial-600 to-industrial-700",
    },
    {
      icon: Scroll,
      title: "Full Documentation",
      description:
        "Every project includes comprehensive documentation for insurance claims, property records, and resale purposes.",
      details: [
        "Before & after testing reports",
        "Removal certifications",
        "Disposal records",
      ],
      color: "from-navy-600 to-navy-700",
    },
  ];

  const certifications = [
    {
      icon: Award,
      label: "EPA Certified",
    },
    {
      icon: CheckCircle2,
      label: "OSHA Compliant",
    },
    {
      icon: Lock,
      label: "Mass Save Approved",
    },
  ];

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  const itemVariant = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold mb-4">
            YOUR PEACE OF MIND
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-navy-900 mb-4">
            Trust Center
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Complete transparency, professional certifications, and comprehensive
            documentation for every project.
          </p>
        </motion.div>

        {/* Trust Items Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-3 gap-8 mb-16"
        >
          {trustItems.map((trustItem, idx) => {
            const Icon = trustItem.icon;
            return (
              <motion.div
                key={idx}
                variants={itemVariant}
                whileHover={{ translateY: -8 }}
                className="bg-white rounded-xl p-8 shadow-md hover:shadow-lg transition-all"
              >
                <div
                  style={{
                    background: trustItem.color === "from-safety-500 to-safety-600" ? "linear-gradient(135deg, #f9951f 0%, #d4710f 100%)" :
                               trustItem.color === "from-industrial-600 to-industrial-700" ? "linear-gradient(135deg, #16a34a 0%, #15803d 100%)" :
                               "linear-gradient(135deg, #4a6fa8 0%, #375588 100%)"
                  }}
                  className="w-14 h-14 rounded-lg flex items-center justify-center mb-6"
                >
                  <Icon size={28} className="text-white" />
                </div>

                <h3 className="text-xl font-bold text-navy-900 mb-3">
                  {trustItem.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  {trustItem.description}
                </p>

                <div className="space-y-3">
                  {trustItem.details.map((detail, didx) => (
                    <div key={didx} className="flex items-start gap-3">
                      <CheckCircle2 size={16} className="text-safety-600 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-700">{detail}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Certifications Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-r from-navy-900 to-navy-800 rounded-2xl p-8 md:p-12 text-white mb-16"
        >
          <h3 className="text-2xl font-bold mb-8 text-center">
            Industry Certifications & Compliance
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {certifications.map((cert, idx) => {
              const Icon = cert.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="flex flex-col items-center text-center"
                >
                  <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mb-4 border border-white/20">
                    <Icon size={32} className="text-safety-400" />
                  </div>
                  <p className="font-semibold text-lg">{cert.label}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Why It Matters */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="grid md:grid-cols-2 gap-12"
        >
          <div>
            <h3 className="text-2xl font-bold text-navy-900 mb-6">
              Complete Transparency
            </h3>
            <div className="space-y-4">
              <p className="text-gray-700">
                You deserve to know exactly what&apos;s being removed from your
                home and how it&apos;s being handled. Our detailed documentation ensures
                you have all the records needed for:
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="text-safety-600 flex-shrink-0" />
                  <span className="text-gray-700">Insurance claims</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="text-safety-600 flex-shrink-0" />
                  <span className="text-gray-700">Home inspections</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="text-safety-600 flex-shrink-0" />
                  <span className="text-gray-700">Property resale</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="text-safety-600 flex-shrink-0" />
                  <span className="text-gray-700">Legal documentation</span>
                </li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-navy-900 mb-6">
              Expert Support Throughout
            </h3>
            <div className="space-y-4">
              <p className="text-gray-700">
                Our specialists guide you through every step of the process:
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="text-safety-600 flex-shrink-0" />
                  <span className="text-gray-700">
                    Pre-removal assessment and testing
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="text-safety-600 flex-shrink-0" />
                  <span className="text-gray-700">
                    During-removal containment verification
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="text-safety-600 flex-shrink-0" />
                  <span className="text-gray-700">
                    Post-removal testing and clearance
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="text-safety-600 flex-shrink-0" />
                  <span className="text-gray-700">
                    Ongoing support and claim assistance
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
