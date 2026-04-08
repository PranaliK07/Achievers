import React from 'react';
import { Target, Users, Zap, Award, BookCheck, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

const features = [
  {
    title: 'Expert Faculty',
    description: 'Learn from highly qualified educators with years of industry experience.',
    icon: <Users className="w-6 h-6 text-primary" />
  },
  {
    title: 'Focused Approach',
    description: 'Personalized attention with small batch sizes to ensure no one is left behind.',
    icon: <Target className="w-6 h-6 text-primary" />
  },
  {
    title: 'Interactive Learning',
    description: 'Engaging doubt-solving sessions, modern classrooms, and practical examples.',
    icon: <Zap className="w-6 h-6 text-primary" />
  },
  {
    title: 'Proven Results',
    description: 'A legacy of top rankers and excellent board/entrance exam results.',
    icon: <Award className="w-6 h-6 text-primary" />
  },
  {
    title: 'Updated Material',
    description: 'Regularly updated study resources aligned with the latest syllabus.',
    icon: <BookCheck className="w-6 h-6 text-primary" />
  },
  {
    title: 'Flexible Timings',
    description: 'Multiple batch options to accommodate every student\'s schedule.',
    icon: <Clock className="w-6 h-6 text-primary" />
  }
];

const Features = () => {
  return (
    <section id="about" className="py-24 bg-white dark:bg-gray-950 transition-colors duration-300 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold text-dark dark:text-white mb-4">Why Choose Us?</h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full mb-6"></div>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            We don't just teach; we mentor. Discover what makes Achiever Academy the preferred choice for hundreds of students.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex items-start group"
            >
              <div className="flex-shrink-0 mr-5">
                <div className="w-14 h-14 rounded-full bg-purple-50 dark:bg-gray-800 flex items-center justify-center group-hover:bg-primary group-hover:shadow-[0_0_20px_rgba(108,59,255,0.4)] transition-all duration-300">
                  {/* Icon color changes to white on hover using CSS specificity */}
                  <div className="group-hover:[&>svg]:text-white transition-colors duration-300">
                    {feature.icon}
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-dark dark:text-white mb-2">{feature.title}</h3>
                <p className="text-gray-500 dark:text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
