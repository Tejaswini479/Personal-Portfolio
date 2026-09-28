import { motion } from 'motion/react';
import { Github, Linkedin, Mail, Download, Code } from 'lucide-react';
import { Button } from './ui/button';

interface HeroProps {
  darkMode: boolean;
}

export function Hero({ darkMode }: HeroProps) {
  const scrollToSection = (sectionId: string) => {
    const element = document.querySelector(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className={`min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 ${
        darkMode ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900' : 'bg-gradient-to-br from-blue-50 via-white to-purple-50'
      }`}
    >
      <div className="max-w-7xl mx-auto w-full">
        <div className="flex justify-center items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl"
          >
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className={`text-lg sm:text-xl mb-4 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`}
            >
              Hello, I'm
            </motion.h2>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className={`text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}
            >
              TEJASWINI MARUPAKA
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className={`text-xl sm:text-2xl mb-6 ${
                darkMode ? 'text-gray-300' : 'text-gray-700'
              }`}
            >
              CSE Student | Aspiring Software Engineer
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className={`text-base sm:text-lg mb-8 max-w-2xl mx-auto ${ 
                darkMode ? 'text-gray-400' : 'text-gray-600'
              }`}
            >
              Passionate about building innovative solutions through code. Exploring the world of
              software development, data structures, and web technologies.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="flex flex-wrap gap-4 mb-8 justify-center"
            >
              <Button
                onClick={() => scrollToSection('#projects')}
                className={`${
                  darkMode
                    ? 'bg-blue-600 hover:bg-blue-700 text-white'
                    : 'bg-blue-600 hover:bg-blue-700 text-white'
                }`}
              >
                <Code className="mr-2" size={18} />
                View Projects
              </Button>
              <Button
                onClick={() => scrollToSection('#resume')}
                variant="outline"
                className={darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-800' : ''}
              >
                <Download className="mr-2" size={18} />
                Download Resume
              </Button>
              <Button
                onClick={() => scrollToSection('#contact')}
                variant="outline"
                className={darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-800' : ''}
              >
                <Mail className="mr-2" size={18} />
                Contact Me
              </Button>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="flex gap-4 justify-center"
            >
              <a
                href="https://github.com/Tejaswini479"
                target="_blank"
                rel="noopener noreferrer"
                className={`p-3 rounded-full transition-all transform hover:scale-110 ${
                  darkMode
                    ? 'bg-gray-800 text-white hover:bg-gray-700'
                    : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                }`}
                aria-label="GitHub"
              >
                <Github size={24} />
              </a>
              <a
                href="https://www.linkedin.com/in/tejaswini-marupaka-59300a372"
                target="_blank"
                rel="noopener noreferrer"
                className={`p-3 rounded-full transition-all transform hover:scale-110 ${
                  darkMode
                    ? 'bg-gray-800 text-white hover:bg-gray-700'
                    : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                }`}
                aria-label="LinkedIn"
              >
                <Linkedin size={24} />
              </a>
              <a
                href="mailto:marupakatejaswini99@gmial.com"
                className={`p-3 rounded-full transition-all transform hover:scale-110 ${
                  darkMode
                    ? 'bg-gray-800 text-white hover:bg-gray-700'
                    : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                }`}
                aria-label="Email"
              >
                <Mail size={24} />
              </a>
            </motion.div>
          </motion.div>

          {/* Image/Illustration - REMOVED */}
        </div>
      </div>
    </section>
  );
}