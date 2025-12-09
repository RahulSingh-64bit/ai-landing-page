"use client";

import { motion } from "framer-motion";
import { CalendarDays, ArrowRight } from "lucide-react";

const timeSlots = [
  { date: "December 11, 2024", time: "2:00 PM - 2:30 PM EST" },
  { date: "December 12, 2024", time: "2:00 PM - 2:30 PM EST" },
  { date: "December 13, 2024", time: "2:00 PM - 2:30 PM EST" },
];

export default function BookDemo() {
  return (
    <section className="py-20 md:py-32 bg-linear-to-b from-white to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left: Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            {/* Badge */}
            <span className="inline-flex items-center gap-2 bg-blue-50 text-primary text-sm font-medium px-4 py-2 rounded-full mb-6">
              <CalendarDays size={18} />
              Book Your Demo
            </span>

            <h2 className="text-4xl md:text-5xl font-normal text-gray-900 mb-6">
              Get Your Personalized AI Demo
            </h2>
            <p className="text-xl text-gray-600 mb-10 max-w-lg">
              See how AI automation can transform your workflows in just 30
              minutes.
            </p>

           
            {/* Form Fields */}
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm text-gray-700">First Name</label>
                  <input
                    type="text"
                    placeholder="John"
                    defaultValue="John"
                    className="w-full px-5 py-4 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-primary focus:ring-4 ring-blue-100 transition-all"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm text-gray-700">Last Name</label>
                  <input
                    type="text"
                    placeholder="Doe"
                    defaultValue="Doe"
                    className="w-full px-5 py-4 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-primary focus:ring-4 ring-blue-100 transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm text-gray-700">Work Email</label>
                <input
                  type="email"
                  placeholder="john@company.com"
                  defaultValue="john@company.com"
                  className="w-full px-5 py-4 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-primary focus:ring-4 ring-blue-100 transition-all"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm text-gray-700">Company</label>
                <input
                  type="text"
                  placeholder="Your Company"
                  defaultValue="Your Company"
                  className="w-full px-5 py-4 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-primary focus:ring-4 ring-blue-100 transition-all"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm text-gray-700">Job Title</label>
                <input
                  type="text"
                  placeholder="Your Role"
                  defaultValue="Your Role"
                  className="w-full px-5 py-4 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-primary focus:ring-4 ring-blue-100 transition-all"
                />
              </div>
            </div>

            {/* CTA Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="mt-10 w-full bg-primary text-white font-semibold text-lg py-5 rounded-xl hover:bg-primary/90 flex items-center justify-center gap-3 shadow-lg hover:shadow-xl transition-all"
            >
              Schedule Demo
              <ArrowRight size={22} />
            </motion.button>
          </motion.div>

          {/* Right: Available Slots */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:pl-12"
          >
            <div className="bg-white/70 backdrop-blur-sm rounded-3xl shadow-lg p-8 border border-blue-100">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-gray-900">
                  Available Time Slots
                </h3>
                <CalendarDays className="text-primary" size={24} />
              </div>

              <div className="space-y-4">
                {timeSlots.map((slot, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ x: 8 }}
                    className="bg-blue-50/60 border border-blue-200 rounded-2xl p-5 cursor-pointer hover:bg-primary hover:text-white hover:border-primary transition-all group"
                  >
                    <div className="flex items-center gap-4">
                      <span className="bg-primary text-white text-sm font-medium px-3 py-1 rounded-lg group-hover:bg-white group-hover:text-primary transition-colors">
                        Dec
                      </span>
                      <div>
                        <p className="font-semibold">{slot.date}</p>
                        <p className="text-sm opacity-80">{slot.time}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
