"use client";

import {
  ArrowRight,
  Users,
  Clock,
  CheckCircle,
  TrendingUp,
  Activity,
  Zap,
} from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#F6FAFF] py-20 md:py-32">

      {/* Blue Glow Background Effects */}
      <div className="absolute top-0 right-0 w-[420px] h-[420px] bg-blue-300/40 rounded-full blur-[120px]"></div>
      <div className="absolute bottom-0 left-0 w-[360px] h-[360px] bg-blue-400/30 rounded-full blur-[120px]"></div>

      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.12 } },
        }}
        className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
      >

        {/* Tag */}
        <motion.div
          variants={{ hidden: { opacity: 0, y: -10 }, show: { opacity: 1, y: 0 } }}
          className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-sm font-normal mb-6"
        >
          <div className="p-1.5 rounded-md">
            <Zap size={16} className="text-blue-700" />
          </div>
          AI-Powered Automation Platform
        </motion.div>

        {/* Title */}
        <motion.h1
          variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
          className="text-5xl md:text-7xl font-normal text-gray-900 mb-4 leading-tight"
        >
          Automate Smarter,
          <br />
          Work{" "}
          <span className="relative inline-block">
            Faster
            <svg className="absolute left-0 -bottom-2 w-full" viewBox="0 0 200 20" fill="none">
              <path
                d="M5 15 C 60 5, 140 5, 195 15"
                stroke="#3B82F6"
                strokeWidth="5"
                strokeLinecap="round"
              />
            </svg>
          </span>{" "}
          with AI
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
          className="text-xl md:text-2xl text-gray-600 mb-10 max-w-3xl mx-auto"
        >
          Reduce operational costs, optimize workflows, and empower your team
          with intelligent automation.
        </motion.p>

        {/* Stats */}
        <motion.div className="flex flex-wrap justify-center gap-10 mb-10">

          {[ 
            { icon: Users, value: "10k+", label: "Active Users" },
            { icon: Clock, value: "85%", label: "Time Saved" },
            { icon: CheckCircle, value: "99.9%", label: "Accuracy" },
          ].map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={i}
                variants={{ hidden: { opacity: 0, y: 15 }, show: { opacity: 1, y: 0 } }}
                className="flex items-center gap-4"
              >
                <div className="bg-blue-100 p-2 rounded-lg">
                  <Icon size={20} className="text-blue-600" />
                </div>
                <div className="leading-tight text-left">
                  <p className="text-xl font-semibold text-gray-900">{item.value}</p>
                  <p className="text-sm text-gray-500">{item.label}</p>
                </div>
              </motion.div>
            );
          })}

        </motion.div>

        {/* Buttons */}
        <motion.div
          variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
          className="flex flex-col sm:flex-row justify-center gap-4 mb-16"
        >
          <button className="bg-[#0A84FF] text-white px-7 py-3 rounded-lg hover:bg-secondary transition font-medium flex items-center justify-center">
            Get Started Free <ArrowRight size={18} className="ml-2" />
          </button>

          <button className="border border-primary text-primary px-7 py-3 rounded-lg hover:bg-primary hover:text-white transition font-medium flex items-center justify-center">
            Watch Demo
          </button>
        </motion.div>

        {/* Trusted By */}
        <motion.p
          variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }}
          className="text-gray-500 mb-6"
        >
          Trusted by leading companies worldwide
        </motion.p>

        <motion.div
          variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }}
          className="flex flex-wrap justify-center gap-8 mb-20"
        >
          <span className="text-gray-700 font-semibold">ACME</span>
          <span className="text-gray-700 font-semibold">TECHCORP</span>
          <span className="text-gray-700 font-semibold">INNOVATE</span>
          <span className="text-gray-700 font-semibold">NEXGEN</span>
        </motion.div>

        {/* Dashboard Image */}
        <motion.div
          variants={{ hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0 } }}
          className="relative max-w-3xl mx-auto px-4"
        >
          <Image
            src="/hero-dashboard.png"
            alt="Dashboard Preview"
            width={1200}
            height={800}
            className="rounded-xl w-full"
            priority
          />

          {/* Floating Badges */}
          {[ 
            {
              pos: "-top-8 left-4 sm:left-6",
              icon: CheckCircle,
              title: "Task Completed",
              sub: "Invoice #1247 processed",
            },
            {
              pos: "top-1/3 -right-4 sm:-right-6",
              icon: Activity,
              title: "AI Status",
              sub: "Active",
            },
            {
              pos: "bottom-4 right-2",
              icon: TrendingUp,
              title: "Efficiency Up",
              sub: "23% improvement today",
            },
          ].map((badge, i) => {
            const Icon = badge.icon;
            return (
              <motion.div
                key={i}
                whileHover={{ scale: 1.04 }}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 + i * 0.15 }}
                className={`absolute ${badge.pos} bg-white px-4 py-3 rounded-xl shadow-lg flex gap-3 items-start text-sm border border-blue-200`}
              >
                <div className="bg-blue-100 p-2 rounded-lg">
                  <Icon size={18} className="text-blue-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{badge.title}</p>
                  <p className="text-xs text-gray-500">{badge.sub}</p>
                </div>
              </motion.div>
            );
          })}

        </motion.div>
      </motion.div>
    </section>
  );
}
