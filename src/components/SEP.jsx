import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Users, UserCheck, ArrowRight, CheckCircle2, Sparkles, BookOpen, Presentation, BrainCircuit, Star } from 'lucide-react';

const SEP = () => {
    const programs = [
        {
            title: "STUDENT",
            subtitle: "Coaching Programmes",
            icon: <GraduationCap className="w-10 h-10" />,
            color: "blue",
            items: [
                "School Syllabus Support (Class 1–10) SSC / CBSE / ICSE",
                "Foundation Courses (Class 6–10)",
                "HSC Science (Class 11–12)",
                "IIT-JEE Mains & Advanced",
                "NEET & MHT-CET Entrance",
                "Crash Courses & Mock Tests"
            ],
            description: "From school syllabus mastery to cracking India's top competitive entrance exams — guided by Achiever's expert faculty",
            link: "#courses",
            bgGradient: "from-blue-500/20 to-indigo-500/20",
            borderColor: "border-blue-200 dark:border-blue-900/50",
            iconBg: "bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-400"
        },
        {
            title: "PARENT",
            subtitle: "Support Programme",
            icon: <Users className="w-10 h-10" />,
            color: "purple",
            items: [
                "Regular Progress Reporting",
                "Parent–Teacher Meet Sessions",
                "Career & Stream Guidance",
                "Admission Counselling",
                "Doubt Clearing Coordination",
                "Study Material Access"
            ],
            description: "Keeping parents informed and involved every step of the way — from Class 1 schooling to competitive exam success",
            link: "#contact",
            bgGradient: "from-purple-500/20 to-pink-500/20",
            borderColor: "border-purple-200 dark:border-purple-900/50",
            iconBg: "bg-purple-100 text-purple-600 dark:bg-purple-900/40 dark:text-purple-400"
        },
        {
            title: "TEACHER",
            subtitle: "Excellence Programme",
            icon: <Presentation className="w-10 h-10" />,
            color: "emerald",
            items: [
                "Expert Subject Faculty",
                "Concept-First Teaching Method",
                "Regular Performance Review",
                "Structured Batch Scheduling",
                "Personalized Student Attention",
                "Doubt Sessions & Remedial Classes"
            ],
            description: "Achiever's dedicated faculty delivers result-oriented, student-focused coaching that goes beyond textbooks",
            link: "#about",
            bgGradient: "from-emerald-500/20 to-teal-500/20",
            borderColor: "border-emerald-200 dark:border-emerald-900/50",
            iconBg: "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-400"
        }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { y: 30, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.6,
                ease: "easeOut"
            }
        }
    };

    return (
        <section id="sep" className="py-24 bg-white dark:bg-gray-950 transition-colors duration-300 relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-20 space-y-4">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-xs font-bold uppercase tracking-widest"
                    >
                        <Star className="w-4 h-4 fill-primary/20" /> Comprehensive Development
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white"
                    >
                        OUR <span className="text-primary italic underline-offset-8 decoration-primary/30">PROGRAMMES & COACHING</span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-xl font-bold text-gray-600 dark:text-gray-400"
                    >
                        Led by <span className="text-primary font-black tracking-tighter" style={{ fontFamily: "'Cinzel', serif" }}>ACHIEVER'S <br /> <span className="text-gray-800 dark:text-gray-200 tracking-wider text-lg">Science Academy</span></span>
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="max-w-3xl mx-auto"
                    >
                        <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
                            Located centrally in Baramati, <strong>ACHIEVER'S Science Academy</strong> is a premier coaching institution dedicated to empowering students. The School Enhancement Programme integrates our expert academic tutorials—ranging from Class 1-12 foundation to rigorous IIT-JEE, NEET, and MHT-CET prep—with holistic support systems designed to guide students and parents toward ultimate success.
                        </p>
                    </motion.div>
                </div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    {programs.map((prog, idx) => (
                        <motion.div
                            key={idx}
                            variants={itemVariants}
                            className={`relative group bg-white dark:bg-gray-900/50 rounded-[2.5rem] border ${prog.borderColor} p-8 shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden group`}
                        >
                            {/* Card Background Gradient on Hover */}
                            <div className={`absolute inset-0 bg-gradient-to-br ${prog.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>

                            {/* Large Watermark Icon in Center */}
                            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                <div className="opacity-[0.04] group-hover:opacity-[0.08] transition-opacity duration-500 transform group-hover:scale-110 group-hover:rotate-12 transition-transform">
                                    {React.cloneElement(prog.icon, { className: 'w-48 h-48' })}
                                </div>
                            </div>

                            <div className="relative z-10 flex flex-col h-full items-center text-center">
                                <div className={`${prog.iconBg} w-20 h-20 rounded-3xl flex items-center justify-center mb-8 transform group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500 shadow-lg`}>
                                    {prog.icon}
                                </div>

                                <div className="mb-6">
                                    <h3 className="text-2xl font-black text-gray-900 dark:text-white leading-tight uppercase tracking-tight">
                                        <span className="block text-primary text-base font-extrabold mb-1">{prog.title}</span>
                                        {prog.subtitle}
                                    </h3>
                                </div>

                                <ul className="space-y-4 mb-8 flex-grow">
                                    {prog.items.map((item, i) => (
                                        <li key={i} className="flex items-start gap-3 text-gray-700 dark:text-gray-300 font-bold">
                                            <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>

                                <div className="pt-6 border-t border-gray-100 dark:border-gray-800">
                                    <p className="text-sm text-gray-500 dark:text-gray-400 italic mb-6 font-medium">
                                        {prog.description}
                                    </p>

                                    <a href={prog.link} className="w-full flex items-center justify-center gap-2 py-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-2xl font-black group-hover:bg-primary group-hover:text-white transition-all duration-300 transform group-hover:translate-y-[-2px] shadow-lg">
                                        Learn More <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-2" />
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Additional SEP info footer banner style */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-20 p-10 bg-primary/95 dark:bg-primary/90 rounded-[3rem] shadow-2xl text-white relative overflow-hidden group"
                >
                    <div className="absolute top-0 right-0 p-8 opacity-20 transform translate-x-1/4 -translate-y-1/4">
                        <BrainCircuit className="w-64 h-64 rotate-12" />
                    </div>

                    <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center text-center lg:text-left">
                        <div className="lg:col-span-8">
                            <h4 className="text-3xl md:text-4xl font-black mb-4">Transforming Your Institution's Future</h4>
                            <p className="text-lg text-primary-light font-bold">
                                We don't just provide coaching; we build institutional excellence by empowering every participant in the education cycle.
                            </p>
                        </div>
                        <div className="lg:col-span-4 flex justify-center lg:justify-end">
                            <button className="px-10 py-5 bg-white text-primary font-black rounded-2xl shadow-xl hover:bg-sky-50 transition-all hover:scale-105 active:scale-95">
                                Download Brochure
                            </button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default SEP;
