import { motion } from 'motion/react';
import { Code2, Wrench, BookOpen } from 'lucide-react';
import { Card } from './ui/card';

interface SkillsProps {
  darkMode: boolean;
}

export function Skills({ darkMode }: SkillsProps) {
  const skillCategories = [
    {
      title: 'Programming Languages',
      icon: Code2,
      color: darkMode ? 'bg-blue-900/50 text-blue-400' : 'bg-blue-100 text-blue-600',
      skills: [
        { name: 'Python', level: 85 },
        { name: 'Java', level: 80 },
        { name: 'C', level: 75 },
        { name: 'JavaScript', level: 80 },
        { name: 'HTML/CSS', level: 90 },
      ],
    },
    {
      title: 'Tools & Technologies',
      icon: Wrench,
      color: darkMode ? 'bg-purple-900/50 text-purple-400' : 'bg-purple-100 text-purple-600',
      skills: [
        { name: 'Git & GitHub', level: 85 },
        { name: 'VS Code', level: 90 },
        { name: 'Jupyter Notebook', level: 80 },
        { name: 'MySQL', level: 75 },
        { name: 'React', level: 70 },
      ],
    },
    {
      title: 'Core Concepts',
      icon: BookOpen,
      color: darkMode ? 'bg-green-900/50 text-green-400' : 'bg-green-100 text-green-600',
      skills: [
        { name: 'Data Structures', level: 85 },
        { name: 'Algorithms', level: 80 },
        { name: 'OOP', level: 85 },
        { name: 'DBMS', level: 80 },
        { name: 'Web Development', level: 85 },
      ],
    },
  ];

  return (
    <section
      id="skills"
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
            Skills & Technologies
          </h2>
          <div className={`h-1 w-20 mx-auto rounded ${darkMode ? 'bg-blue-500' : 'bg-blue-600'}`} />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: categoryIndex * 0.2 }}
              >
                <Card
                  className={`p-6 h-full ${
                    darkMode
                      ? 'bg-gray-900 border-gray-700 hover:bg-gray-850'
                      : 'hover:shadow-xl'
                  } transition-all`}
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className={`p-3 rounded-lg ${category.color}`}>
                      <Icon size={24} />
                    </div>
                    <h3
                      className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}
                    >
                      {category.title}
                    </h3>
                  </div>

                  <div className="space-y-4">
                    {category.skills.map((skill, skillIndex) => (
                      <div key={skill.name}>
                        <div className="flex justify-between mb-2">
                          <span
                            className={`text-sm font-medium ${
                              darkMode ? 'text-gray-300' : 'text-gray-700'
                            }`}
                          >
                            {skill.name}
                          </span>
                          <span
                            className={`text-sm font-medium ${
                              darkMode ? 'text-gray-400' : 'text-gray-600'
                            }`}
                          >
                            {skill.level}%
                          </span>
                        </div>
                        <div
                          className={`h-2 rounded-full overflow-hidden ${
                            darkMode ? 'bg-gray-700' : 'bg-gray-200'
                          }`}
                        >
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: categoryIndex * 0.2 + skillIndex * 0.1 }}
                            className={`h-full rounded-full ${
                              darkMode ? 'bg-blue-500' : 'bg-blue-600'
                            }`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
