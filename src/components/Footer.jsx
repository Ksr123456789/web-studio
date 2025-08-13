import React from 'react';
import { Link } from 'react-router-dom';
import { Code2, Github, Linkedin, Twitter } from 'lucide-react';

const Footer = () => {
  const quickLinks = [
    { name: 'Home', href: '/' },
    { name: 'Explore', href: '/explore' },
    { name: 'Blog', href: '/blog' },
    { name: 'Contact', href: '/contact' }
  ];

  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Code2 className="h-8 w-8 text-cyan-400" />
              <span className="text-xl font-bold font-poppins">Web Studio</span>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Your central hub for curated web development resources, tools, and guides.
              Helping developers grow their skills and build amazing projects.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-cyan-400 transition-colors"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-cyan-400 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-cyan-400 transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold font-poppins mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-gray-300 hover:text-cyan-400 transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold font-poppins mb-4">Get In Touch</h3>
            <div className="space-y-2 text-sm text-gray-300">
              <p>
                <a
                  href="mailto:hello@webstudio.dev"
                  className="hover:text-cyan-400 transition-colors"
                >
                  hello@webstudio.dev
                </a>
              </p>
              <p>Building the future of web development</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm text-center md:text-left">
              © 2025 Web Studio. All rights reserved.
            </p>
            <p className="text-gray-400 text-xs text-center md:text-right max-w-md">
              Web Studio is a curated platform sharing third-party resources. All trademarks, 
              logos, and content belong to their respective owners. Links open in new tabs to original sources.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;