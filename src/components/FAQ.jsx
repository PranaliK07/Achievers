import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const faqs = [
  {
    question: "What is the batch timing?",
    answer: "We offer multiple batches varying from morning, afternoon to evening. Contact us to find a slot that fits your schedule."
  },
  {
    question: "Do you provide study materials?",
    answer: "Yes, comprehensive study materials, notes, and question banks are provided for all enrolled students."
  },
  {
    question: "Is there any refund policy?",
    answer: "We offer a 100% refund during the first week of enrollment if you are not satisfied with the teaching quality."
  },
  {
    question: "How frequent are the mock tests?",
    answer: "Mock tests are conducted bi-weekly to ensure continuous evaluation and to help students get accustomed to exam patterns."
  },
  {
    question: "Are there doubt-solving sessions?",
    answer: "Absolutely! We hold dedicated doubt-solving sessions every weekend where students can interact one-on-one with the faculty."
  }
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold text-dark mb-4">Frequently Asked Questions</h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full mb-6"></div>
          <p className="text-gray-600 text-lg">Have questions? We've got answers.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isActive = activeIndex === index;
            return (
              <div
                key={index}
                className={`border rounded-xl transition-all duration-300 ${isActive ? 'border-primary bg-purple-50/30 shadow-md' : 'border-gray-200 hover:border-primary-light'}`}
              >
                <button
                  className="w-full flex justify-between items-center p-6 text-left focus:outline-none"
                  onClick={() => toggleAccordion(index)}
                >
                  <span className={`font-semibold text-lg pr-4 ${isActive ? 'text-primary' : 'text-dark'}`}>
                    {faq.question}
                  </span>
                  <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${isActive ? 'bg-primary text-white' : 'bg-gray-100 text-gray-500'}`}>
                    {isActive ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                  </div>
                </button>

                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
