'use client';

import { useEffect, useState } from 'react';
import { Orbitron } from "next/font/google";
import Solutions from '@/components/Solutions'; // Import the Solutions component
import AIServicesSection from '@/components/AIServicesSection';
import BeforeAfterSection from '@/components/BeforeAfterSection';
import Footer from '@/components/Footer';

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["400", "700"],
});

export default function UnicornStudioPage() {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typewriterText, setTypewriterText] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Words to cycle through
  const rotatingWords = ['businesses', 'startups', 'enterprises', 'brands', 'companies'];

  // Typewriter text
  const fullTypewriterText = "We build end-to-end digital ecosystems that transform how your business grows";

  useEffect(() => {
    // Initialize UnicornStudio script
    if (!window.UnicornStudio) {
      window.UnicornStudio = { isInitialized: false };

      const script = document.createElement("script");
      script.src = "https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@v1.4.31/dist/unicornStudio.umd.js";
      script.onload = function () {
        if (!window.UnicornStudio.isInitialized) {
          UnicornStudio.init();
          window.UnicornStudio.isInitialized = true;
        }
      };

      (document.head || document.body).appendChild(script);
    }

    // Watermark removal CSS and logic (same as before)
    const hideBrandingCSS = `
      [data-us-project] div[style*="position: absolute"],
      [data-us-project] div[style*="position: fixed"],
      [data-us-project] > div:last-child,
      [data-us-project] div[style*="bottom"],
      [data-us-project] div[style*="z-index"],
      div[class*="watermark"],
      div[class*="badge"],
      div[class*="branding"],
      a[href*="unicorn.studio"],
      *[href*="unicorn.studio"] {
        display: none !important;
        visibility: hidden !important;
        opacity: 0 !important;
        pointer-events: none !important;
      }

      [data-us-project] *:not(canvas):not(script):not(style) {
        font-size: 0 !important;
        color: transparent !important;
      }

      [data-us-project] canvas {
        font-size: initial !important;
        color: initial !important;
        display: block !important;
        visibility: visible !important;
        opacity: 1 !important;
      }
    `;

    const styleSheet = document.createElement("style");
    styleSheet.textContent = hideBrandingCSS;
    document.head.appendChild(styleSheet);

    const removeWatermarks = () => {
      const allElements = document.querySelectorAll('[data-us-project] *');
      allElements.forEach(element => {
        const text = (element.textContent || element.innerText || '').toLowerCase();
        const tagName = element.tagName?.toLowerCase();

        if (tagName === 'canvas' || tagName === 'script' || tagName === 'style') {
          return;
        }

        if (
          text.includes('made with') ||
          text.includes('unicorn') ||
          text.includes('studio') ||
          element.href?.includes('unicorn.studio')
        ) {
          element.remove();
        }
      });
    };

    const interval = setInterval(removeWatermarks, 1000);
    setTimeout(() => clearInterval(interval), 10000);

    return () => clearInterval(interval);
  }, []);

  // Typewriter effect for main text
  useEffect(() => {
    let timeout;
    let currentIndex = 0;

    const typeWriter = () => {
      if (currentIndex < fullTypewriterText.length) {
        setTypewriterText(fullTypewriterText.slice(0, currentIndex + 1));
        currentIndex++;
        timeout = setTimeout(typeWriter, 50);
      }
    };

    // Start typing after a short delay
    timeout = setTimeout(typeWriter, 1000);

    return () => clearTimeout(timeout);
  }, []);

  // Word rotation effect
  useEffect(() => {
    const rotateWords = () => {
      const currentWord = rotatingWords[currentWordIndex];

      if (!isDeleting) {
        // Typing the word
        if (displayText.length < currentWord.length) {
          setDisplayText(currentWord.slice(0, displayText.length + 1));
        } else {
          // Word is complete, wait then start deleting
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        // Deleting the word
        if (displayText.length > 0) {
          setDisplayText(displayText.slice(0, -1));
        } else {
          // Word is deleted, move to next word
          setIsDeleting(false);
          setCurrentWordIndex((prev) => (prev + 1) % rotatingWords.length);
        }
      }
    };

    const timeout = setTimeout(rotateWords, isDeleting ? 50 : 150);
    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, currentWordIndex, rotatingWords]);

  const techStack = [
    'Next.js', 'React', 'TypeScript', 'Node.js', 'Python', 'TensorFlow',
    'OpenAI', 'MongoDB', 'PostgreSQL', 'Redis', 'Docker', 'AWS',
    'Vercel', 'GitHub', 'Figma', 'Tailwind CSS', 'Express.js', 'FastAPI'
  ];

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <div className={`page-container ${orbitron.className}`}>
      {/* Navigation Header */}
      <nav className="navigation-header">
        {/* Logo */}
        <div className="logo-container">
          <div className="logo-glow">
            <img
              src="/logo.png"
              alt="ServexAI Logo"
              className="logo-image"
            />
          </div>
        </div>

        {/* Hamburger Menu */}
        <div className="menu-container">
          <button
            className={`hamburger-menu ${isMenuOpen ? 'active' : ''}`}
            onClick={toggleMenu}
          >
            <span className="hamburger-line line1"></span>
            <span className="hamburger-line line2"></span>
            <span className="hamburger-line line3"></span>
          </button>
        </div>
      </nav>

      {/* Slide Out Menu Overlay */}
      <div className={`slide-menu-overlay ${isMenuOpen ? 'open' : ''}`}>
        <div className="slide-menu-content">
          <div className="menu-header">
            <button className="close-button" onClick={closeMenu}>
              <span className="close-line close-line1"></span>
              <span className="close-line close-line2"></span>
            </button>
          </div>

          <nav className="slide-menu-nav">
            <a href="#home" className="menu-link" onClick={closeMenu} style={{ '--stagger': 0 }}>
              <span className="menu-text">
                <span className="menu-text-item">Home</span>
                <span className="menu-text-item">Home</span>
              </span>
            </a>
            <a href="#services" className="menu-link" onClick={closeMenu} style={{ '--stagger': 1 }}>
              <span className="menu-text">
                <span className="menu-text-item">Services</span>
                <span className="menu-text-item">Services</span>
              </span>
            </a>
            <a href="#portfolio" className="menu-link" onClick={closeMenu} style={{ '--stagger': 2 }}>
              <span className="menu-text">
                <span className="menu-text-item">Portfolio</span>
                <span className="menu-text-item">Portfolio</span>
              </span>
            </a>
            <a href="#about" className="menu-link" onClick={closeMenu} style={{ '--stagger': 3 }}>
              <span className="menu-text">
                <span className="menu-text-item">About</span>
                <span className="menu-text-item">About</span>
              </span>
            </a>
            <a href="#contact" className="menu-link" onClick={closeMenu} style={{ '--stagger': 4 }}>
              <span className="menu-text">
                <span className="menu-text-item">Contact</span>
                <span className="menu-text-item">Contact</span>
              </span>
            </a>
          </nav>
        </div>
      </div>

      {/* UnicornStudio Hero Section with Text Overlay */}
      <section className="hero-section">
        <div
          data-us-project="rHeXb2rq2sT0qFBSXTtj"
          style={{
            width: '1440px',
            height: '900px',
            maxWidth: '100%',
            margin: '0 auto',
            position: 'relative'
          }}
        />

        {/* Left Side Text Overlay */}
        <div className="hero-text-overlay">
          <div className="hero-content">
            <h1 className="hero-title">
              <span className="company-name">SERVEX.AI</span>
            </h1>

            <div className="hero-subtitle">
              <span className="typewriter-text">
                {typewriterText}
                <span className="cursor">|</span>
              </span>
            </div>

            <div className="hero-dynamic-text">
              Empowering <span className="rotating-word">{displayText}</span><span className="word-cursor">|</span> with AI-powered solutions
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack Scrolling Section */}
      <section className="tech-stack-section">
        <div className="tech-stack-container">
          <div className="tech-stack-scroll">
            {[...techStack, ...techStack, ...techStack].map((tech, index) => (
              <div key={index} className="tech-item">
                {tech}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="stats-section">
        <div className="stats-container">
          <div className="stats-header">
            <h2>POWERING THE WORLD'S MOST FOCUSED PRODUCT TEAMS</h2>
          </div>

          <div className="company-logos">
            <div className="logo-item">NexusLabs</div>
            <div className="logo-item">DataSync</div>
            <div className="logo-item">VantApp</div>
            <div className="logo-item">CloudBase</div>
            <div className="logo-item">InnovateTech</div>
            <div className="logo-item">FlowState</div>
            <div className="logo-item">TechFlow</div>
          </div>

          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">$2,500,000</div>
              <div className="stat-label">Money Managed</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">50,000</div>
              <div className="stat-label">Active Users</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">98.7%</div>
              <div className="stat-label">Success Rate</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">24/7</div>
              <div className="stat-label">AI Support</div>
            </div>
          </div>
        </div>

      </section>

      {/* Solutions Section - NEW ADDITION */}
      <Solutions />
      <AIServicesSection />
      <BeforeAfterSection />



      <Footer />
      <style jsx>{`
        .page-container {
          width: 100%;
          min-height: 100vh;
          background: #000;
          color: #fff;
        }
        
        .navigation-header {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 1000;
          padding: 15px 40px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: transparent;
          backdrop-filter: blur(15px);
          border-bottom: 1px solid rgba(0, 255, 65, 0.1);
          height: 90px;
          transition: all 0.3s ease;
        }
        
        .navigation-header::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.1);
          backdrop-filter: blur(20px);
          z-index: -1;
        }
        
        .logo-container {
          display: flex;
          align-items: center;
        }
        
        .logo-glow {
          position: relative;
          width: 80px;
          height: 80px;
          border-radius: 50%;
          background: rgba(0, 255, 65, 0.1);
          display: flex;
          align-items: center;
          justify-content: center;
          border: 2px solid #00ff41;
          box-shadow: 
            0 0 25px rgba(0, 255, 65, 0.4),
            inset 0 0 25px rgba(0, 255, 65, 0.1);
          animation: logo-pulse 3s ease-in-out infinite;
          transition: all 0.3s ease;
          overflow: hidden;
        }
        
        .logo-glow:hover {
          box-shadow: 
            0 0 35px rgba(0, 255, 65, 0.7),
            inset 0 0 35px rgba(0, 255, 65, 0.2);
          transform: scale(1.05);
        }
        
        @keyframes logo-pulse {
          0%, 100% {
            box-shadow: 
              0 0 25px rgba(0, 255, 65, 0.4),
              inset 0 0 25px rgba(0, 255, 65, 0.1);
          }
          50% {
            box-shadow: 
              0 0 45px rgba(0, 255, 65, 0.6),
              inset 0 0 35px rgba(0, 255, 65, 0.2);
          }
        }
        
        .logo-image {
          width: 120px;
          height: 120px;
          object-fit: cover;
          object-position: center;
          filter: drop-shadow(0 0 15px rgba(0, 255, 65, 0.6));
          transition: all 0.3s ease;
        }
        
        .logo-glow:hover .logo-image {
          filter: drop-shadow(0 0 20px rgba(0, 255, 65, 0.9));
          transform: scale(1.05);
        }
        
        .menu-container {
          position: relative;
        }
        
        .hamburger-menu {
          width: 60px;
          height: 60px;
          background: transparent;
          border: 2px solid #00ff41;
          border-radius: 8px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
          box-shadow: 0 0 20px rgba(0, 255, 65, 0.3);
          gap: 4px;
        }
        
        .hamburger-menu:hover {
          box-shadow: 0 0 30px rgba(0, 255, 65, 0.6);
          transform: scale(1.05);
          border-color: rgba(0, 255, 65, 0.8);
        }
        
        .hamburger-line {
          width: 24px;
          height: 2px;
          background: #00ff41;
          transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);
          border-radius: 2px;
          transform-origin: center;
          box-shadow: 0 0 8px rgba(0, 255, 65, 0.5);
        }
        
        .hamburger-menu.active .line1 {
          transform: rotate(45deg) translate(6px, 6px);
          width: 20px;
        }
        
        .hamburger-menu.active .line2 {
          opacity: 0;
          transform: scaleX(0);
        }
        
        .hamburger-menu.active .line3 {
          transform: rotate(-45deg) translate(6px, -6px);
          width: 20px;
        }
        
        .slide-menu-overlay {
          position: fixed;
          top: 0;
          right: -100%;
          width: 400px;
          height: 100vh;
          background: linear-gradient(135deg, rgba(0, 0, 0, 0.95) 0%, rgba(0, 20, 0, 0.95) 100%);
          backdrop-filter: blur(20px);
          border-left: 1px solid rgba(0, 255, 65, 0.2);
          z-index: 999;
          transition: all 0.5s cubic-bezier(0.25, 0.8, 0.25, 1);
          box-shadow: -10px 0 30px rgba(0, 0, 0, 0.5);
        }
        
        .slide-menu-overlay.open {
          right: 0;
        }
        
        .slide-menu-content {
          height: 100%;
          display: flex;
          flex-direction: column;
          padding: 30px;
        }
        
        .menu-header {
          display: flex;
          justify-content: flex-end;
          margin-bottom: 60px;
        }
        
        .close-button {
          width: 40px;
          height: 40px;
          background: transparent;
          border: none;
          cursor: pointer;
          position: relative;
          transition: all 0.3s ease;
        }
        
        .close-button:hover {
          transform: rotate(90deg);
        }
        
        .close-line {
          position: absolute;
          width: 24px;
          height: 2px;
          background: #00ff41;
          top: 50%;
          left: 50%;
          border-radius: 2px;
          box-shadow: 0 0 8px rgba(0, 255, 65, 0.5);
          transition: all 0.3s ease;
        }
        
        .close-line1 {
          transform: translate(-50%, -50%) rotate(45deg);
        }
        
        .close-line2 {
          transform: translate(-50%, -50%) rotate(-45deg);
        }
        
        .slide-menu-nav {
          display: flex;
          flex-direction: column;
          gap: 20px;
          flex: 1;
          justify-content: center;
        }
        
        .menu-link {
          position: relative;
          display: block;
          padding: 20px 0;
          text-decoration: none;
          color: #fff;
          font-size: 1.8rem;
          font-weight: 500;
          letter-spacing: 2px;
          text-transform: uppercase;
          overflow: hidden;
          opacity: 0;
          transform: translateX(50px);
          transition: all 0.5s cubic-bezier(0.25, 0.8, 0.25, 1);
        }
        
        .slide-menu-overlay.open .menu-link {
          opacity: 1;
          transform: translateX(0);
          transition-delay: calc(0.1s + (0.1s * var(--stagger)));
        }
        
        .menu-text {
          position: relative;
          display: block;
          height: 1.2em;
          overflow: hidden;
        }
        
        .menu-text-item {
          position: absolute;
          display: block;
          width: 100%;
          height: 100%;
          transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);
        }
        
        .menu-text-item:first-child {
          transform: translateY(0);
        }
        
        .menu-text-item:last-child {
          transform: translateY(100%);
          color: #00ff41;
          text-shadow: 0 0 10px rgba(0, 255, 65, 0.5);
        }
        
        .menu-link:hover .menu-text-item:first-child {
          transform: translateY(-100%);
        }
        
        .menu-link:hover .menu-text-item:last-child {
          transform: translateY(0);
        }
        
        .hero-section {
          width: 100%;
          height: 100vh;
          overflow: hidden;
          position: relative;
          background: #000;
          margin-top: 0;
        }
        
        .hero-text-overlay {
          position: absolute;
          top: 90px;
          left: 0;
          width: 50%;
          height: calc(100vh - 90px);
          display: flex;
          align-items: center;
          justify-content: flex-start;
          padding: 0 60px;
          z-index: 10;
          background: linear-gradient(90deg, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.7) 70%, transparent 100%);
        }
        
        .hero-content {
          max-width: 600px;
        }
        
        .hero-title {
          margin-bottom: 2rem;
        }
        
        .company-name {
          font-size: 4.2rem;
          font-weight: 700;
          color: #00ff41;
          letter-spacing: 6px;
          text-shadow: 
            0 0 10px rgba(0, 255, 65, 0.3),
            2px 2px 4px rgba(0, 0, 0, 0.8),
            -1px 0 black, 0 1px black, 1px 0 black, 0 -1px black;
          animation: glow-pulse 2s ease-in-out infinite alternate;
          white-space: nowrap;
        }
        
        @keyframes glow-pulse {
          from {
            text-shadow: 
              0 0 10px rgba(0, 255, 65, 0.3),
              2px 2px 4px rgba(0, 0, 0, 0.8),
              -1px 0 black, 0 1px black, 1px 0 black, 0 -1px black;
          }
          to {
            text-shadow: 
              0 0 20px rgba(0, 255, 65, 0.5),
              2px 2px 4px rgba(0, 0, 0, 0.8),
              -1px 0 black, 0 1px black, 1px 0 black, 0 -1px black;
          }
        }
        
        .hero-subtitle {
          font-size: 1.1rem;
          margin-bottom: 1.5rem;
          min-height: 50px;
          display: flex;
          align-items: center;
        }
        
        .typewriter-text {
          color: #fff;
          font-weight: 400;
          letter-spacing: 0.5px;
          text-shadow: 
            2px 2px 4px rgba(0, 0, 0, 0.8),
            -1px 0 black, 0 1px black, 1px 0 black, 0 -1px black;
        }
        
        .cursor {
          color: #00ff41;
          animation: blink 1s infinite;
        }
        
        @keyframes blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0; }
        }
        
        .hero-dynamic-text {
          font-size: 1.3rem;
          color: #fff;
          font-weight: 400;
          letter-spacing: 0.5px;
          text-shadow: 
            2px 2px 4px rgba(0, 0, 0, 0.8),
            -1px 0 black, 0 1px black, 1px 0 black, 0 -1px black;
        }
        
        .rotating-word {
          color: #00ff41;
          font-weight: 700;
          min-width: 120px;
          display: inline-block;
          text-align: left;
        }
        
        .word-cursor {
          color: #00ff41;
          animation: blink 1s infinite;
        }
        
        .tech-stack-section {
          width: 100%;
          background: #000;
          padding: 60px 0;
          overflow: hidden;
          border-top: 1px solid #1a1a1a;
          border-bottom: 1px solid #1a1a1a;
        }
        
        .tech-stack-container {
          width: 100%;
          overflow: hidden;
        }
        
        .tech-stack-scroll {
          display: flex;
          animation: scroll-seamless 25s linear infinite;
          gap: 3rem;
          width: calc(300% + 9rem);
        }
        
        .tech-stack-scroll:hover {
          animation-play-state: paused;
        }
        
        .tech-item {
          white-space: nowrap;
          font-size: 1.2rem;
          color: #00ff41;
          font-weight: 400;
          letter-spacing: 2px;
          padding: 0.8rem 1.5rem;
          border: 1px solid #1a4d1a;
          background: rgba(0, 255, 65, 0.03);
          border-radius: 8px;
          min-width: fit-content;
          text-transform: uppercase;
          transition: all 0.3s ease;
          flex-shrink: 0;
        }
        
        .tech-item:hover {
          border-color: #00ff41;
          background: rgba(0, 255, 65, 0.08);
        }
        
        @keyframes scroll-seamless {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-33.33%);
          }
        }
        
        .stats-section {
          width: 100%;
          background: #000;
          padding: 100px 0;
          position: relative;
        }
        
        .stats-container {
          max-width: 1400px;
          margin: 0 auto;
          padding: 0 20px;
          text-align: center;
        }
        
        .stats-header h2 {
          font-size: 1rem;
          letter-spacing: 3px;
          color: #666;
          text-transform: uppercase;
          margin-bottom: 4rem;
          font-weight: 400;
        }
        
        .company-logos {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 4rem;
          margin-bottom: 6rem;
          flex-wrap: wrap;
        }
        
        .logo-item {
          font-size: 1.1rem;
          color: #444;
          letter-spacing: 1px;
          font-weight: 400;
          transition: color 0.3s ease;
        }
        
        .logo-item:hover {
          color: #00ff41;
        }
        
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 4rem;
          margin-top: 4rem;
        }
        
        .stat-item {
          text-align: center;
          padding: 2rem 0;
        }
        
        .stat-number {
          font-size: 3.5rem;
          font-weight: 700;
          color: #00ff41;
          margin-bottom: 1rem;
          letter-spacing: -1px;
          line-height: 1;
        }
        
        .stat-label {
          font-size: 0.9rem;
          color: #888;
          text-transform: uppercase;
          letter-spacing: 2px;
          font-weight: 400;
        }
        
        @media (max-width: 1024px) {
          .slide-menu-overlay {
            width: 350px;
          }
          
          .hero-text-overlay {
            top: 80px;
            width: 100%;
            height: calc(100vh - 80px);
            background: rgba(0,0,0,0.8);
            padding: 0 30px;
            justify-content: center;
            text-align: center;
          }
          
          .company-name {
            font-size: 2.8rem;
            letter-spacing: 3px;
          }
          
          .hero-subtitle {
            font-size: 1rem;
          }
          
          .hero-dynamic-text {
            font-size: 1.1rem;
          }
          
          .tech-stack-section {
            padding: 40px 0;
          }
          
          .tech-item {
            font-size: 1rem;
            padding: 0.6rem 1.2rem;
          }
          
          .stats-section {
            padding: 60px 0;
          }
          
          .stats-header h2 {
            font-size: 0.9rem;
            margin-bottom: 3rem;
          }
          
          .company-logos {
            gap: 2rem;
            margin-bottom: 4rem;
          }
          
          .logo-item {
            font-size: 1rem;
          }
          
          .stats-grid {
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 3rem;
          }
          
          .stat-number {
            font-size: 2.5rem;
          }
          
          .stat-label {
            font-size: 0.8rem;
          }
        }
        
        @media (max-width: 480px) {
          .company-name {
            font-size: 2.2rem;
            letter-spacing: 2px;
          }
        }
      `}</style>
    </div>
  );
}