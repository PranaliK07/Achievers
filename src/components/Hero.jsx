import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Trophy, BookMarked, Users, GraduationCap, School, ArrowRight, Star } from 'lucide-react';
import logo from '../assets/logo.png';

const Hero = () => {
  {/* Pillars and Stats constants removed as they were unsued or replaced by inline arrays */ }

  return (
    <section id="home" className="relative pt-24 pb-32 lg:pt-32 lg:pb-44 bg-sky-50 dark:bg-gray-950 transition-colors duration-300 overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/10 -skew-x-12 translate-x-1/2 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-sky-200/40 dark:bg-primary/5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* LEFT SIDE: Main Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-10"
          >
            <div>
              <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-xs font-bold uppercase tracking-widest mb-6 underline-offset-4">Success Starts Here</span>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-gray-900 dark:text-white leading-[1.05] mb-8 tracking-tight">
                Empowering <span className="text-primary italic">Achievers</span> <br />for Competitive Excellence
              </h1>
              <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 leading-relaxed max-w-2xl font-medium">
                Achiever's Science Academy provides comprehensive coaching for IIT-JEE, NEET, MHT-CET, and Board Excellence. Transform your academic potential into definite results with our expert-led modules.
              </p>
            </div>

            {/* Four Pillars Grid - Achiever Focused */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {[
                { name: 'EXPERT FACULTY', icon: <School />, desc: 'Highly experienced teachers specializing in entrance exam preparation.' },
                { name: 'MENTORSHIP', icon: <Users />, desc: 'One-on-one guidance and personalized doubt-solving sessions.' },
                { name: 'CURRICULUM', icon: <BookMarked />, desc: 'Structured study modules for both Board and Competitive exams.' },
                { name: 'TEST ANALYTICS', icon: <Trophy />, desc: 'Weekly mock tests and performance analytics to track your progress.' }
              ].map((pillar, i) => (
                <div key={i} className="flex gap-5 p-5 bg-white dark:bg-gray-900/50 rounded-2xl border border-sky-100 dark:border-gray-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group">
                  <div className="w-14 h-14 flex-shrink-0 bg-primary/10 text-primary rounded-2xl flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors duration-500">
                    {React.cloneElement(pillar.icon, { className: 'w-7 h-7' })}
                  </div>
                  <div>
                    <h3 className="font-extrabold text-gray-900 dark:text-white text-base tracking-wide mb-1 uppercase">{pillar.name}</h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 leading-normal">{pillar.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Programs Chips */}
            <div className="space-y-5">
              <h4 className="text-sm font-black text-gray-700 dark:text-gray-300 flex items-center gap-2">
                OUR CORE PROGRAMS:
              </h4>
              <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-3">
                {[
                  { name: 'IIT-JEE Mains & Advanced', color: 'from-orange-500 to-red-500', emoji: '🚀' },
                  { name: 'NEET Foundation', color: 'from-emerald-500 to-teal-500', emoji: '🩺' },
                  { name: 'MHT-CET Entrance', color: 'from-blue-500 to-indigo-500', emoji: '🎯' },
                  { name: 'HSC Science Excellence', color: 'from-purple-500 to-pink-500', emoji: '⚡' }
                ].map(p => (
                  <span key={p.name} className="group relative px-3 sm:px-5 py-2.5 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 rounded-xl text-[10px] sm:text-xs font-black border border-sky-100 dark:border-gray-700 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 cursor-default overflow-hidden flex items-center justify-center text-center">
                    <span className={`absolute inset-0 bg-gradient-to-r ${p.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></span>
                    <span className="relative z-10 group-hover:text-white transition-colors duration-300">{p.emoji} {p.name}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-5 pt-4">
              <a href="#courses" className="w-full sm:w-auto px-12 py-5 bg-primary hover:bg-primary-light text-white font-black rounded-2xl shadow-[0_15px_30px_-10px_rgba(108,59,255,0.5)] hover:shadow-[0_20px_40px_-10px_rgba(108,59,255,0.6)] transition-all flex items-center justify-center gap-3 active:scale-95">
                Apply Online Now <ArrowRight className="w-6 h-6" />
              </a>
              <a href="#contact" className="w-full sm:w-auto px-12 py-5 bg-white dark:bg-gray-900 text-gray-900 dark:text-white font-black border-2 border-sky-100 dark:border-gray-800 rounded-2xl hover:bg-sky-50 dark:hover:bg-gray-800 transition-all text-center">
                Get Free Counseling
              </a>
            </div>


          </motion.div>

          {/* RIGHT SIDE: Visual Card with Logo & Features */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 w-full lg:sticky lg:top-32"
          >
            <div className="bg-white dark:bg-gray-900 rounded-[3rem] shadow-[0_20px_50px_rgba(0,0,0,0.1)] dark:shadow-none overflow-hidden border border-sky-50 dark:border-gray-800 relative p-1 group">
              <div className="bg-sky-50/50 dark:bg-primary/5 p-12 pb-6 text-center transition-colors duration-500 group-hover:bg-sky-100/50 dark:group-hover:bg-primary/10">
                <img src={logo} alt="Achiever's Science Academy Official Logo" className="h-40 md:h-52 mx-auto object-contain mb-4 transform group-hover:scale-105 transition-transform duration-700" />
              </div>

              <div className="p-10 pt-6 space-y-8">
                <div className="space-y-5">
                  {[
                    'Expert Classroom & Online Coaching Modules',
                    'Strategic Test Series for IIT-JEE & NEET Exams',
                    'Dedicated Doubt Clearing Assistance',
                    'Board Exam Score Booster Strategies'
                  ].map((feature, i) => (
                    <div key={i} className="flex gap-4 text-sm md:text-base text-gray-700 dark:text-gray-300 font-bold items-start underline-offset-4 decoration-primary/30">
                      <CheckCircle2 className="w-6 h-6 text-emerald-500 flex-shrink-0 mt-0.5" />
                      {feature}
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-5">
                  <div className="p-6 bg-orange-50 dark:bg-orange-950/20 rounded-3xl border border-orange-100 dark:border-orange-900/40 flex flex-col items-center text-center hover:bg-orange-100 transition-colors cursor-default">
                    <Trophy className="w-10 h-10 text-orange-600 mb-3" />
                    <span className="text-sm font-black text-orange-900 dark:text-orange-400">🏆 IIT-JEE/NEET</span>
                    <span className="text-[11px] text-orange-600 font-bold">Top Rankers Choice</span>
                  </div>
                  <div className="p-6 bg-blue-50 dark:bg-blue-950/20 rounded-3xl border border-blue-100 dark:border-blue-900/40 flex flex-col items-center text-center hover:bg-blue-100 transition-colors cursor-default">
                    <GraduationCap className="w-10 h-10 text-blue-600 mb-3" />
                    <span className="text-sm font-black text-blue-900 dark:text-blue-400">🎓 MHT-CET</span>
                    <span className="text-[11px] text-blue-600 font-bold">Entrance Preparation</span>
                  </div>
                </div>

                <div className="bg-primary p-4 rounded-2xl text-center shadow-lg transform group-hover:translate-y-[-5px] transition-transform duration-300">
                  <p className="text-xs font-black text-white uppercase tracking-widest italic">Join the League of Achievers Today!</p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
