'use client';

import { motion } from 'framer-motion';
import { 
  Bot, 
  Brain, 
  BarChart3, 
  Link, 
  Activity, 
  Shield 
} from 'lucide-react';

const features = [
  {
    icon: Bot,
    title: 'RPA Automation',
    desc: 'Automate repetitive tasks across applications without human intervention.',
  },
  {
    icon: Brain,
    title: 'AI-Powered Decision Making',
    desc: 'Get intelligent recommendations based on historical data and patterns.',
  },
  {
    icon: BarChart3,
    title: 'Predictive Analytics',
    desc: 'Anticipate trends and issues before they happen with advanced AI models.',
  },
  {
    icon: Link,
    title: 'Seamless Integrations',
    desc: 'Connect with ERP, CRM, and cloud applications in minutes.',
  },
  {
    icon: Activity,
    title: 'Real-Time Monitoring',
    desc: 'Track KPIs and performance metrics with customizable dashboards.',
  },
  {
    icon: Shield,
    title: 'Security & Compliance',
    desc: 'Enterprise-grade security with SOC 2 and GDPR compliance built-in.',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function Features() {
  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-4"
        >
          <span className="inline-block bg-blue-50 text-primary text-sm font-medium px-4 py-1 rounded-full mb-6">
            Platform Features
          </span>
          <h2 className="text-4xl md:text-5xl font-normal text-gray-900 mb-6">
            Powerful Features to Drive Efficiency
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Everything you need to automate, optimize, and scale your operations
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={index}
                variants={cardVariants}
                whileHover={{ 
                  scale: 1.02, 
                  y: -4,
                  transition: { duration: 0.2 } 
                }}
                className="group relative border border-blue-200 rounded-2xl p-6 md:p-8 hover:border-primary hover:shadow-lg transition-all duration-300"
              >
                {/* Icon */}
                <div className="inline-flex items-center justify-center w-14 h-14 bg-blue-50 rounded-2xl mb-4 group-hover:bg-primary transition-colors duration-300">
                  <Icon 
                    size={28} 
                    className="text-primary group-hover:text-white transition-colors duration-300" 
                    strokeWidth={1.5}
                  />
                </div>

                {/* Content */}
                <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.desc}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}