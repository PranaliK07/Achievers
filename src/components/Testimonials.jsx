import React, { useState, useEffect } from 'react';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import banner1 from '../assets/banner1.jpg';
import banner2 from '../assets/banner2.jpg';

const sliderImages = [
  {
    src: banner1,
   
  },
  {
    src: banner2,
    
  }
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % sliderImages.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + sliderImages.length) % sliderImages.length);
  };

  useEffect(() => {
    const timer = setInterval(nextTestimonial, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="testimonials" className="pb-12 md:pb-24 pt-0 bg-accent dark:bg-gray-900 transition-colors duration-300 relative overflow-hidden">
      <div className="absolute -left-20 top-20 w-72 h-72 bg-primary-light/20 rounded-full blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-0 md:px-8 relative z-10">
        <div className="flex items-center justify-center gap-4">
          <button 
            onClick={prevTestimonial}
            className="hidden md:flex flex-shrink-0 bg-white w-12 h-12 rounded-full items-center justify-center shadow-lg text-primary hover:bg-primary hover:text-white transition-colors z-20 border border-gray-100"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div className="w-full max-w-6xl relative group">
            <div className="relative h-[200px] sm:h-[250px] md:h-[420px] overflow-hidden shadow-none md:shadow-lg bg-white border-none md:border md:border-gray-100">
              <AnimatePresence mode='wait'>
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ duration: 0.6, ease: "easeInOut" }}
                  className="absolute inset-0 w-full h-full"
                >
                  <img 
                    src={sliderImages[currentIndex].src} 
                    alt={sliderImages[currentIndex].title} 
                    className="w-full h-full object-fill"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end p-8 pointer-events-none">
                     <div className="text-white">
                        <h4 className="text-xl font-bold md:text-2xl">{sliderImages[currentIndex].title}</h4>
                        <p className="text-primary-light font-medium">{sliderImages[currentIndex].subtitle}</p>
                     </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Mobile Buttons Overlay */}
              <div className="md:hidden">
                <button 
                  onClick={prevTestimonial}
                  className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-sm w-10 h-10 rounded-full flex items-center justify-center shadow-lg text-primary z-50 border border-gray-100"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button 
                  onClick={nextTestimonial}
                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-sm w-10 h-10 rounded-full flex items-center justify-center shadow-lg text-primary z-50 border border-gray-100"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>
            </div>
          </div>

          <button 
            onClick={nextTestimonial}
            className="hidden md:flex flex-shrink-0 bg-white w-12 h-12 rounded-full items-center justify-center shadow-lg text-primary hover:bg-primary hover:text-white transition-colors z-20 border border-gray-100"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
