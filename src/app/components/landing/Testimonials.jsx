    'use client';

import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    quote:
      "AutomatePro reduced our processing time by 75% and eliminated manual errors. The ROI was clear within the first month.",
    name: "Sarah Johnson",
    role: "VP of Operations",
    company: "TechCorp Inc.",
  },
  {
    quote:
      "The AI-powered insights helped us identify bottlenecks we didn't even know existed. Game-changing platform.",
    name: "Michael Chen",
    role: "CTO",
    company: "FinanceFlow",
  },
  {
    quote:
      "Implementation was seamless, and the support team was incredible. Our staff adapted to the system in days, not weeks.",
    name: "Emily Rodriguez",
    role: "Director of IT",
    company: "HealthFirst",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

export default function Testimonials() {
  return (
    <section className="py-20 md:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-normal text-gray-900 mb-4">
            Trusted by Leading Companies
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join thousands of businesses transforming their operations with AI
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20"
        >
          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group relative bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300"
            >
              {/* Quote Icon */}
              <Quote
                size={40}
                className="absolute top-6 right-6 text-blue-100 group-hover:text-primary/20 transition-colors duration-300"
                fill="currentColor"
                strokeWidth={0}
              />

              {/* Stars */}
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={20}
                    className="text-blue-500 fill-blue-500"
                  />
                ))}
                <span className="ml-3 text-2xl text-gray-300 font-light">99</span>
              </div>

              {/* Quote */}
              <p className="text-gray-700 mb-6 leading-relaxed italic">
                "{item.quote}"
              </p>

              {/* Author */}
              <div className="mt-auto">
                <p className="font-semibold text-gray-900">{item.name}</p>
                <p className="text-sm text-gray-600">
                  {item.role}
                  <br />
                  <span className="text-primary font-medium">{item.company}</span>
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Trusted Logos */}
        <div className="text-center">
          <p className="text-lg text-gray-500 mb-8">Trusted by industry leaders</p>
          <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-8 opacity-70">
            {["ACME CORP", "TECHFLOW", "INNOVATE", "NEXGEN"].map((logo) => (
              <span
                key={logo}
                className="text-2xl font-bold text-gray-700 tracking-wider"
              >
                {logo}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}