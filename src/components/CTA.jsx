import { Rocket } from 'lucide-react';

const CTA = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-primary to-indigo-600 relative overflow-hidden">
      {/* Decorative vectors */}
      <div className="absolute inset-0 pattern-grid-lg opacity-10"></div>
      <div className="absolute top-0 right-0 -mr-32 -mt-32 w-96 h-96 rounded-full bg-white opacity-20 blur-3xl"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <Rocket className="w-16 h-16 text-white/50 mx-auto mb-6 animate-pulse" />
        <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
          Ready to Start Your Journey to Success?
        </h2>
        <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto">
          Join thousands of successful students who have achieved their dreams with Achiever Academy. Enroll today and secure your future.
        </p>
        <a
          href="#contact"
          className="inline-block bg-white text-primary px-10 py-5 rounded-full font-extrabold text-lg shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)] hover:scale-105 transition-all duration-300 transform"
        >
          Book Your Free Demo Class
        </a>
      </div>
    </section>
  );
};

export default CTA;
