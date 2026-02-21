"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "What is vermiculite and why is it dangerous?",
      answer:
        "Vermiculite is a naturally occurring mineral often used as attic insulation, particularly in homes built before 1990. Much of the vermiculite mined in the U.S. came from Libby, Montana, where it was contaminated with asbestos. When disturbed, asbestos fibers can become airborne and pose serious health risks including mesothelioma and lung cancer.",
    },
    {
      question: "How do I know if I have vermiculite in my attic?",
      answer:
        "Vermiculite typically appears as small, lightweight, accordion-like granules that are silver, gold, or brown in color. If you see this material in your attic, do NOT disturb it. Contact Dudley Services for a professional assessment and free testing.",
    },
    {
      question: "What is the BEST System and how does it work?",
      answer:
        "The BEST (Bachelors Environmental Solutions Technology) Vacuum System is our proprietary removal technology featuring 99.97% HEPA filtration and complete negative pressure containment. This prevents any asbestos fibers from escaping during the removal process, ensuring complete safety.",
    },
    {
      question: "Is removal necessary if the vermiculite isn't disturbed?",
      answer:
        "While undisturbed vermiculite poses minimal risk, removal is recommended if you plan renovations, experience water damage, or want complete peace of mind. Many homeowners choose removal to eliminate the risk entirely and increase property value.",
    },
    {
      question: "Can I remove vermiculite myself?",
      answer:
        "No. DIY removal is extremely dangerous and illegal in Massachusetts. Improper removal can release asbestos fibers and contaminate your home. Only licensed, EPA-certified professionals should handle asbestos-containing materials.",
    },
    {
      question: "How much does removal cost?",
      answer:
        "Costs vary based on the amount of vermiculite and attic accessibility. We provide free estimates after professional assessment. Many homeowners qualify for Mass Save financing, which can cover costs at no upfront expense.",
    },
    {
      question: "Does Mass Save cover the full cost?",
      answer:
        "Mass Save offers various levels of assistance depending on your income, location, and eligibility. Many homeowners receive full or nearly full coverage. We help determine your eligibility and maximize available benefits.",
    },
    {
      question: "What happens after removal?",
      answer:
        "After removal, we conduct post-removal testing including barium sulfate testing to verify complete elimination. You'll receive detailed documentation, certifications, and a clearance report suitable for insurance claims or property resale.",
    },
    {
      question: "How long does the removal process take?",
      answer:
        "Most residential projects are completed in 1-3 days depending on the amount of material and attic size. We work efficiently while maintaining the highest safety standards.",
    },
    {
      question: "Will removal affect my home's value?",
      answer:
        "Removal typically increases property value and improves marketability. Having documented professional removal eliminates a major disclosure issue and liability concern for future buyers.",
    },
  ];

  return (
    <section id="faqs" className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold mb-4">
            COMMON QUESTIONS
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-navy-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-gray-600">
            Everything you need to know about vermiculite removal
          </p>
        </motion.div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow"
            >
              <button
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
                className="w-full px-6 py-4 text-left flex items-center justify-between bg-white hover:bg-gray-50 transition-colors"
              >
                <span className="font-semibold text-navy-900">
                  {faq.question}
                </span>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex-shrink-0 ml-4"
                >
                  <ChevronDown
                    size={20}
                    className="text-safety-600"
                  />
                </motion.div>
              </button>

              {/* Answer */}
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{
                  height: openIndex === index ? "auto" : 0,
                  opacity: openIndex === index ? 1 : 0,
                }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
                  <p className="text-gray-700 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <p className="text-gray-600 mb-4">
            Still have questions? Our specialists are ready to help.
          </p>
          <a
            href="#contact"
            className="inline-flex px-8 py-3 bg-gradient-to-r from-safety-500 to-safety-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl hover:from-safety-600 hover:to-safety-700 transition-all duration-200"
          >
            Contact Us Today
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQSection;
