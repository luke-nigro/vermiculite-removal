"use client";

import { motion } from "framer-motion";
import {
  DollarSign,
  CheckCircle2,
  Users,
  TrendingDown,
  Award,
} from "lucide-react";
import Link from "next/link";

export default function MassSave() {
  const benefits = [
    {
      icon: DollarSign,
      title: "Turnkey Solutions",
      description:
        "Complete project financing and management. We handle everything from assessment to completion.",
      color: "from-safety-500 to-safety-600",
    },
    {
      icon: TrendingDown,
      title: "No Upfront Costs",
      description:
        "Zero-interest financing available. Pay only for the service with flexible payment terms.",
      color: "from-industrial-600 to-industrial-700",
    },
    {
      icon: Users,
      title: "Equity Community Priority",
      description:
        "Additional assistance available for designated equity communities. Reduced rates and expedited service.",
      color: "from-navy-600 to-navy-700",
    },
    {
      icon: Award,
      title: "Mass Save Certified",
      description:
        "Fully certified and approved by Mass Save. All work meets or exceeds program standards.",
      color: "from-orange-500 to-orange-600",
    },
  ];

  const gradients: Record<string, string> = {
    "from-safety-500 to-safety-600":
      "linear-gradient(135deg, #f9951f 0%, #d4710f 100%)",
    "from-industrial-600 to-industrial-700":
      "linear-gradient(135deg, #16a34a 0%, #15803d 100%)",
    "from-navy-600 to-navy-700":
      "linear-gradient(135deg, #4a6fa8 0%, #375588 100%)",
    "from-orange-500 to-orange-600":
      "linear-gradient(135deg, #f97316 0%, #ea580c 100%)",
  };

  const eligibility = [
    "Single & multi-family homes in Massachusetts",
    "Residential properties with vermiculite or asbestos",
    "Participants in Mass Save weatherization program",
    "Income-eligible households (varies by program)",
  ];

  return (
    <section id="mass-save" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-industrial-100 text-industrial-700 rounded-full text-sm font-semibold mb-4">
            FINANCING AVAILABLE
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-navy-900 mb-4">
            Mass Save Program
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Get your vermiculite and asbestos removed through Mass Save&apos;s
            turnkey solutions program with flexible financing and no upfront
            costs.
          </p>
        </motion.div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {benefits.map((benefit, idx) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ translateY: -8 }}
                className="bg-gray-50 p-6 rounded-xl hover:shadow-lg transition-shadow"
              >
                <div
                  style={{ background: gradients[benefit.color] }}
                  className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
                >
                  <Icon size={24} className="text-white" />
                </div>
                <h3 className="font-bold text-navy-900 mb-2">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {benefit.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Two Column Layout */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          {/* Left Column - Eligibility */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold text-navy-900 mb-6">
              Who&apos;s Eligible?
            </h3>
            <div className="space-y-4">
              {eligibility.map((item, idx) => (
                <div key={idx} className="flex items-start gap-4">
                  <CheckCircle2 size={20} className="text-safety-600 flex-shrink-0 mt-1" />
                  <p className="text-gray-700">{item}</p>
                </div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8 p-4 bg-industrial-50 border-l-4 border-industrial-500 rounded"
            >
              <p className="text-sm text-gray-700">
                <strong>Designated Equity Communities:</strong> If you reside in
                an eligible equity community, you may qualify for additional
                assistance and expedited service.
              </p>
            </motion.div>
          </motion.div>

          {/* Right Column - How It Works */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold text-navy-900 mb-6">
              How Mass Save Works
            </h3>
            <div className="space-y-5">
              {[
                {
                  number: "1",
                  title: "Free Assessment",
                  desc: "We evaluate your property and verify Mass Save eligibility",
                },
                {
                  number: "2",
                  title: "Program Enrollment",
                  desc: "Complete Mass Save application with our assistance",
                },
                {
                  number: "3",
                  title: "Project Management",
                  desc: "We handle all coordination, financing, and scheduling",
                },
                {
                  number: "4",
                  title: "Safe Removal",
                  desc: "Complete removal using BEST System technology",
                },
                {
                  number: "5",
                  title: "Verification & Payment",
                  desc: "Final inspection and Mass Save processes payment",
                },
              ].map((step, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-safety-500 to-safety-600 rounded-full flex items-center justify-center text-white font-bold">
                    {step.number}
                  </div>
                  <div>
                    <h4 className="font-semibold text-navy-900">
                      {step.title}
                    </h4>
                    <p className="text-gray-600 text-sm">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-r from-industrial-600 to-industrial-700 rounded-2xl p-8 md:p-12 text-white text-center"
        >
          <h3 className="text-3xl font-bold mb-4">
            Ready to Get Started with Mass Save?
          </h3>
          <p className="text-lg text-gray-100 mb-6 max-w-2xl mx-auto">
            Let our Mass Save-certified specialists help you access financing
            for your vermiculite removal.
          </p>
          <Link
            href="#contact"
            className="inline-flex items-center px-8 py-3.5 bg-white text-industrial-700 font-semibold rounded-lg hover:bg-gray-100 transition-colors duration-200"
          >
            Get Free Mass Save Assessment
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
