import React from 'react';
import { motion } from 'framer-motion';
import { Shield, BookOpen, Award, GraduationCap } from 'lucide-react';

const Accreditation = () => {
  const partners = [
    {
      name: 'Maharashtra State Board',
      tag: 'SSC',
      icon: <Shield className="w-8 h-8" />,
      color: 'from-orange-500 to-amber-500',
      bgLight: 'bg-orange-50 dark:bg-orange-950/20',
      textColor: 'text-orange-600 dark:text-orange-400',
      borderColor: 'border-orange-200 dark:border-orange-900/40'
    },
    {
      name: 'CBSE Syllabus',
      tag: 'Central Board',
      icon: <BookOpen className="w-8 h-8" />,
      color: 'from-blue-500 to-indigo-500',
      bgLight: 'bg-blue-50 dark:bg-blue-950/20',
      textColor: 'text-blue-600 dark:text-blue-400',
      borderColor: 'border-blue-200 dark:border-blue-900/40'
    },
    {
      name: 'ICSE Syllabus',
      tag: 'CISCE Board',
      icon: <Award className="w-8 h-8" />,
      color: 'from-emerald-500 to-teal-500',
      bgLight: 'bg-emerald-50 dark:bg-emerald-950/20',
      textColor: 'text-emerald-600 dark:text-emerald-400',
      borderColor: 'border-emerald-200 dark:border-emerald-900/40'
    },
    {
      name: 'Savitribai Phule Pune University',
      tag: 'SPPU',
      icon: <GraduationCap className="w-8 h-8" />,
      color: 'from-purple-500 to-pink-500',
      bgLight: 'bg-purple-50 dark:bg-purple-950/20',
      textColor: 'text-purple-600 dark:text-purple-400',
      borderColor: 'border-purple-200 dark:border-purple-900/40'
    }
  ];

  return (
    <section className="py-16 bg-white dark:bg-gray-950 border-b border-gray-100 dark:border-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-xs font-bold uppercase tracking-widest mb-4">
            Trusted Excellence
          </span>
          <h3 className="text-2xl md:text-3xl font-black text-gray-900 dark:text-white">
            Affiliated & Aligned With
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {partners.map((partner, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`group relative ${partner.bgLight} ${partner.borderColor} border rounded-3xl p-8 text-center hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 overflow-hidden cursor-default`}
            >
              {/* Hover gradient overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br ${partner.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl`}></div>

              <div className="relative z-10">
                {/* Icon */}
                <div className={`${partner.textColor} group-hover:text-white transition-colors duration-500 flex justify-center mb-5`}>
                  {partner.icon}
                </div>

                {/* Name */}
                <h4 className="font-black text-gray-900 dark:text-white group-hover:text-white transition-colors duration-500 text-lg mb-2 leading-tight">
                  {partner.name}
                </h4>

                {/* Tag */}
                <span className={`inline-block px-4 py-1 rounded-full text-xs font-bold ${partner.textColor} bg-white/80 dark:bg-gray-900/50 group-hover:bg-white/20 group-hover:text-white transition-all duration-500 uppercase tracking-wider`}>
                  {partner.tag}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Accreditation;
