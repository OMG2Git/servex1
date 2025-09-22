import React, { useState, useEffect, useRef } from 'react';

const AIServicesSection = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const sectionRef = useRef(null);
  const animationRef = useRef(null);

  // More complex flow with 7 steps
  const flowSteps = [
    {
      id: 1,
      icon: "https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.0/icons/cloud-upload.svg",
      title: "Data Input"
    },
    {
      id: 2,
      icon: "https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.0/icons/funnel.svg",
      title: "Preprocessing"
    },
    {
      id: 3,
      icon: "https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.0/icons/diagram-3.svg",
      title: "Feature Extract"
    },
    {
      id: 4,
      icon: "https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.0/icons/cpu-fill.svg",
      title: "AI Processing"
    },
    {
      id: 5,
      icon: "https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.0/icons/bar-chart.svg",
      title: "Analysis"
    },
    {
      id: 6,
      icon: "https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.0/icons/shield-check.svg",
      title: "Validation"
    },
    {
      id: 7,
      icon: "https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.0/icons/download.svg",
      title: "Output"
    }
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        const scrollProgress = Math.max(0, Math.min(1, (windowHeight - rect.top) / windowHeight));
        
        if (scrollProgress > 0.1) {
          const stepProgress = Math.floor(scrollProgress * flowSteps.length);
          setCurrentStep(Math.min(stepProgress, flowSteps.length - 1));
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Auto-advance animation when not scrolling
    if (animationRef.current) {
      clearInterval(animationRef.current);
    }

    animationRef.current = setInterval(() => {
      setCurrentStep(prev => (prev + 1) % flowSteps.length);
    }, 1500);

    return () => {
      if (animationRef.current) {
        clearInterval(animationRef.current);
      }
    };
  }, []);

  return (
    <div className="ai-services-section" ref={sectionRef}>
      {/* Title and Subtitle Section */}
      <div className="section-header">
        <h1 className="main-title">
          <span className="title-highlight">OUR SERVICES</span>
        </h1>
        <p className="subtitle">
          Building AI-Powered Digital Ecosystems That Transform How Businesses Grow
        </p>
      </div>

      {/* Container for all three boxes */}
      <div className="services-grid">
        {/* Left column - two stacked boxes */}
        <div className="left-column">
          {/* Top left box with complex flow diagram */}
          <div className="service-box top-left">
            <div className="blur-overlay"></div>
            <div className="flow-container">
              {/* First row */}
              <div className="flow-row">
                {flowSteps.slice(0, 4).map((step, index) => (
                  <div key={step.id} className="flow-step">
                    {/* Step circle */}
                    <div className={`step-circle ${index <= currentStep ? 'active' : ''}`}>
                      <img 
                        src={step.icon} 
                        alt={step.title}
                        className="step-icon"
                      />
                    </div>
                    
                    {/* Horizontal connection line */}
                    {index < 3 && (
                      <div className="connection-line horizontal">
                        <div 
                          className={`line-fill ${index < currentStep ? 'filled' : ''}`}
                          style={{
                            animationDelay: `${index * 0.3}s`
                          }}
                        ></div>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Vertical connection - Always visible, fills when step 4 is reached */}
              <div className="vertical-connector">
                <div className="connection-line vertical">
                  <div className={`line-fill ${currentStep >= 4 ? 'filled' : ''}`}></div>
                </div>
              </div>

              {/* Second row (reversed) */}
              <div className="flow-row reversed">
                {flowSteps.slice(4, 7).map((step, index) => {
                  const actualIndex = index + 4;
                  return (
                    <div key={step.id} className="flow-step">
                      {/* Horizontal connection line (before circle in reversed row) */}
                      {index < 2 && (
                        <div className="connection-line horizontal">
                          <div 
                            className={`line-fill ${actualIndex < currentStep ? 'filled' : ''}`}
                            style={{
                              animationDelay: `${actualIndex * 0.3}s`
                            }}
                          ></div>
                        </div>
                      )}

                      {/* Step circle */}
                      <div className={`step-circle ${actualIndex <= currentStep ? 'active' : ''}`}>
                        <img 
                          src={step.icon} 
                          alt={step.title}
                          className="step-icon"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
          
          {/* Bottom left box with laptop mockup */}
          <div className="service-box bottom-left">
            <div className="blur-overlay"></div>
            <div className="laptop-mockup-container">
              {/* Laptop Mockup */}
              <div className="laptop-frame">
                {/* Laptop Base/Keyboard */}
                <div className="laptop-base">
                  <div className="keyboard-area"></div>
                  <div className="trackpad"></div>
                  <div className="brand-logo">ServeX</div>
                </div>
                
                {/* Laptop Screen */}
                <div className="laptop-screen-container">
                  <div className="screen-bezel">
                    <div className="laptop-screen">
                      {/* Demo Video */}
                      <video 
                        className="laptop-demo-video"
                        autoPlay 
                        loop 
                        muted 
                        playsInline
                      >
                        <source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4" type="video/mp4" />
                      </video>
                      
                      {/* Desktop UI Overlay */}
                      <div className="desktop-interface">
                        {/* Menu Bar */}
                        <div className="menu-bar">
                          <div className="menu-left">
                            <div className="apple-logo">◉</div>
                            <span className="app-name">ServeX AI</span>
                          </div>
                          <div className="menu-center">
                            <span className="window-title">AI Dashboard</span>
                          </div>
                          <div className="menu-right">
                            <span className="time">2:45 PM</span>
                            <div className="menu-icons">
                              <span>🔋</span>
                              <span>📶</span>
                            </div>
                          </div>
                        </div>
                        
                        {/* Window Frame */}
                        <div className="window-frame">
                          <div className="window-controls">
                            <div className="control red"></div>
                            <div className="control yellow"></div>
                            <div className="control green"></div>
                          </div>
                          <div className="window-title-bar">
                            <span>ServeX AI - Analytics Dashboard</span>
                          </div>
                        </div>

                        {/* Floating Notification */}
                        <div className="notification">
                          <div className="notification-icon">✓</div>
                          <div className="notification-text">
                            <div className="notification-title">AI Process Complete</div>
                            <div className="notification-subtitle">Analysis ready for review</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Screen Reflection */}
                  <div className="screen-reflection"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Right column - single large box with mobile mockup */}
        <div className="right-column">
          <div className="service-box right-box">
            <div className="blur-overlay"></div>
            <div className="mobile-mockup-container">
              {/* Mobile Phone Mockup */}
              <div className="mobile-frame">
                {/* Phone Body - Pure Black Design */}
                <div className="phone-body">
                  {/* Camera notch */}
                  <div className="camera-notch"></div>
                  
                  {/* Screen Container */}
                  <div className="phone-screen">
                    {/* Mobile App UI Overlay */}
                    <div className="app-interface">
                      {/* Status Bar */}
                      <div className="status-bar">
                        <div className="status-left">
                          <span className="time">9:41</span>
                        </div>
                        <div className="status-right">
                          <div className="signal-bars">
                            <div className="bar"></div>
                            <div className="bar"></div>
                            <div className="bar"></div>
                            <div className="bar"></div>
                          </div>
                          <div className="wifi-icon">📶</div>
                          <div className="battery">
                            <div className="battery-level"></div>
                          </div>
                        </div>
                      </div>
                      
                      {/* App Navigation */}
                      <div className="app-nav">
                        <div className="nav-back">‹</div>
                        <div className="nav-title">ServeXai</div>
                        <div className="nav-menu">⋮</div>
                      </div>

                      {/* Video Content Area */}
                      <div className="video-content-area">
                        <video 
                          className="mobile-demo-video"
                          autoPlay 
                          loop 
                          muted 
                          playsInline
                        >
                          <source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4" type="video/mp4" />
                        </video>
                        
                        {/* Video Overlay UI */}
                        <div className="video-overlay">
                          <div className="play-controls">
                            <div className="play-button">▶</div>
                          </div>
                          
                          <div className="video-info">
                            <div className="video-title">AI Demo Presentation</div>
                            <div className="video-subtitle">ServeX AI Solutions</div>
                          </div>
                          
                          <div className="progress-bar">
                            <div className="progress-fill"></div>
                          </div>
                        </div>
                      </div>

                      {/* App Content Below Video */}
                      <div className="app-content">
                        <div className="feature-card">
                          <div className="feature-icon">🤖</div>
                          <div className="feature-text">
                            <div className="feature-title">AI Processing</div>
                            <div className="feature-desc">Advanced ML algorithms</div>
                          </div>
                        </div>
                        
                        <div className="feature-card">
                          <div className="feature-icon">📊</div>
                          <div className="feature-text">
                            <div className="feature-title">Analytics</div>
                            <div className="feature-desc">Real-time insights</div>
                          </div>
                        </div>
                      </div>

                      {/* Floating Action Button */}
                      <div className="floating-btn">
                        <div className="btn-icon">+</div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Home Indicator */}
                  <div className="home-indicator"></div>
                </div>
                
                {/* Phone Reflections */}
                <div className="phone-reflection-1"></div>
                <div className="phone-reflection-2"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&display=swap');

        .ai-services-section {
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
          padding: 60px 20px 40px;
          background: #000;
          font-family: 'Orbitron', monospace;
        }

        /* Section Header Styles */
        .section-header {
          text-align: center;
          margin-bottom: 60px;
          position: relative;
        }

        .main-title {
          font-size: 4.5rem;
          font-weight: 900;
          letter-spacing: 0.2em;
          margin-bottom: 20px;
          line-height: 1.1;
          text-transform: uppercase;
        }

        .title-highlight {
          color: #00ff41;
        }

        .subtitle {
          font-size: 1.2rem;
          font-weight: 400;
          color: rgba(255, 255, 255, 0.9);
          letter-spacing: 0.05em;
          margin-bottom: 25px;
          max-width: 800px;
          margin-left: auto;
          margin-right: auto;
          line-height: 1.5;
        }

        .services-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          height: 500px;
        }

        .left-column {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .right-column {
          display: flex;
        }

        .service-box {
          position: relative;
          border-radius: 16px;
          overflow: hidden;
          background: rgba(10, 10, 15, 0.8);
          border: 1px solid rgba(0, 255, 65, 0.1);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
        }

        .top-left {
          flex: 1;
          min-height: 240px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .bottom-left {
          flex: 1;
          min-height: 240px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .right-box {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .blur-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(
            135deg,
            rgba(0, 0, 0, 0.7) 0%,
            rgba(0, 20, 10, 0.6) 30%,
            rgba(0, 0, 0, 0.8) 70%,
            rgba(0, 10, 5, 0.7) 100%
          );
          backdrop-filter: blur(15px);
          -webkit-backdrop-filter: blur(15px);
        }

        .service-box::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: radial-gradient(
            circle at 20% 20%,
            rgba(0, 255, 65, 0.05) 0%,
            rgba(0, 40, 20, 0.08) 40%,
            transparent 70%
          );
          z-index: 1;
        }

        .service-box::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(
            45deg,
            transparent 0%,
            rgba(0, 255, 65, 0.02) 25%,
            transparent 50%,
            rgba(0, 255, 65, 0.03) 75%,
            transparent 100%
          );
          z-index: 2;
        }

        /* Enhanced Mobile Mockup Styles */
        .mobile-mockup-container {
          position: relative;
          z-index: 10;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          height: 100%;
        }

        .mobile-frame {
          position: relative;
          width: 220px;
          height: 450px;
          transform: perspective(1000px) rotateX(0deg) rotateY(-12deg);
          transition: transform 0.4s ease;
          filter: drop-shadow(0 30px 60px rgba(0, 0, 0, 0.4));
        }

        .mobile-frame:hover {
          transform: perspective(1000px) rotateX(-3deg) rotateY(-8deg);
        }

        .phone-body {
          width: 100%;
          height: 100%;
          background: linear-gradient(145deg, #000000, #111111, #000000);
          border-radius: 32px;
          position: relative;
          overflow: hidden;
          box-shadow: 
            0 0 0 1px rgba(64, 64, 64, 0.6),
            0 0 0 2px rgba(0, 0, 0, 0.8),
            inset 0 1px 0 rgba(255, 255, 255, 0.1),
            inset 0 -1px 0 rgba(0, 0, 0, 0.3);
        }

        .camera-notch {
          position: absolute;
          top: 8px;
          left: 50%;
          transform: translateX(-50%);
          width: 60px;
          height: 20px;
          background: #000;
          border-radius: 12px;
          z-index: 20;
          box-shadow: inset 0 0 8px rgba(0, 0, 0, 0.8);
        }

        .camera-notch::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 15px;
          transform: translateY(-50%);
          width: 6px;
          height: 6px;
          background: #333;
          border-radius: 50%;
        }

        .phone-screen {
          position: absolute;
          top: 35px;
          left: 12px;
          right: 12px;
          bottom: 40px;
          background: #000;
          border-radius: 28px;
          overflow: hidden;
          box-shadow: inset 0 0 15px rgba(0, 0, 0, 0.7);
        }

        .app-interface {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          z-index: 15;
          pointer-events: none;
          display: flex;
          flex-direction: column;
        }

        .status-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 8px 16px;
          background: linear-gradient(180deg, rgba(0, 0, 0, 0.9), transparent);
          color: white;
          font-size: 11px;
          font-weight: 600;
          flex-shrink: 0;
        }

        .time {
          color: white;
          font-weight: 700;
        }

        .status-right {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .signal-bars {
          display: flex;
          gap: 2px;
          align-items: flex-end;
        }

        .bar {
          width: 2px;
          background: white;
          border-radius: 1px;
        }

        .bar:nth-child(1) { height: 3px; }
        .bar:nth-child(2) { height: 5px; }
        .bar:nth-child(3) { height: 7px; }
        .bar:nth-child(4) { height: 9px; }

        .wifi-icon {
          font-size: 10px;
        }

        .battery {
          width: 20px;
          height: 10px;
          border: 1px solid white;
          border-radius: 2px;
          position: relative;
        }

        .battery::after {
          content: '';
          position: absolute;
          right: -3px;
          top: 3px;
          width: 1px;
          height: 4px;
          background: white;
          border-radius: 0 1px 1px 0;
        }

        .battery-level {
          position: absolute;
          top: 1px;
          left: 1px;
          right: 1px;
          bottom: 1px;
          background: #00ff41;
          border-radius: 1px;
          width: 80%;
        }

        .app-nav {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 12px 16px;
          background: rgba(0, 0, 0, 0.8);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid rgba(0, 255, 65, 0.2);
          flex-shrink: 0;
        }

        .nav-back {
          color: #00ff41;
          font-size: 24px;
          font-weight: 300;
        }

        .nav-title {
          color: #00ff41;
          font-size: 16px;
          font-weight: 600;
        }

        .nav-menu {
          color: #00ff41;
          font-size: 20px;
          font-weight: 600;
        }

        /* Video Content Area */
        .video-content-area {
          position: relative;
          height: 160px;
          margin: 16px;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
          flex-shrink: 0;
        }

        .mobile-demo-video {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 12px;
        }

        .video-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(
            0deg,
            rgba(0, 0, 0, 0.8) 0%,
            transparent 30%,
            transparent 70%,
            rgba(0, 0, 0, 0.6) 100%
          );
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 12px;
        }

        .play-controls {
          display: flex;
          justify-content: center;
          align-items: center;
          flex: 1;
        }

        .play-button {
          width: 40px;
          height: 40px;
          background: rgba(0, 255, 65, 0.9);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #000;
          font-size: 16px;
          backdrop-filter: blur(10px);
          animation: pulse 2s ease-in-out infinite;
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(0, 255, 65, 0.4); }
          50% { transform: scale(1.05); box-shadow: 0 0 0 10px rgba(0, 255, 65, 0); }
        }

        .video-info {
          color: white;
          text-align: left;
        }

        .video-title {
          font-size: 12px;
          font-weight: 600;
          color: #00ff41;
          margin-bottom: 2px;
        }

        .video-subtitle {
          font-size: 10px;
          color: rgba(255, 255, 255, 0.8);
        }

        .progress-bar {
          height: 3px;
          background: rgba(255, 255, 255, 0.3);
          border-radius: 2px;
          margin-top: 8px;
          overflow: hidden;
        }

        .progress-fill {
          height: 100%;
          width: 60%;
          background: linear-gradient(90deg, #00ff41, #00cc33);
          border-radius: 2px;
          animation: progressMove 4s ease-in-out infinite;
        }

        @keyframes progressMove {
          0%, 100% { width: 60%; }
          50% { width: 85%; }
        }

        /* App Content Below Video */
        .app-content {
          flex: 1;
          padding: 16px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          overflow-y: auto;
        }

        .feature-card {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px;
          background: rgba(0, 0, 0, 0.4);
          border: 1px solid rgba(0, 255, 65, 0.2);
          border-radius: 8px;
          backdrop-filter: blur(10px);
        }

        .feature-icon {
          font-size: 20px;
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(0, 255, 65, 0.1);
          border-radius: 8px;
        }

        .feature-text {
          flex: 1;
        }

        .feature-title {
          color: #00ff41;
          font-size: 12px;
          font-weight: 600;
          margin-bottom: 2px;
        }

        .feature-desc {
          color: rgba(255, 255, 255, 0.7);
          font-size: 10px;
        }

        .floating-btn {
          position: absolute;
          bottom: 80px;
          right: 20px;
          width: 56px;
          height: 56px;
          background: linear-gradient(135deg, #00ff41, #00cc33);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 8px 20px rgba(0, 255, 65, 0.3);
          animation: float 3s ease-in-out infinite;
        }

        .btn-icon {
          color: #000;
          font-size: 24px;
          font-weight: 300;
          line-height: 1;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }

        .home-indicator {
          position: absolute;
          bottom: 12px;
          left: 50%;
          transform: translateX(-50%);
          width: 80px;
          height: 4px;
          background: rgba(255, 255, 255, 0.4);
          border-radius: 2px;
        }

        .phone-reflection-1 {
          position: absolute;
          top: 40px;
          left: 20px;
          width: 20px;
          height: 100px;
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.15) 0%, transparent 60%);
          border-radius: 12px;
          pointer-events: none;
        }

        .phone-reflection-2 {
          position: absolute;
          top: 60px;
          right: 25px;
          width: 8px;
          height: 40px;
          background: linear-gradient(225deg, rgba(255, 255, 255, 0.08) 0%, transparent 70%);
          border-radius: 4px;
          pointer-events: none;
        }

        /* Laptop Mockup Styles */
        .laptop-mockup-container {
          position: relative;
          z-index: 10;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          height: 100%;
        }

        .laptop-frame {
          position: relative;
          width: 300px;
          height: 200px;
          transform: perspective(800px) rotateX(15deg) rotateY(-10deg);
          transition: transform 0.4s ease;
          filter: drop-shadow(0 20px 40px rgba(0, 0, 0, 0.4));
        }

        .laptop-frame:hover {
          transform: perspective(800px) rotateX(10deg) rotateY(-5deg);
        }

        .laptop-base {
          position: absolute;
          bottom: -15px;
          left: -20px;
          right: -20px;
          height: 25px;
          background: linear-gradient(145deg, #000000, #111111, #0a0a0a);
          border-radius: 0 0 15px 15px;
          box-shadow: 
            0 5px 15px rgba(0, 0, 0, 0.5),
            inset 0 1px 0 rgba(255, 255, 255, 0.1);
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
        }

        .keyboard-area {
          width: 200px;
          height: 12px;
          background: linear-gradient(90deg, #1a1a1a, #0f0f0f, #1a1a1a);
          border-radius: 4px;
          position: relative;
        }

        .keyboard-area::after {
          content: '';
          position: absolute;
          top: 2px;
          left: 10px;
          right: 10px;
          height: 1px;
          background: rgba(255, 255, 255, 0.05);
        }

        .trackpad {
          width: 40px;
          height: 8px;
          background: #0a0a0a;
          border-radius: 4px;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .brand-logo {
          position: absolute;
          right: 15px;
          top: 50%;
          transform: translateY(-50%);
          color: #00ff41;
          font-size: 8px;
          font-weight: 600;
        }

        .laptop-screen-container {
          position: relative;
          width: 100%;
          height: 100%;
        }

        .screen-bezel {
          width: 100%;
          height: 100%;
          background: linear-gradient(145deg, #000000, #1a1a1a, #000000);
          border-radius: 8px;
          padding: 8px;
          box-shadow: 
            0 0 0 2px rgba(64, 64, 64, 0.6),
            inset 0 1px 0 rgba(255, 255, 255, 0.1),
            inset 0 -1px 0 rgba(0, 0, 0, 0.3);
        }

        .laptop-screen {
          width: 100%;
          height: 100%;
          background: #000;
          border-radius: 4px;
          overflow: hidden;
          position: relative;
          box-shadow: inset 0 0 10px rgba(0, 0, 0, 0.7);
        }

        .laptop-demo-video {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 4px;
        }

        .desktop-interface {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          z-index: 15;
          pointer-events: none;
        }

        .menu-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 4px 8px;
          background: linear-gradient(180deg, rgba(0, 0, 0, 0.9), rgba(0, 0, 0, 0.7));
          color: white;
          font-size: 8px;
          border-bottom: 1px solid rgba(0, 255, 65, 0.2);
        }

        .menu-left {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .apple-logo {
          color: #00ff41;
          font-size: 10px;
        }

        .app-name {
          color: #00ff41;
          font-weight: 600;
        }

        .window-title {
          color: white;
          font-size: 7px;
        }

        .menu-right {
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .menu-icons {
          display: flex;
          gap: 2px;
          font-size: 6px;
        }

        .window-frame {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 4px 8px;
          background: rgba(0, 0, 0, 0.8);
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }

        .window-controls {
          display: flex;
          gap: 3px;
        }

        .control {
          width: 6px;
          height: 6px;
          border-radius: 50%;
        }

        .control.red { background: #ff5f56; }
        .control.yellow { background: #ffbd2e; }
        .control.green { background: #27ca3f; }

        .window-title-bar {
          color: #00ff41;
          font-size: 7px;
          font-weight: 500;
        }

        .notification {
          position: absolute;
          top: 40px;
          right: 8px;
          background: rgba(0, 0, 0, 0.9);
          border: 1px solid rgba(0, 255, 65, 0.3);
          border-radius: 6px;
          padding: 6px;
          display: flex;
          align-items: center;
          gap: 6px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.5);
          animation: slideIn 3s ease-in-out infinite;
        }

        .notification-icon {
          color: #00ff41;
          font-size: 10px;
        }

        .notification-text {
          font-size: 6px;
        }

        .notification-title {
          color: #00ff41;
          font-weight: 600;
        }

        .notification-subtitle {
          color: rgba(255, 255, 255, 0.8);
        }

        @keyframes slideIn {
          0%, 70% { transform: translateX(100%); opacity: 0; }
          15%, 55% { transform: translateX(0); opacity: 1; }
          100% { transform: translateX(100%); opacity: 0; }
        }

        .screen-reflection {
          position: absolute;
          top: 10px;
          left: 15px;
          width: 30px;
          height: 60px;
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.15) 0%, transparent 60%);
          border-radius: 6px;
          pointer-events: none;
        }

        /* Flow Diagram Styles - Properly Centered */
        .flow-container {
          position: relative;
          z-index: 10;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 25px;
          width: 100%;
          height: 100%;
          padding: 20px;
        }

        .flow-row {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0;
        }

        .flow-row.reversed {
          flex-direction: row-reverse;
        }

        .flow-step {
          display: flex;
          align-items: center;
          position: relative;
        }

        .step-circle {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: rgba(0, 0, 0, 0.8);
          border: 2px solid rgba(255, 255, 255, 0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          z-index: 15;
          transition: all 0.6s ease;
          backdrop-filter: blur(10px);
        }

        .step-circle.active {
          border-color: #00ff41;
          box-shadow: 
            0 0 25px rgba(0, 255, 65, 0.4),
            inset 0 0 15px rgba(0, 255, 65, 0.1);
          background: rgba(0, 255, 65, 0.15);
          transform: scale(1.1);
        }

        .step-icon {
          width: 20px;
          height: 20px;
          filter: invert(1) brightness(1);
          transition: all 0.6s ease;
        }

        .step-circle.active .step-icon {
          filter: invert(1) brightness(1.3) drop-shadow(0 0 5px rgba(255, 255, 255, 0.5));
        }

        .connection-line {
          background: rgba(255, 255, 255, 0.2);
          position: relative;
        }

        .connection-line.horizontal {
          width: 35px;
          height: 2px;
          margin: 0 8px;
        }

        .connection-line.vertical {
          width: 2px;
          height: 35px;
        }

        .vertical-connector {
          display: flex;
          justify-content: center;
          align-items: center;
          position: relative;
        }

        .line-fill {
          position: absolute;
          top: 0;
          left: 0;
          background: linear-gradient(
            90deg,
            #00ff41 0%,
            #00cc33 50%,
            #00ff41 100%
          );
          transition: all 0.8s ease;
          box-shadow: 0 0 12px rgba(0, 255, 65, 0.6);
        }

        .connection-line.horizontal .line-fill {
          height: 100%;
          width: 0;
        }

        .connection-line.vertical .line-fill {
          width: 100%;
          height: 0;
          background: linear-gradient(
            180deg,
            #00ff41 0%,
            #00cc33 50%,
            #00ff41 100%
          );
        }

        .connection-line.horizontal .line-fill.filled {
          width: 100%;
          animation: horizontalGlow 0.8s ease-in-out;
        }

        .connection-line.vertical .line-fill.filled {
          height: 100%;
          animation: verticalGlow 0.8s ease-in-out;
        }

        @keyframes horizontalGlow {
          0% {
            width: 0;
            box-shadow: 0 0 12px rgba(0, 255, 65, 0.6);
          }
          50% {
            box-shadow: 0 0 25px rgba(0, 255, 65, 0.9);
          }
          100% {
            width: 100%;
            box-shadow: 0 0 12px rgba(0, 255, 65, 0.6);
          }
        }

        @keyframes verticalGlow {
          0% {
            height: 0;
            box-shadow: 0 0 12px rgba(0, 255, 65, 0.6);
          }
          50% {
            box-shadow: 0 0 25px rgba(0, 255, 65, 0.9);
          }
          100% {
            height: 100%;
            box-shadow: 0 0 12px rgba(0, 255, 65, 0.6);
          }
        }

        .service-box:hover {
          border-color: rgba(0, 255, 65, 0.2);
          box-shadow: 
            0 8px 32px rgba(0, 0, 0, 0.4),
            0 0 20px rgba(0, 255, 65, 0.05);
          transform: translateY(-2px);
          transition: all 0.3s ease;
        }

        .service-box:hover::before {
          background: radial-gradient(
            circle at 20% 20%,
            rgba(0, 255, 65, 0.08) 0%,
            rgba(0, 40, 20, 0.12) 40%,
            transparent 70%
          );
        }

        /* Responsive design */
        @media (max-width: 768px) {
          .main-title {
            font-size: 3rem;
          }

          .subtitle {
            font-size: 1rem;
            padding: 0 10px;
          }

          .services-grid {
            grid-template-columns: 1fr;
            height: auto;
          }

          .left-column {
            order: 2;
          }

          .right-column {
            order: 1;
            margin-bottom: 20px;
          }

          .right-box {
            height: 300px;
          }

          .top-left,
          .bottom-left {
            min-height: 200px;
          }

          .flow-container {
            padding: 15px;
            gap: 20px;
          }

          .step-circle {
            width: 32px;
            height: 32px;
          }

          .step-icon {
            width: 16px;
            height: 16px;
          }

          .connection-line.horizontal {
            width: 25px;
            margin: 0 5px;
          }

          .connection-line.vertical {
            height: 25px;
          }

          .mobile-frame {
            width: 160px;
            height: 320px;
          }

          .camera-notch {
            width: 45px;
            height: 16px;
          }

          .laptop-frame {
            width: 200px;
            height: 130px;
          }

          .keyboard-area {
            width: 120px;
            height: 8px;
          }

          .trackpad {
            width: 25px;
            height: 6px;
          }

          .video-content-area {
            height: 120px;
            margin: 12px;
          }

          .play-button {
            width: 32px;
            height: 32px;
            font-size: 12px;
          }
        }

        @media (max-width: 480px) {
          .ai-services-section {
            padding: 40px 15px 20px;
          }

          .main-title {
            font-size: 2.5rem;
            letter-spacing: 0.1em;
          }

          .subtitle {
            font-size: 0.9rem;
          }

          .services-grid {
            gap: 15px;
          }

          .left-column {
            gap: 15px;
          }

          .flow-container {
            padding: 12px;
            gap: 15px;
          }

          .step-circle {
            width: 28px;
            height: 28px;
          }

          .step-icon {
            width: 14px;
            height: 14px;
          }

          .connection-line.horizontal {
            width: 20px;
            margin: 0 3px;
          }

          .connection-line.vertical {
            height: 20px;
          }

          .mobile-frame {
            width: 130px;
            height: 260px;
          }

          .floating-btn {
            width: 44px;
            height: 44px;
            bottom: 60px;
          }

          .btn-icon {
            font-size: 20px;
          }

          .laptop-frame {
            width: 150px;
            height: 100px;
          }

          .keyboard-area {
            width: 80px;
            height: 6px;
          }

          .trackpad {
            width: 20px;
            height: 4px;
          }

          .video-content-area {
            height: 100px;
            margin: 8px;
          }

          .play-button {
            width: 28px;
            height: 28px;
            font-size: 10px;
          }

          .feature-card {
            padding: 8px;
            gap: 8px;
          }

          .feature-icon {
            width: 24px;
            height: 24px;
            font-size: 16px;
          }
        }
      `}</style>
    </div>
  );
};

export default AIServicesSection;
