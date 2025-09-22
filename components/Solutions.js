'use client';

import { useRef } from 'react';
import { Orbitron } from "next/font/google";

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["400", "700"], // light + bold
});

export default function Solutions() {
  const solutions = [
    {
      id: 1,
      title: "AI Lead Generation",
      subtitle: "Autopilot Sales Funnels", 
      description: "AI-powered funnels and automated follow-ups.",
      features: ["AI Chatbots", "Auto Follow-ups", "Lead Scoring"]
    },
    {
      id: 2,
      title: "AI Voice & Chat Agents",
      subtitle: "24/7 Customer Support",
      description: "Intelligent AI receptionists for all queries.",
      features: ["Voice AI", "Multi-language", "Booking"]
    },
    {
      id: 3,
      title: "Growth-Driven Websites",
      subtitle: "Conversion Optimized",
      description: "High-converting websites for brand scaling.",
      features: ["E-commerce", "AI Analytics", "Mobile Ready"]
    },
    {
      id: 4,
      title: "Industry Management Systems",
      subtitle: "Complete Business Solutions",
      description: "Custom systems for gyms, clinics, real estate.",
      features: ["Dashboards", "Portal", "Analytics"]
    },
    {
      id: 5,
      title: "AI Automation Stack",
      subtitle: "End-to-End Integration", 
      description: "Complete automation for all processes.",
      features: ["Workflow", "Integrations", "Analytics"]
    },
    {
      id: 6,
      title: "Digital Ecosystem Platform",
      subtitle: "All-in-One Solution",
      description: "Transform small businesses into brands.",
      features: ["Development", "Integration", "Tools"]
    }
  ];

  const SolutionCard = ({ solution, index }) => {
    const imageRef = useRef(null);
    const containerRef = useRef(null);

    const handleMouseMove = (e) => {
      if (!imageRef.current || !containerRef.current) return;

      const container = containerRef.current;
      const image = imageRef.current;
      const rect = container.getBoundingClientRect();
      
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const moveX = ((x / rect.width) - 0.5) * 8;
      const moveY = ((y / rect.height) - 0.5) * 8;
      
      image.style.transform = `translate(${moveX}px, ${moveY}px) scale(1.01)`;
    };

    const handleMouseLeave = () => {
      if (!imageRef.current) return;
      imageRef.current.style.transform = 'translate(0px, 0px) scale(1)';
    };

    return (
      <div key={solution.id} style={{
        background: '#000',
        border: '1px solid #333',
        borderRadius: '16px',
        overflow: 'hidden',
        transition: 'all 0.3s ease'
      }}>
        
        {/* Real Image with Hover Effect - BRIGHTER */}
        <div 
          ref={containerRef}
          style={{
            width: '100%',
            height: '200px',
            position: 'relative',
            overflow: 'hidden',
            background: '#000'
          }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <img
            ref={imageRef}
            src="https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&h=400&fit=crop&crop=entropy&auto=format"
            alt={solution.title}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transition: 'transform 0.2s ease-out',
              filter: 'brightness(0.8) contrast(1.1) saturate(1.1)'
            }}
          />
          <div style={{
            position: 'absolute',
            top: '0',
            left: '0',
            right: '0',
            bottom: '0',
            background: 'rgba(0, 0, 0, 0.2)',
            pointerEvents: 'none'
          }}></div>
        </div>
        
        {/* Content - PERFECTLY CENTERED */}
        <div style={{
          padding: '50px 40px',
          textAlign: 'center',
          display: 'grid',
          placeItems: 'center',
          gap: '20px'
        }}>
          
          <h3 style={{
            fontSize: '1.6rem',
            fontWeight: '700',
            color: '#00ff41',
            margin: '0',
            textAlign: 'center',
            width: '100%',
            fontFamily: orbitron.style.fontFamily
          }}>
            {solution.title}
          </h3>
          
          <p style={{
            fontSize: '0.9rem',
            color: 'rgba(255, 255, 255, 0.6)',
            fontWeight: '400',
            textTransform: 'uppercase',
            letterSpacing: '1px',
            margin: '0',
            textAlign: 'center',
            width: '100%',
            fontFamily: orbitron.style.fontFamily
          }}>
            {solution.subtitle}
          </p>
          
          <p style={{
            fontSize: '1rem',
            color: '#ccc',
            lineHeight: '1.6',
            margin: '0',
            textAlign: 'center',
            width: '100%',
            fontFamily: orbitron.style.fontFamily,
            fontWeight: '400'
          }}>
            {solution.description}
          </p>
          
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '8px',
            justifyContent: 'center',
            width: '100%'
          }}>
            {solution.features.map((feature, idx) => (
              <span key={idx} style={{
                padding: '6px 12px',
                background: 'rgba(0, 255, 65, 0.1)',
                border: '1px solid rgba(0, 255, 65, 0.3)',
                borderRadius: '16px',
                fontSize: '0.8rem',
                color: '#00ff41',
                fontWeight: '400',
                fontFamily: orbitron.style.fontFamily
              }}>
                {feature}
              </span>
            ))}
          </div>
          
          <button style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: 'transparent',
            border: '2px solid rgba(0, 255, 65, 0.4)',
            color: '#00ff41',
            padding: '12px 24px',
            borderRadius: '8px',
            fontWeight: '700',
            cursor: 'pointer',
            fontSize: '0.9rem',
            transition: 'all 0.3s ease',
            fontFamily: orbitron.style.fontFamily
          }}>
            Learn More
            <span>→</span>
          </button>
          
        </div>
      </div>
    );
  };

  return (
    <section className={orbitron.className} style={{
      width: '100%',
      background: '#000',
      padding: '120px 0'
    }}>
      <div style={{
        maxWidth: '1400px',
        margin: '0 auto',
        padding: '0 20px'
      }}>
        
        {/* Header */}
        <div style={{
          textAlign: 'center',
          marginBottom: '80px'
        }}>
          <div style={{
            display: 'inline-block',
            padding: '8px 20px',
            background: 'rgba(0, 255, 65, 0.1)',
            border: '1px solid rgba(0, 255, 65, 0.3)',
            borderRadius: '50px',
            marginBottom: '30px',
            color: '#00ff41',
            fontSize: '0.9rem',
            fontWeight: '400',
            letterSpacing: '1px',
            fontFamily: orbitron.style.fontFamily
          }}>
            OUR SOLUTIONS
          </div>
          
          <h2 style={{
            fontSize: '3.5rem',
            fontWeight: '700',
            color: '#fff',
            marginBottom: '30px',
            lineHeight: '1.2',
            fontFamily: orbitron.style.fontFamily
          }}>
            AI-Powered Growth Engines
            <span style={{
              background: 'linear-gradient(135deg, #00ff41, #00cc33)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              {' '}That Transform Businesses
            </span>
          </h2>
          
          <p style={{
            fontSize: '1.2rem',
            color: '#888',
            lineHeight: '1.6',
            maxWidth: '600px',
            margin: '0 auto',
            fontFamily: orbitron.style.fontFamily,
            fontWeight: '400'
          }}>
            From lead generation to complete digital ecosystems, we build solutions that accelerate your growth.
          </p>
        </div>
        
        {/* Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
          gap: '30px',
          marginBottom: '100px'
        }}>
          {solutions.map((solution, index) => (
            <SolutionCard key={solution.id} solution={solution} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
