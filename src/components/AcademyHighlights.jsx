import React from 'react';
import { BookOpen, MonitorPlay, Users, CalendarCheck, Home, UtensilsCrossed } from 'lucide-react';
import { motion } from 'framer-motion';

const highlights = [
    {
        title: 'Comprehensive Coaching',
        description: 'Expert tutorials tailored for academic excellence and competitive exam preparation.',
        icon: <BookOpen className="w-8 h-8 text-blue-500" />
    },
    {
        title: 'Interactive Learning',
        description: 'Modern classrooms equipped with advanced facilities to support highly engaging sessions.',
        icon: <MonitorPlay className="w-8 h-8 text-emerald-500" />
    },
    {
        title: 'Personalized Attention',
        description: 'Strict smaller batch sizes to ensure every student receives dedicated focus and mentorship.',
        icon: <Users className="w-8 h-8 text-orange-500" />
    },
    {
        title: 'Flexible Operations',
        description: 'Operating Monday to Saturday with structured batch distributions dedicated to student needs.',
        icon: <CalendarCheck className="w-8 h-8 text-primary" />
    },
    {
        title: 'Hostel Facility',
        description: 'Safe & comfortable accommodation for outstation students near V.P. College, Baramati with 24/7 security and study-friendly environment.',
        icon: <Home className="w-8 h-8 text-rose-500" />
    },
    {
        title: 'Mess & Food Service',
        description: 'Hygienic, home-style vegetarian & non-vegetarian meals served daily to keep students healthy, energized, and focused on studies.',
        icon: <UtensilsCrossed className="w-8 h-8 text-amber-500" />
    }
];

const AcademyHighlights = () => {
    return (
        <section className="py-24 bg-accent dark:bg-gray-900 transition-colors duration-300 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-5xl font-extrabold text-dark dark:text-white mb-4">Academy Highlights</h2>
                    <div className="w-24 h-1 bg-primary mx-auto rounded-full mb-6"></div>
                    <p className="text-gray-600 dark:text-gray-400 text-lg">
                        Dedicated to providing a supportive learning environment with experienced educators right here in Baramati.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {highlights.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-xl border border-gray-100 dark:border-gray-700 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col items-center text-center group relative overflow-hidden"
                        >
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out z-10 from-primary to-primary-light"></div>
                            <div className="w-20 h-20 rounded-full bg-gray-50 dark:bg-gray-900 border-2 border-gray-100 dark:border-gray-700 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:border-primary/30 transition-all duration-300 shadow-inner">
                                {item.icon}
                            </div>
                            <h3 className="text-xl font-bold text-dark dark:text-white mb-3">{item.title}</h3>
                            <p className="text-gray-500 dark:text-gray-400 leading-relaxed text-sm">
                                {item.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default AcademyHighlights;
