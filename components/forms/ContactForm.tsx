"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, CheckCircle2 } from "lucide-react";
import { contactFormSchema, type ContactFormData } from "@/lib/contactSchema";

export default function ContactForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    mode: "onBlur",
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const payload = (await response.json()) as { error?: string };
        throw new Error(
          payload.error ?? "Unable to submit your request right now."
        );
      }

      setIsSubmitted(true);
      reset();
      setTimeout(() => setIsSubmitted(false), 5000);
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : "Unable to submit your request right now."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Left Column - Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold text-navy-900 mb-6">
              Get Your Free Estimate
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Contact Dudley Services today for a comprehensive assessment of
              your vermiculite or asbestos removal needs. Our specialists will
              provide a detailed estimate and discuss financing options.
            </p>

            <div className="space-y-6 mb-8">
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="flex items-start gap-4"
              >
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-safety-100">
                    <Phone size={20} className="text-safety-600" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-navy-900 mb-1">
                    Call Us
                  </h3>
                  <p className="text-gray-600">(617) 555-0123</p>
                  <p className="text-gray-600">Available 24/7</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex items-start gap-4"
              >
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-industrial-100">
                    <Mail size={20} className="text-industrial-700" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-navy-900 mb-1">
                    Email
                  </h3>
                  <p className="text-gray-600">info@dudleyservices.com</p>
                  <p className="text-gray-600">Response within 2 hours</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex items-start gap-4"
              >
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-blue-100">
                    <MapPin size={20} className="text-blue-600" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-navy-900 mb-1">
                    Service Area
                  </h3>
                  <p className="text-gray-600">All of Massachusetts</p>
                  <p className="text-gray-600">Free travel nationwide</p>
                </div>
              </motion.div>
            </div>

            {/* Info Box */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-industrial-50 border-l-4 border-industrial-500 rounded-lg p-4"
            >
              <h4 className="font-semibold text-navy-900 mb-2">
                Why Choose Dudley Services?
              </h4>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-industrial-600 flex-shrink-0" />
                  Licensed & insured since 1987
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-industrial-600 flex-shrink-0" />
                  Mass Save certified
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-industrial-600 flex-shrink-0" />
                  BEST System technology
                </li>
              </ul>
            </motion.div>
          </motion.div>

          {/* Right Column - Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-xl p-8 shadow-lg text-center min-h-96 flex items-center justify-center"
              >
                <div>
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="w-16 h-16 bg-industrial-100 rounded-full flex items-center justify-center mx-auto mb-4"
                  >
                    <CheckCircle2 size={32} className="text-industrial-600" />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-navy-900 mb-2">
                    Thank You!
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Your estimate request has been submitted. We&apos;ll contact you
                    within 2 hours.
                  </p>
                  <p className="text-sm text-gray-500">
                    One of our specialists will discuss your vermiculite or
                    asbestos removal options and provide a detailed quote.
                  </p>
                </div>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="bg-white rounded-xl p-8 shadow-lg"
              >
                <div className="space-y-6">
                  {/* Name Fields */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-navy-900 mb-2">
                        First Name
                      </label>
                      <input
                        {...register("firstName")}
                        type="text"
                        placeholder="John"
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-safety-500 focus:border-transparent transition-all"
                      />
                      {errors.firstName && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.firstName.message}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-navy-900 mb-2">
                        Last Name
                      </label>
                      <input
                        {...register("lastName")}
                        type="text"
                        placeholder="Doe"
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-safety-500 focus:border-transparent transition-all"
                      />
                      {errors.lastName && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.lastName.message}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Email and Phone */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-navy-900 mb-2">
                        Email
                      </label>
                      <input
                        {...register("email")}
                        type="email"
                        placeholder="john@example.com"
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-safety-500 focus:border-transparent transition-all"
                      />
                      {errors.email && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.email.message}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-navy-900 mb-2">
                        Phone
                      </label>
                      <input
                        {...register("phone")}
                        type="tel"
                        placeholder="(617) 555-0123"
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-safety-500 focus:border-transparent transition-all"
                      />
                      {errors.phone && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.phone.message}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Address */}
                  <div>
                    <label className="block text-sm font-medium text-navy-900 mb-2">
                      Street Address
                    </label>
                    <input
                      {...register("address")}
                      type="text"
                      placeholder="123 Main Street"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-safety-500 focus:border-transparent transition-all"
                    />
                    {errors.address && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.address.message}
                      </p>
                    )}
                  </div>

                  {/* City, State, ZIP */}
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-navy-900 mb-2">
                        City
                      </label>
                      <input
                        {...register("city")}
                        type="text"
                        placeholder="Boston"
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-safety-500 focus:border-transparent transition-all"
                      />
                      {errors.city && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.city.message}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-navy-900 mb-2">
                        State
                      </label>
                      <input
                        {...register("state")}
                        type="text"
                        placeholder="MA"
                        maxLength={2}
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-safety-500 focus:border-transparent transition-all uppercase"
                      />
                      {errors.state && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.state.message}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-navy-900 mb-2">
                        ZIP
                      </label>
                      <input
                        {...register("zip")}
                        type="text"
                        placeholder="02101"
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-safety-500 focus:border-transparent transition-all"
                      />
                      {errors.zip && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.zip.message}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Estimate Type */}
                  <div>
                    <label className="block text-sm font-medium text-navy-900 mb-2">
                      What are you looking to remove?
                    </label>
                    <select
                      {...register("estimateType")}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-safety-500 focus:border-transparent transition-all"
                    >
                      <option value="">Select an option</option>
                      <option value="vermiculite">Vermiculite</option>
                      <option value="asbestos">Asbestos</option>
                      <option value="both">Both</option>
                      <option value="uncertain">I&apos;m not sure</option>
                    </select>
                    {errors.estimateType && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.estimateType.message}
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-sm font-medium text-navy-900 mb-2">
                      Additional Details
                    </label>
                    <textarea
                      {...register("message")}
                      placeholder="Tell us about your situation..."
                      rows={4}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-safety-500 focus:border-transparent transition-all resize-none"
                    />
                    {errors.message && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.message.message}
                      </p>
                    )}
                  </div>

                  {/* Terms Agreement */}
                  <div className="flex items-start gap-3">
                    <input
                      {...register("agreeToTerms")}
                      type="checkbox"
                      className="w-4 h-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-safety-500 mt-1 cursor-pointer"
                    />
                    <label className="text-sm text-gray-600 flex-1">
                      I agree to the terms and conditions and privacy policy
                    </label>
                  </div>
                  {errors.agreeToTerms && (
                    <p className="text-red-500 text-sm">
                      {errors.agreeToTerms.message}
                    </p>
                  )}

                  {submitError && (
                    <p className="text-red-600 text-sm" role="alert">
                      {submitError}
                    </p>
                  )}

                  {/* Submit Button */}
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full px-6 py-3 bg-gradient-to-r from-safety-500 to-safety-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl hover:from-safety-600 hover:to-safety-700 transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? "Submitting..." : "Get Free Estimate"}
                  </motion.button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
