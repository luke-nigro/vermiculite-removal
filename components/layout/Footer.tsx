"use client";

import Link from "next/link";
import Image from "next/image";
import { Facebook, Linkedin, Twitter, Mail, Phone, MapPin } from "lucide-react";
import { motion } from "framer-motion";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    {
      title: "Company",
      links: [
        { label: "About Us", href: "#" },
        { label: "Services", href: "#services" },
        { label: "Blog", href: "#" },
        { label: "Careers", href: "#" },
      ],
    },
    {
      title: "Resources",
      links: [
        { label: "Vermiculite Guide", href: "#" },
        { label: "Mass Save Info", href: "#mass-save" },
        { label: "FAQs", href: "#faqs" },
        { label: "Testimonials", href: "#" },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Privacy Policy", href: "#" },
        { label: "Terms of Service", href: "#" },
        { label: "Contact", href: "#contact" },
        { label: "Certifications", href: "#" },
      ],
    },
  ];

  const socialLinks = [
    {
      icon: Facebook,
      href: "https://facebook.com/dudleyservices",
      label: "Facebook",
    },
    {
      icon: Twitter,
      href: "https://twitter.com/dudleyservices",
      label: "Twitter",
    },
    {
      icon: Linkedin,
      href: "https://linkedin.com/company/dudley-services",
      label: "LinkedIn",
    },
  ];

  return (
    <footer className="bg-navy-900 text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Top Section */}
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Image 
                src="/dudley-logo.svg" 
                alt="Dudley Services" 
                width={120}
                height={60}
                className="h-14 w-auto"
              />
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Expert vermiculite and asbestos removal since 1987. Serving
              Massachusetts with certified professionals.
            </p>
          </motion.div>

          {/* Links Groups */}
          {footerLinks.map((group, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: (idx + 1) * 0.1 }}
            >
              <h3 className="font-semibold mb-4 text-white">{group.title}</h3>
              <ul className="space-y-2">
                {group.links.map((link, lidx) => (
                  <li key={lidx}>
                    <Link
                      href={link.href}
                      className="text-gray-400 hover:text-safety-400 transition-colors text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 py-8" />

        {/* Bottom Section */}
        <div className="grid md:grid-cols-3 gap-8">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            <h3 className="font-semibold text-white">Contact</h3>
            <a
              href="tel:6175550123"
              className="flex items-center gap-3 text-gray-400 hover:text-safety-400 transition-colors"
            >
              <Phone size={16} />
              <span className="text-sm">(617) 555-0123</span>
            </a>
            <a
              href="mailto:info@dudleyservices.com"
              className="flex items-center gap-3 text-gray-400 hover:text-safety-400 transition-colors"
            >
              <Mail size={16} />
              <span className="text-sm">info@dudleyservices.com</span>
            </a>
            <div className="flex items-start gap-3 text-gray-400">
              <MapPin size={16} className="mt-1 flex-shrink-0" />
              <span className="text-sm">Serving all of Massachusetts</span>
            </div>
          </motion.div>

          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-4"
          >
            <h3 className="font-semibold text-white">Certifications</h3>
            <div className="space-y-2 text-sm text-gray-400">
              <p>✓ EPA Certified</p>
              <p>✓ OSHA Compliant</p>
              <p>✓ Mass Save Approved</p>
              <p>✓ Licensed & Insured</p>
            </div>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-4"
          >
            <h3 className="font-semibold text-white">Follow Us</h3>
            <div className="flex items-center gap-4">
              {socialLinks.map((social, idx) => {
                const Icon = social.icon;
                return (
                  <a
                    key={idx}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-gray-800 hover:bg-safety-600 rounded-full flex items-center justify-center transition-colors"
                    aria-label={social.label}
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>
            &copy; {currentYear} Dudley Services Inc. All rights reserved. |
            Licensed & Insured
          </p>
        </div>
      </div>

      {/* Trust Banner */}
      <div className="bg-navy-950 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-gray-400 text-sm">
            <strong className="text-safety-400">Disclaimer:</strong> This website
            provides general information about vermiculite and asbestos removal.
            For professional guidance specific to your situation, please contact
            our specialists directly.
          </p>
        </div>
      </div>
    </footer>
  );
}
