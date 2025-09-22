'use client';

import { useState, useEffect } from 'react';
import { Orbitron } from "next/font/google";

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["400", "700"],
});

const Footer = () => {
  const [isClient, setIsClient] = useState(false);
  const [particles, setParticles] = useState([]);
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    setIsClient(true);
    
    // Generate particles only on client side
    const particleArray = [...Array(50)].map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      animationDelay: Math.random() * 3,
      animationDuration: 2 + Math.random() * 3
    }));
    
    setParticles(particleArray);
  }, []);

  const footerLinks = {
    Services: [
      'AI Lead Generation',
      'Voice & Chat Agents',
      'Growth-Driven Websites',
      'Management Systems',
      'AI Automation Stack',
      'Digital Ecosystems'
    ],
    Company: [
      'About Us',
      'Our Mission',
      'Case Studies',
      'Careers',
      'Press Kit',
      'Partners'
    ],
    Resources: [
      'Documentation',
      'API Reference',
      'Tutorials',
      'Blog',
      'Webinars',
      'Support Center'
    ],
    Legal: [
      'Privacy Policy',
      'Terms of Service',
      'Cookie Policy',
      'GDPR Compliance',
      'Security',
      'Refund Policy'
    ]
  };

  const socialLinks = [
    { name: 'LinkedIn', icon: '💼', href: '#' },
    { name: 'Twitter', icon: '🐦', href: '#' },
    { name: 'GitHub', icon: '💻', href: '#' },
    { name: 'Discord', icon: '💬', href: '#' }
  ];

  return (
    <footer className={`${orbitron.className} relative bg-black text-white`}>
      {/* Background Effects - Only render on client */}
      {isClient && (
        <div className="absolute inset-0 overflow-hidden">
          {/* Animated Background Particles */}
          <div className="absolute inset-0 opacity-20">
            {particles.map((particle) => (
              <div
                key={particle.id}
                className="absolute w-1 h-1 bg-green-400 rounded-full animate-pulse"
                style={{
                  left: `${particle.left}%`,
                  top: `${particle.top}%`,
                  animationDelay: `${particle.animationDelay}s`,
                  animationDuration: `${particle.animationDuration}s`
                }}
              />
            ))}
          </div>
          
          {/* Gradient Orbs */}
          <div className="absolute -top-40 -left-40 w-80 h-80 bg-green-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-green-400/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
        </div>
      )}

      {/* Glass Effect Container */}
      <div className="relative">
        {/* Main Footer Content */}
        <div 
          className="backdrop-blur-xl border-t border-green-500/20 bg-gradient-to-br from-green-900/10 via-black/40 to-green-800/10"
          style={{
            background: `
              linear-gradient(135deg, 
                rgba(0, 255, 65, 0.05) 0%, 
                rgba(0, 0, 0, 0.8) 20%, 
                rgba(0, 0, 0, 0.9) 80%, 
                rgba(0, 255, 65, 0.05) 100%
              )
            `
          }}
        >
          <div className="max-w-7xl mx-auto px-8 py-16">
            <div className="grid grid-cols-1 lg:grid-cols-6 gap-12">
              
              {/* Brand Section */}
              <div className="lg:col-span-2 space-y-6">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-green-600 rounded-lg flex items-center justify-center">
                    <div className="w-6 h-6 bg-black rounded-sm flex items-center justify-center">
                      <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold bg-gradient-to-r from-green-400 to-green-300 bg-clip-text text-transparent">
                    ServeX AI
                  </h3>
                </div>
                
                <p className="text-gray-300 leading-relaxed text-sm">
                  Transforming businesses with cutting-edge AI automation. 
                  From lead generation to complete digital ecosystems, we build 
                  the future of intelligent business operations.
                </p>
                
                {/* Contact Info */}
                <div className="space-y-3">
                  <div className="flex items-center space-x-3 text-sm text-gray-400">
                    <div className="w-4 h-4 bg-green-400/20 rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    </div>
                    <span>contact@servexai.com</span>
                  </div>
                  <div className="flex items-center space-x-3 text-sm text-gray-400">
                    <div className="w-4 h-4 bg-green-400/20 rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    </div>
                    <span>+1 (555) AI-SERVE</span>
                  </div>
                </div>
              </div>

              {/* Links Sections */}
              {Object.entries(footerLinks).map(([category, links]) => (
                <div key={category} className="space-y-4">
                  <h4 className="text-lg font-semibold text-green-400 mb-4 relative">
                    {category}
                    <div className="absolute -bottom-1 left-0 w-8 h-0.5 bg-gradient-to-r from-green-400 to-transparent"></div>
                  </h4>
                  <ul className="space-y-3">
                    {links.map((link) => (
                      <li key={link}>
                        <a 
                          href="#" 
                          className="text-gray-400 hover:text-green-400 transition-all duration-300 text-sm hover:translate-x-1 block"
                        >
                          {link}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Newsletter Signup */}
            <div className="mt-16 pt-12 border-t border-green-500/20">
              <div className="max-w-2xl mx-auto text-center space-y-6">
                <h4 className="text-2xl font-bold text-white">
                  Stay Updated with AI Innovations
                </h4>
                <p className="text-gray-400">
                  Get the latest insights on AI automation, industry trends, and exclusive updates.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 px-4 py-3 bg-black/50 border border-green-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500/50 backdrop-blur-sm"
                  />
                  <button className="px-8 py-3 bg-gradient-to-r from-green-500 to-green-600 text-black font-semibold rounded-lg hover:from-green-400 hover:to-green-500 transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-green-400/25">
                    Subscribe
                  </button>
                </div>
              </div>
            </div>

            {/* Social Links & Bottom Bar */}
            <div className="mt-12 pt-8 border-t border-green-500/20 flex flex-col lg:flex-row justify-between items-center space-y-6 lg:space-y-0">
              {/* Social Links */}
              <div className="flex space-x-6">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    className="w-10 h-10 bg-green-500/10 hover:bg-green-500/20 border border-green-500/30 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-green-400/25 group"
                  >
                    <span className="text-lg group-hover:scale-110 transition-transform duration-300">
                      {social.icon}
                    </span>
                  </a>
                ))}
              </div>

              {/* Copyright */}
              <div className="text-center lg:text-right text-gray-500 text-sm">
                <p>© {currentYear} ServeX AI. All rights reserved.</p>
                <p className="mt-1 text-xs">
                  Powered by next-generation AI technology
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Accent Line */}
        <div className="h-1 bg-gradient-to-r from-transparent via-green-400 to-transparent"></div>
      </div>
    </footer>
  );
};

export default Footer;
