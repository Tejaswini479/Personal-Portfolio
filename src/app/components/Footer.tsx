import { Github, Linkedin, Mail, Heart } from 'lucide-react';

interface FooterProps {
  darkMode: boolean;
}

export function Footer({ darkMode }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: Github,
      url: 'https://github.com/Tejaswini479',
      label: 'GitHub',
    },
    {
      icon: Linkedin,
      url: 'https://www.linkedin.com/in/tejaswini-marupaka-59300a372',
      label: 'LinkedIn',
    },
    {
      icon: Mail,
      url: 'mailto:marupakatejaswini99@gmial.com',
      label: 'Email',
    },
  ];

  return (
    <footer
      className={`py-8 px-4 sm:px-6 lg:px-8 ${
        darkMode ? 'bg-gray-950 border-t border-gray-800' : 'bg-gray-100 border-t border-gray-200'
      }`}
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Copyright */}
          <div className={`text-center md:text-left ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            <p className="flex items-center justify-center md:justify-start gap-2">
              © {currentYear} Tejaswini Marupaka. Made with{' '}
              <Heart size={16} className="text-red-500 fill-current" /> for opportunities
            </p>
          </div>

          {/* Social Links */}
          <div className="flex gap-4">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-2 rounded-lg transition-all transform hover:scale-110 ${
                    darkMode
                      ? 'bg-gray-800 text-gray-400 hover:text-white hover:bg-gray-700'
                      : 'bg-white text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                  aria-label={social.label}
                >
                  <Icon size={20} />
                </a>
              );
            })}
          </div>
        </div>

        {/* Additional Info */}
        <div
          className={`mt-6 pt-6 border-t text-center text-sm ${
            darkMode ? 'border-gray-800 text-gray-500' : 'border-gray-200 text-gray-500'
          }`}
        >
          <p>Built with React, TypeScript, Tailwind CSS, and Motion</p>
        </div>
      </div>
    </footer>
  );
}