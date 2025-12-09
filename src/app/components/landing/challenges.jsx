'use client';

import { motion } from 'framer-motion';
import { Clock3, AlertCircle, TrendingUp, Database } from 'lucide-react';

const challenges = [
  {
    icon: Clock3,
    title: 'Time-consuming repetitive tasks',
    desc: 'Manual processes drain productivity and prevent teams from focusing on high-value work.',
  },
  {
    icon: AlertCircle,
    title: 'High risk of human error',
    desc: 'Manual data entry and processing leads to costly mistakes and inconsistencies.',
  },
  {
    icon: TrendingUp,
    title: 'Difficulty scaling operations',
    desc: 'Growing businesses struggle to maintain efficiency without exponentially increasing headcount.',
  },
  {
    icon: Database,
    title: 'Data scattered across systems',
    desc: 'Disconnected tools and siloed information make it hard to get a complete picture.',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.4, 0.25, 1],
    },
  },
};

export default function Challenges() {
  return (
    <section className="py-20 md:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
        {/* Heading */}
        <motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, margin: "-100px" }}
  transition={{ duration: 0.7 }}
  className="max-w-3xl mx-auto text-center"
>
  <h2 className="text-3xl md:text-4xl font-normal text-gray-900 mb-4">
    The Challenges of Manual Processes
  </h2>
  <p className="text-xl text-gray-600">
    Your business deserves better than inefficient workflows
  </p>
</motion.div>


        {/* Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {challenges.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={index}
                variants={cardVariants}
                whileHover={{
                  y: -12,
                  transition: { duration: 0.3 },
                }}
                className="group relative bg-[#F8FAFC] rounded-2xl p-8 shadow-sm hover:shadow-2xl transition-all duration-300 text-left border border-gray-200"
              >
                {/* Icon Circle */}
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-50 rounded-2xl mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <Icon
                    size={32}
                    className="text-primary group-hover:text-white"
                    strokeWidth={1.5}
                  />
                </div>

                {/* Title & Description */}
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
