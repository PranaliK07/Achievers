import React, { useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { GraduationCap, TrendingUp, Users, Clock } from 'lucide-react';

const Counter = ({ end, label, suffix = "+", icon, color }) => {
  const [count, setCount] = useState(0);
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -50px 0px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 2000;
      const increment = end / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start > end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [isInView, end]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative"
    >
      <div className="bg-white/10 backdrop-blur-sm rounded-2xl md:rounded-3xl p-5 md:p-8 border border-white/10 hover:bg-white/20 hover:-translate-y-2 hover:shadow-2xl transition-all duration-500 text-center h-full flex flex-col items-center justify-center">
        {/* Icon */}
        <div className={`w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center mx-auto mb-4 md:mb-5 shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500`}>
          {React.cloneElement(icon, { className: 'w-6 h-6 md:w-8 md:h-8 text-white' })}
        </div>

        {/* Counter */}
        <div className="text-3xl md:text-6xl font-black text-white mb-1 md:mb-2 drop-shadow-md tracking-tight">
          {count}{suffix}
        </div>

        {/* Label */}
        <div className="text-primary-light font-bold uppercase tracking-wider text-[10px] md:text-sm">
          {label}
        </div>

        {/* Decorative line */}
        <div className="w-10 h-1 bg-gradient-to-r from-primary-light to-white/50 rounded-full mx-auto mt-3 md:mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      </div>
    </motion.div>
  );
};

const Stats = () => {
  return (
    <section className="py-24 bg-gradient-to-br from-primary via-indigo-700 to-purple-800 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-full h-full bg-white opacity-[0.03]"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/5 rounded-full blur-[100px]"></div>
      <div className="absolute top-0 right-0 w-72 h-72 bg-pink-500/10 rounded-full blur-[80px]"></div>
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-blue-500/10 rounded-full blur-[80px]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-8">
          <Counter
            end={3000}
            label="Students Taught"
            icon={<GraduationCap className="w-8 h-8 text-white" />}
            color="from-blue-500 to-cyan-500"
          />
          <Counter
            end={90}
            suffix="%"
            label="Success Rate"
            icon={<TrendingUp className="w-8 h-8 text-white" />}
            color="from-emerald-500 to-teal-500"
          />
          <Counter
            end={25}
            label="Expert Teachers"
            icon={<Users className="w-8 h-8 text-white" />}
            color="from-orange-500 to-amber-500"
          />
          <Counter
            end={7}
            label="Years Experience"
            icon={<Clock className="w-8 h-8 text-white" />}
            color="from-pink-500 to-rose-500"
          />
        </div>
      </div>
    </section>
  );
};

export default Stats;
