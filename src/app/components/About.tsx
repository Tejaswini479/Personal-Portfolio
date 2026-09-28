import { motion } from 'motion/react';
import { GraduationCap, Target, Award } from 'lucide-react';
import { Card } from './ui/card';

interface AboutProps {
  darkMode: boolean;
}

export function About({ darkMode }: AboutProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section
      id="about"
      className={`py-20 px-4 sm:px-6 lg:px-8 ${darkMode ? 'bg-gray-900' : 'bg-white'}`}
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2
            className={`text-3xl sm:text-4xl font-bold mb-4 ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}
          >
            About Me
          </h2>
          <div className={`h-1 w-20 mx-auto rounded ${darkMode ? 'bg-blue-500' : 'bg-blue-600'}`} />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Bio Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3
              className={`text-2xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}
            >
              Hello! I'm a CSE Student
            </h3>
            <p className={`mb-4 text-lg ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              I'm currently pursuing my Bachelor's degree in Computer Science & Engineering. I'm
              passionate about technology and love turning complex problems into simple, elegant
              solutions through code.
            </p>
            <p className={`mb-4 text-lg ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              My journey in computer science has equipped me with strong fundamentals in data
              structures, algorithms, and object-oriented programming. I enjoy building web
              applications and working on data analysis projects.
            </p>
            <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              I'm actively seeking internship and entry-level opportunities where I can contribute
              to meaningful projects and continue learning from experienced professionals.
            </p>
          </motion.div>

          {/* Info Cards */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <motion.div variants={itemVariants}>
              <Card
                className={`p-6 ${
                  darkMode
                    ? 'bg-gray-800 border-gray-700 hover:bg-gray-750'
                    : 'hover:shadow-lg'
                } transition-all`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`p-3 rounded-lg ${
                      darkMode ? 'bg-blue-900/50 text-blue-400' : 'bg-blue-100 text-blue-600'
                    }`}
                  >
                    <GraduationCap size={24} />
                  </div>
                  <div>
                    <h4
                      className={`text-xl font-bold mb-2 ${
                        darkMode ? 'text-white' : 'text-gray-900'
                      }`}
                    >
                      Education
                    </h4>
                    <p className={`font-semibold ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      Bachelor of Technology in Computer Science & Engineering
                    </p>
                    <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      AVN Institute of Engineering and Technology
                    </p>
                    <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      Expected Graduation: 2027
                    </p>
                    <p className={`text-sm mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      CGPA: 8.33/10
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Card
                className={`p-6 ${
                  darkMode
                    ? 'bg-gray-800 border-gray-700 hover:bg-gray-750'
                    : 'hover:shadow-lg'
                } transition-all`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`p-3 rounded-lg ${
                      darkMode ? 'bg-purple-900/50 text-purple-400' : 'bg-purple-100 text-purple-600'
                    }`}
                  >
                    <Target size={24} />
                  </div>
                  <div>
                    <h4
                      className={`text-xl font-bold mb-2 ${
                        darkMode ? 'text-white' : 'text-gray-900'
                      }`}
                    >
                      Career Goals
                    </h4>
                    <ul className={`space-y-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      <li>• Become a proficient full-stack developer</li>
                      <li>• Contribute to open-source projects</li>
                      <li>• Build scalable and user-friendly applications</li>
                      <li>• Continuously learn new technologies</li>
                    </ul>
                  </div>
                </div>
              </Card>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Card
                className={`p-6 ${
                  darkMode
                    ? 'bg-gray-800 border-gray-700 hover:bg-gray-750'
                    : 'hover:shadow-lg'
                } transition-all`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`p-3 rounded-lg ${
                      darkMode ? 'bg-green-900/50 text-green-400' : 'bg-green-100 text-green-600'
                    }`}
                  >
                    <Award size={24} />
                  </div>
                  <div>
                    <h4
                      className={`text-xl font-bold mb-2 ${
                        darkMode ? 'text-white' : 'text-gray-900'
                      }`}
                    >
                      Interests
                    </h4>
                    <p className={darkMode ? 'text-gray-300' : 'text-gray-700'}>
                      Data Science • Machine Learning • Problem Solving •
                      Competitive Programming
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}