'use client';

import React, { useState, useEffect } from 'react';
import { Orbitron } from "next/font/google";

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["400", "700"],
});

const BeforeAfterSection = () => {
  const [mouseX, setMouseX] = useState(200); // Start in middle (400px / 2)
  const [containerWidth, setContainerWidth] = useState(400);
  const [isClient, setIsClient] = useState(false);
  const [particles, setParticles] = useState([]);
  const [hasInteracted, setHasInteracted] = useState(false); // Track if user has interacted

  useEffect(() => {
    setIsClient(true);
    // Keep mouseX at 200 (middle) on initial load
  }, []);

  const handleMouseMove = (event) => {
    const imageBox = document.getElementById('before-after-box');
    if (!imageBox) return;
    
    const rect = imageBox.getBoundingClientRect();
    // Only respond if mouse is within the image box
    if (event.clientX >= rect.left && event.clientX <= rect.right && 
        event.clientY >= rect.top && event.clientY <= rect.bottom) {
      
      const relativeX = event.clientX - rect.left;
      setMouseX(relativeX);
      setHasInteracted(true); // Mark that user has interacted
      
      // Generate particles when sliding
      if (Math.random() > 0.8) {
        const newParticle = {
          id: Date.now() + Math.random(),
          x: relativeX,
          y: event.clientY - rect.top + (Math.random() - 0.5) * 50,
          opacity: 1,
          size: Math.random() * 3 + 1
        };
        
        setParticles(prev => [...prev.slice(-15), newParticle]);
        
        setTimeout(() => {
          setParticles(prev => prev.filter(p => p.id !== newParticle.id));
        }, 1000);
      }
    }
  };

  // Remove the handleMouseLeave function or make it conditional
  const handleMouseLeave = () => {
    // Only reset to middle if user hasn't interacted yet
    if (!hasInteracted) {
      setMouseX(200);
    }
    // If user has interacted, maintain the current position
  };

  if (!isClient) {
    return <div className="w-full h-screen bg-black"></div>;
  }

  // Calculate translation using same logic as reference component
  const rightTranslateX = mouseX - containerWidth;

  return (
    <section className={`${orbitron.className} w-full min-h-screen bg-black text-white py-20`}>
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Side - Before/After Image Box */}
          <div className="order-2 lg:order-1">
            <div 
              id="before-after-box"
              className="relative w-full h-96 rounded-2xl overflow-hidden border border-gray-800 cursor-none"
              style={{ background: '#111', width: '400px', height: '384px' }}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
            >
              {/* Before Image (Background - always visible) */}
              <div className="absolute top-0 left-0 w-full h-full">
                <img
                  src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop&crop=entropy&auto=format"
                  alt="Before - Traditional Business"
                  className="w-full h-full object-cover filter grayscale brightness-50"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-red-900/40 to-transparent"></div>
                
                {/* Before Label */}
                <div className="absolute top-4 left-4 bg-red-500/20 backdrop-blur-sm border border-red-500/30 rounded-full px-3 py-1">
                  <span className="text-red-400 text-xs font-medium">BEFORE</span>
                </div>
              </div>

              {/* After Image (Right Section - slides from right) */}
              <div
                className="absolute top-0 right-0 w-full h-full transition-transform duration-100 ease-linear z-10"
                style={{ 
                  transform: `translateX(${rightTranslateX}px)`
                }}
              >
                <img
                  src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&h=600&fit=crop&crop=entropy&auto=format"
                  alt="After - AI-Powered Business"
                  className="w-full h-full object-cover filter brightness-110 saturate-125"
                />
                <div className="absolute inset-0 bg-gradient-to-l from-green-900/30 to-transparent"></div>
                
                {/* After Label */}
                <div className="absolute top-4 left-4 bg-green-500/20 backdrop-blur-sm border border-green-500/30 rounded-full px-3 py-1">
                  <span className="text-green-400 text-xs font-medium">AFTER</span>
                </div>

                {/* Success Metrics */}
                <div className="absolute bottom-4 left-4 bg-black/80 backdrop-blur-sm rounded-lg p-3 border border-green-500/30">
                  <div className="text-center">
                    <div className="text-green-400 text-lg font-bold">300%</div>
                    <div className="text-xs text-gray-300">Growth</div>
                  </div>
                </div>
              </div>

              {/* Divider Line - follows cursor and sticks to right section */}
              <div
                className="absolute top-0 w-1 bg-gradient-to-b from-green-400 to-green-600 transition-all duration-100 ease-linear z-20 shadow-lg"
                style={{ 
                  left: `${mouseX}px`,
                  height: '100%',
                  transform: 'translateX(-50%)',
                  boxShadow: '0 0 15px rgba(0, 255, 65, 0.8), 0 0 30px rgba(0, 255, 65, 0.4)'
                }}
              >
                {/* Glowing handle */}
                <div 
                  className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-6 h-6 bg-green-400 rounded-full border-2 border-white shadow-lg"
                  style={{
                    boxShadow: '0 0 15px rgba(0, 255, 65, 0.8)'
                  }}
                >
                  <div className="absolute inset-1 bg-green-300 rounded-full animate-pulse"></div>
                  
                  {/* Drag arrows */}
                  <div className="absolute -left-8 top-1/2 transform -translate-y-1/2 text-green-400 text-xs">
                    ←
                  </div>
                  <div className="absolute -right-8 top-1/2 transform -translate-y-1/2 text-green-400 text-xs">
                    →
                  </div>
                </div>
              </div>

              {/* Particles */}
              {particles.map(particle => (
                <div
                  key={particle.id}
                  className="absolute bg-green-400 rounded-full pointer-events-none animate-ping z-30"
                  style={{
                    left: particle.x,
                    top: particle.y,
                    width: particle.size,
                    height: particle.size,
                    opacity: particle.opacity,
                    animation: 'particleFloat 1s ease-out forwards'
                  }}
                ></div>
              ))}

              {/* Instruction */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/80 backdrop-blur-sm rounded-lg px-3 py-2 border border-green-500/30">
                <p className="text-green-400 text-xs font-medium">
                  {!hasInteracted ? 'Hover to see transformation' : 'Drag to compare'}
                </p>
              </div>
            </div>
          </div>

          {/* Right Side - Static Content */}
          <div className="order-1 lg:order-2 space-y-8">
            {/* Header - Removed TRANSFORMATION badge */}
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
                See How ServeX AI
                <span className="block text-green-400">Transforms Businesses</span>
              </h2>

              <p className="text-gray-300 text-lg leading-relaxed mb-8">
                Watch your business evolve from manual processes to AI-powered automation. 
                Our intelligent systems don't just digitize – they revolutionize how you operate.
              </p>
            </div>

            {/* Comparison Points */}
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-8 h-8 bg-red-500/20 rounded-full flex items-center justify-center">
                  <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Before: Manual Operations</h4>
                  <p className="text-gray-400 text-sm">Time-consuming processes, limited insights, human errors</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-8 h-8 bg-green-500/20 rounded-full flex items-center justify-center">
                  <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">After: AI Automation</h4>
                  <p className="text-gray-400 text-sm">24/7 intelligent systems, real-time analytics, scalable growth</p>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-800">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-400">300%</div>
                <div className="text-xs text-gray-400">Growth Increase</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-400">24/7</div>
                <div className="text-xs text-gray-400">AI Support</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-400">90%</div>
                <div className="text-xs text-gray-400">Time Saved</div>
              </div>
            </div>

            {/* CTA Button */}
            <div className="pt-6">
              <button className="bg-gradient-to-r from-green-500 to-green-600 text-black px-8 py-4 rounded-full font-bold hover:from-green-400 hover:to-green-500 transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-green-400/25">
                Start Your Transformation
              </button>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes particleFloat {
          0% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
          100% {
            opacity: 0;
            transform: translateY(-30px) scale(0.3);
          }
        }
      `}</style>
    </section>
  );
};

export default BeforeAfterSection;
