"use client"
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'Is AI automation secure?',
    answer:
      'Yes, our platform is built with enterprise-grade security. We are SOC 2 Type II certified and GDPR compliant. All data is encrypted in transit and at rest, and we conduct regular security audits.',
    open: true,
  },
  { question: 'What tasks can be automated?', open: false },
  { question: 'How long does implementation take?',  open: false },
  { question: 'Do I need coding skills?',  open: false },
  { question: 'Can I integrate with my existing tools?', open: false },
  { question: 'What kind of support do you offer?',open: false },
];

export default function FAQ() {
  const [items, setItems] = useState(faqs);

  const toggleOpen = (index) => {
    setItems((prev) =>
      prev.map((item, i) => ({
        ...item,
        open: i === index ? !item.open : false,
      }))
    );
  };

  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600">
            Everything you need to know about AI automation
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-4">
          {items.map((item, index) => (
            <div
              key={index}
              className="border rounded-2xl overflow-hidden transition-all duration-300"
              style={{
                borderColor: item.open ? '#3b82f6' : '#e5e7eb',
                boxShadow: item.open
                  ? '0 10px 25px -5px rgba(59, 130, 246, 0.15)'
                  : '0 1px 3px rgba(0,0,0,0.1)',
              }}
            >
              <button
                onClick={() => toggleOpen(index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
              >
                <span className="font-medium text-gray-900 pr-8">
                  {item.question}
                </span>
                <ChevronDown
                  size={24}
                  className="text-blue-600 transition-transform duration-300 shrink-0"
                  style={{
                    transform: item.open ? 'rotate(180deg)' : 'rotate(0deg)',
                  }}
                />
              </button>

              <div
                className="transition-all duration-300 ease-in-out"
                style={{
                  maxHeight: item.open ? '500px' : '0px',
                  overflow: 'hidden',
                }}
              >
                <div className="px-6 pb-6">
                  <p className="text-gray-600 leading-relaxed">
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}