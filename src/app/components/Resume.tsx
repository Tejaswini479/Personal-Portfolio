import { motion } from 'motion/react';
import { Download, FileText, ExternalLink } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';

interface ResumeProps {
  darkMode: boolean;
}

export function Resume({ darkMode }: ResumeProps) {
  const handleDownload = () => {
    // Create a link element and trigger download
    const link = document.createElement('a');
    link.href = '/Tejaswini_Marupaka_Resume.pdf';
    link.download = 'Tejaswini_Marupaka_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleView = () => {
    // Open resume in a new tab
    window.open('/Tejaswini_Marupaka_Resume.pdf', '_blank');
  };

  const resumeHighlights = [
    {
      title: 'Education',
      items: ['B.Tech in Computer Science & Engineering', 'CGPA: 8.33/10', 'Expected: 2026'],
    },
    {
      title: 'Technical Skills',
      items: [
        'Languages: Python, Java, C, JavaScript',
        'Web: HTML, CSS, React, Node.js',
        'Tools: Git, VS Code, MySQL',
      ],
    },
    {
      title: 'Projects',
      items: [
        'IMDb Data Analysis using Python',
        'Web Scraping Application',
        'Blood Bank Management System',
      ],
    },
    {
      title: 'Certifications',
      items: [
        'AI Fundamentals - IBM SkillBuild (March 2025)',
        'Python101 for Data Science - IBM (June 2025)',
        'Python Essentials 1 - Cisco Networking Academy (July 2025)',
        'Python Essentials 2 - Cisco Networking Academy (August 2025)',
        'SQL Analytics and BI on Databricks - Databricks | Simplilearn (December 2025)',
      ],
    },
  ];

  return (
    <section
      id="resume"
      className={`py-20 px-4 sm:px-6 lg:px-8 ${darkMode ? 'bg-gray-800' : 'bg-gray-50'}`}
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
            Resume
          </h2>
          <div className={`h-1 w-20 mx-auto rounded ${darkMode ? 'bg-blue-500' : 'bg-blue-600'}`} />
          <p className={`mt-4 text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Download or view my complete resume
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Resume Preview Card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1"
          >
            <Card
              className={`p-8 text-center ${
                darkMode
                  ? 'bg-gradient-to-br from-gray-900 to-gray-800 border-gray-700'
                  : 'bg-gradient-to-br from-blue-50 to-purple-50'
              }`}
            >
              <div
                className={`w-32 h-32 mx-auto mb-6 rounded-full flex items-center justify-center ${
                  darkMode ? 'bg-gray-700' : 'bg-white shadow-lg'
                }`}
              >
                <FileText
                  size={64}
                  className={darkMode ? 'text-blue-400' : 'text-blue-600'}
                />
              </div>
              <h3
                className={`text-2xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}
              >
                My Resume
              </h3>
              <p className={`mb-6 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Download my resume to learn more about my qualifications and experience
              </p>
              <div className="space-y-3">
                <Button
                  onClick={handleDownload}
                  className={`w-full ${
                    darkMode
                      ? 'bg-blue-600 hover:bg-blue-700 text-white'
                      : 'bg-blue-600 hover:bg-blue-700 text-white'
                  }`}
                >
                  <Download className="mr-2" size={18} />
                  Download Resume
                </Button>
                <Button
                  onClick={handleView}
                  variant="outline"
                  className={`w-full ${
                    darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : ''
                  }`}
                >
                  <ExternalLink className="mr-2" size={18} />
                  View Online
                </Button>
              </div>
            </Card>
          </motion.div>

          {/* Resume Highlights */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {resumeHighlights.map((section, index) => (
                <motion.div
                  key={section.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card
                    className={`p-6 h-full ${
                      darkMode
                        ? 'bg-gray-900 border-gray-700 hover:bg-gray-850'
                        : 'hover:shadow-lg'
                    } transition-all`}
                  >
                    <h4
                      className={`text-xl font-bold mb-4 ${
                        darkMode ? 'text-white' : 'text-gray-900'
                      }`}
                    >
                      {section.title}
                    </h4>
                    <ul className={`space-y-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      {section.items.map((item, itemIndex) => (
                        <li key={itemIndex} className="flex items-start">
                          <span className={`mr-2 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`}>
                            •
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <Card
            className={`p-6 ${
              darkMode ? 'bg-gray-900 border-gray-700' : 'bg-white'
            }`}
          >
            <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              💼 <strong>Open to opportunities:</strong> Internships and entry-level software
              engineering positions
            </p>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}