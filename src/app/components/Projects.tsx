import { motion } from 'motion/react';
import { Github } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';

interface ProjectsProps {
  darkMode: boolean;
}

export function Projects({ darkMode }: ProjectsProps) {
  const projects = [
    {
      title: 'IMDb Data Analysis',
      description:
        'Comprehensive data analysis project exploring movie trends, ratings, and patterns using Python libraries like Pandas, NumPy, and Matplotlib. Extracted insights from large datasets.',
      technologies: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Jupyter'],
      github: 'https://github.com/Tejaswini479/IMDb_project.git',
      color: darkMode ? 'from-blue-900 to-blue-800' : 'from-blue-100 to-blue-200',
    },
    {
      title: 'Web Scraping Project',
      description:
        'Automated web scraper built with Python and BeautifulSoup to extract and process data from e-commerce websites. Implements data cleaning and storage in CSV format.',
      technologies: ['Python', 'BeautifulSoup', 'Requests', 'CSV', 'Pandas'],
      github: 'https://github.com/Tejaswini479',
      color: darkMode ? 'from-purple-900 to-purple-800' : 'from-purple-100 to-purple-200',
    },
    {
      title: 'Blood Bank Management System',
      description:
        'Full-stack web application for managing blood bank operations including donor registration, blood inventory tracking, and request management. Built with modern web technologies.',
      technologies: ['HTML', 'CSS', 'JavaScript', 'MySQL', 'PHP'],
      github: 'https://github.com/Tejaswini479/BloodLink_Project.git',
      color: darkMode ? 'from-red-900 to-red-800' : 'from-red-100 to-red-200',
    },
    {
      title: 'Portfolio Website',
      description:
        'Personal portfolio website showcasing projects, skills, and experience. Features responsive design, dark mode, and smooth animations using modern web technologies.',
      technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Motion'],
      github: 'https://github.com/Tejaswini479',
      color: darkMode ? 'from-green-900 to-green-800' : 'from-green-100 to-green-200',
    },
  ];

  return (
    <section
      id="projects"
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
            Featured Projects
          </h2>
          <div className={`h-1 w-20 mx-auto rounded ${darkMode ? 'bg-blue-500' : 'bg-blue-600'}`} />
          <p className={`mt-4 text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Here are some of my recent projects that showcase my skills and experience
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <Card
                className={`h-full overflow-hidden ${
                  darkMode
                    ? 'bg-gray-800 border-gray-700 hover:bg-gray-750'
                    : 'hover:shadow-2xl'
                } transition-all group`}
              >
                {/* Gradient Header */}
                <div className={`h-2 bg-gradient-to-r ${project.color}`} />

                <div className="p-6">
                  <h3
                    className={`text-2xl font-bold mb-3 ${
                      darkMode ? 'text-white' : 'text-gray-900'
                    }`}
                  >
                    {project.title}
                  </h3>
                  <p className={`mb-4 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className={`px-3 py-1 text-sm rounded-full ${
                          darkMode
                            ? 'bg-gray-700 text-gray-300'
                            : 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-4">
                    <Button
                      variant="outline"
                      size="sm"
                      className={`flex-1 ${
                        darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : ''
                      }`}
                      onClick={() => window.open(project.github, '_blank')}
                    >
                      <Github className="mr-2" size={16} />
                      GitHub
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}