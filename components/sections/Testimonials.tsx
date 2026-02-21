"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

export default function Testimonials() {
  const reviews = [
    {
      name: "Robert & Margaret Chen",
      location: "Newton, MA",
      rating: 5,
      text: "Dudley Services was absolutely professional from start to finish. They explained everything clearly, worked efficiently, and left our attic spotless. The peace of mind knowing our home is safe is priceless.",
      initials: "RC",
      color: "from-safety-500 to-safety-600",
    },
    {
      name: "Jennifer Matthews",
      location: "Wellesley, MA",
      rating: 5,
      text: "I was nervous about the asbestos removal, but Dudley Services made the whole process easy. Their expertise and attention to detail were impressive. Highly recommended to anyone dealing with this issue.",
      initials: "JM",
      color: "from-industrial-600 to-industrial-700",
    },
    {
      name: "David & Susan Fitzgerald",
      location: "Boston, MA",
      rating: 5,
      text: "The Mass Save program helped us get the work done affordably. Dudley Services handled all the paperwork and coordination. Best decision we made for our home's health and safety.",
      initials: "DF",
      color: "from-navy-600 to-navy-700",
    },
    {
      name: "Thomas O'Brien",
      location: "Cambridge, MA",
      rating: 5,
      text: "As a real estate agent, I recommend Dudley Services to all my clients with vermiculite issues. They're reliable, professional, and their documentation is perfect for closing disclosures.",
      initials: "TO",
      color: "from-safety-400 to-safety-500",
    },
    {
      name: "Lisa Anderson",
      location: "Brookline, MA",
      rating: 5,
      text: "The BEST System technology really works. No dust, no mess, and the verification testing gave me complete confidence that our home is clean. Worth every penny.",
      initials: "LA",
      color: "from-industrial-500 to-industrial-600",
    },
    {
      name: "Michael Torres",
      location: "Arlington, MA",
      rating: 5,
      text: "Professional, punctual, and thorough. Dudley Services exceeded my expectations in every way. The before and after testing reports were incredibly detailed and reassuring.",
      initials: "MT",
      color: "from-navy-700 to-navy-800",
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
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-yellow-100 text-yellow-700 rounded-full text-sm font-semibold mb-4">
            TRUSTED BY HOMEOWNERS
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-navy-900 mb-4">
            What Our Customers Say
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Real testimonials from Massachusetts homeowners who&apos;ve experienced
            the Dudley Services difference.
          </p>
        </motion.div>

        {/* Reviews Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
        >
          {reviews.map((review, idx) => (
            <motion.div
              key={idx}
              variants={item}
              whileHover={{ translateY: -8 }}
              className="bg-gray-50 rounded-xl p-6 shadow-md hover:shadow-lg transition-all group"
            >
              {/* Quote Icon */}
              <div className="mb-4">
                <Quote
                  size={28}
                  className="text-safety-300 group-hover:text-safety-400 transition-colors"
                />
              </div>

              {/* Rating */}
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className="fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-gray-700 text-sm leading-relaxed mb-6">
                &ldquo;{review.text}&rdquo;
              </p>

              {/* Author */}
              <div className="border-t border-gray-200 pt-4 flex items-center gap-3">
                <div
                  style={{
                    background: review.color === "from-safety-500 to-safety-600" ? "linear-gradient(135deg, #f9951f 0%, #d4710f 100%)" :
                               review.color === "from-industrial-600 to-industrial-700" ? "linear-gradient(135deg, #16a34a 0%, #15803d 100%)" :
                               review.color === "from-navy-600 to-navy-700" ? "linear-gradient(135deg, #4a6fa8 0%, #375588 100%)" :
                               review.color === "from-safety-400 to-safety-500" ? "linear-gradient(135deg, #faa943 0%, #f9951f 100%)" :
                               review.color === "from-industrial-500 to-industrial-600" ? "linear-gradient(135deg, #22c55e 0%, #16a34a 100%)" :
                               "linear-gradient(135deg, #375588 0%, #2a3f67 100%)"
                  }}
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
                >
                  {review.initials}
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-navy-900 text-sm">
                    {review.name}
                  </p>
                  <p className="text-gray-600 text-xs">{review.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-r from-navy-900 to-navy-800 rounded-2xl p-8 md:p-12"
        >
          <div className="grid md:grid-cols-3 gap-8 text-white text-center">
            <div>
              <div className="text-4xl md:text-5xl font-bold text-safety-400 mb-2">
                5,000+
              </div>
              <p className="text-lg text-gray-300">Homes Treated</p>
              <p className="text-sm text-gray-400 mt-1">
                Across Massachusetts since 1987
              </p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-industrial-400 mb-2">
                100%
              </div>
              <p className="text-lg text-gray-300">Satisfaction Rate</p>
              <p className="text-sm text-gray-400 mt-1">
                Guaranteed quality and results
              </p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-blue-400 mb-2">
                4.9★
              </div>
              <p className="text-lg text-gray-300">Average Rating</p>
              <p className="text-sm text-gray-400 mt-1">
                Based on verified customer reviews
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
