import { BookOpen, MonitorPlay, Briefcase, GraduationCap, Stethoscope, Settings, Target, FlaskConical, School, Trophy } from 'lucide-react';
import { motion } from 'framer-motion';

const courses = [
  {
    id: 'course-jee',
    title: 'IIT-JEE Mains & Advanced',
    description: 'Intensive coaching for engineering aspirants with deep focus on Physics, Chemistry, and Mathematics.',
    icon: <GraduationCap className="w-8 h-8 text-white" />,
    color: 'from-orange-500 to-red-600'
  },
  {
    id: 'course-neet',
    title: 'NEET Foundation',
    description: 'Expert medical entrance training for NEET aspirants with specialized Biology and Science modules.',
    icon: <Stethoscope className="w-8 h-8 text-white" />,
    color: 'from-emerald-500 to-teal-600'
  },
  {
    id: 'course-cet',
    title: 'MHT-CET Entrance',
    description: 'Targeted preparation for state-level entrance exams for professional degree courses in MH.',
    icon: <Target className="w-8 h-8 text-white" />,
    color: 'from-pink-500 to-rose-600'
  },
  {
    id: 'course-hsc',
    title: 'HSC Science',
    description: 'Expert guidance for 12th board exams along with a strong foundation for science-based career paths.',
    icon: <BookOpen className="w-8 h-8 text-white" />,
    color: 'from-blue-500 to-indigo-600'
  },
  {
    id: 'course-foundation',
    title: <span>Foundation Courses <br className="sm:hidden" /> (Class 6–10)</span>,
    description: 'Building strong conceptual foundations in Science & Mathematics to prepare students for future competitive exams.',
    icon: <FlaskConical className="w-8 h-8 text-white" />,
    color: 'from-violet-500 to-purple-600'
  },
  {
    id: 'course-syllabus',
    title: <span>School Syllabus Support <br className="sm:hidden" /> (Class 1–10)</span>,
    description: 'Comprehensive academic coaching for SSC, CBSE & ICSE boards with personalized attention and regular assessments.',
    icon: <School className="w-8 h-8 text-white" />,
    color: 'from-cyan-500 to-sky-600'
  },
  {
    id: 'course-olympiad',
    title: 'Olympiad Training',
    description: 'Specialized preparation for National & International Olympiads in Science, Mathematics, and related subjects.',
    icon: <Trophy className="w-8 h-8 text-white" />,
    color: 'from-amber-500 to-yellow-600'
  }
];

const Courses = () => {
  return (
    <section id="courses" className="py-24 bg-accent dark:bg-gray-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold text-dark dark:text-white mb-4">Our Premium Programs</h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full mb-6"></div>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">
            Choose from our carefully curated programs designed by experts to help you achieve your career goals.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          {courses.map((course, index) => (
            <motion.div
              key={index}
              id={course.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-[2rem] p-6 md:p-8 border border-gray-100 dark:border-gray-700 card-hover group relative overflow-hidden transition-all duration-300 flex flex-col items-center text-center shadow-lg hover:shadow-2xl"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out z-10 from-primary to-primary-light"></div>

              <div className={`w-16 h-16 rounded-2xl mb-6 flex items-center justify-center bg-gradient-to-br ${course.color} shadow-lg group-hover:rotate-6 transition-transform duration-300`}>
                {course.icon}
              </div>

              <h3 className="text-xl font-bold text-dark dark:text-white mb-3 group-hover:text-primary transition-colors">{course.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-6">
                {course.description}
              </p>

              <a href="#contact" className="inline-flex items-center text-primary font-semibold text-sm hover:text-indigo-700 transition-colors">
                Learn More <span className="ml-1 group-hover:translate-x-1 transition-transform">→</span>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Courses;
