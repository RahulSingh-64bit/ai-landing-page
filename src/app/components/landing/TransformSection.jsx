'use client';

import { motion } from 'framer-motion';
import { 
  BrainCircuit, 
  BarChart3, 
  Activity, 
  PlugZap,
  ArrowRight 
} from 'lucide-react';

const features = [
  {
    icon: BrainCircuit,
    title: 'Intelligent process automation',
    desc: 'Automate complex workflows with AI-driven logic',
  },
  {
    icon: BarChart3,
    title: 'Predictive analytics',
    desc: 'Make data-driven decisions with AI insights',
  },
  {
    icon: Activity,
    title: 'Real-time monitoring',
    desc: 'Track performance with live dashboards',
  },
  {
    icon: PlugZap,
    title: 'Seamless integrations',
    desc: 'Connect with your existing tools effortlessly',
  },
];

export default function TransformSection() {
  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Left: Image */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="order-2 lg:order-1"
          >
            <div className="relative">
              <img
                src="/transform.png "
                alt="Business open sign with operating hours"
                className="w-full h-auto"
                
              />
              
            </div>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="order-1 lg:order-2 text-center lg:text-left"
          >
            <h2 className="text-4xl md:text-5xl font-normal text-gray-900 mb-6">
              AI Automation That
              <br />
              <span className="text-black">Transforms</span> Your Business
            </h2>

            <p className="text-xl text-gray-600 mb-10 max-w-2xl">
              Automate repetitive tasks, optimize decisions, and gain predictive insights with our intelligent platform.
            </p>

            {/* Feature List */}
            <div className="space-y-6 mb-12">
              {features.map((feature, index) => {
                const Icon = feature.icon;

                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.15, duration: 0.6 }}
                    className="flex items-start gap-4 group"
                  >
                    <div className="shrink-0 w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                      <Icon 
                        size={24} 
                        className="text-primary group-hover:text-white transition-colors duration-300" 
                        strokeWidth={1.8}
                      />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">
                        {feature.title}
                      </h3>
                      <p className="text-gray-600">
                        {feature.desc}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* CTA Button */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              <button className="inline-flex items-center gap-2 bg-primary text-white font-medium px-8 py-4 rounded-xl hover:bg-secondary transition-all duration-300 shadow-lg hover:shadow-xl">
                See It In Action
                <ArrowRight size={20} className="ml-2" />
              </button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}