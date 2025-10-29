import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface SimpleCardProps {
  imageUrl: string;
  className?: string;
}

export const SimpleCard: React.FC<SimpleCardProps> = ({ 
  imageUrl, 
  className = '' 
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const mouseX = e.clientX - centerX;
    const mouseY = e.clientY - centerY;
    
    // Update mouse position for shimmer effect
    const relativeX = ((e.clientX - rect.left) / rect.width) * 100;
    const relativeY = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePosition({ x: relativeX, y: relativeY });
    
    // Handle tilt
    const maxTilt = 15;
    const rotateXValue = (mouseY / (rect.height / 2)) * -maxTilt;
    const rotateYValue = (mouseX / (rect.width / 2)) * maxTilt;
    setRotateX(rotateXValue);
    setRotateY(rotateYValue);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setIsHovered(false);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  return (
    <div className="flex items-center justify-center p-8">
      <motion.div 
        ref={cardRef} 
        onMouseMove={handleMouseMove} 
        onMouseLeave={handleMouseLeave} 
        onMouseEnter={handleMouseEnter} 
        animate={{
          rotateX,
          rotateY,
          scale: isHovered ? 1.05 : 1,
          rotateZ: isHovered ? (rotateY * 0.1) : 0
        }} 
        transition={{
          type: 'spring',
          stiffness: 400,
          damping: 25
        }} 
        style={{
          perspective: 1200,
          transformStyle: 'preserve-3d',
          borderRadius: '16px',
          transform: isHovered 
            ? `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotateZ(${rotateY * 0.1}deg) scale3d(1.05, 1.05, 1.05)`
            : 'perspective(1200px) rotateX(0deg) rotateY(0deg) rotateZ(0deg) scale3d(1, 1, 1)'
        }} 
        className={`relative w-[380px] h-[480px] cursor-pointer ${className}`}
      >
        <div 
          className="absolute inset-0 overflow-hidden" 
          style={{
            borderRadius: '16px',
            boxShadow: isHovered 
              ? '0 30px 60px -15px rgba(0, 0, 0, 0.5), 0 10px 30px -10px rgba(0, 0, 0, 0.3)'
              : '0 20px 40px -10px rgba(0, 0, 0, 0.3)',
            transition: 'box-shadow 0.3s ease'
          }}
        >
          {/* Your Image as the main content */}
          <div 
            className="absolute inset-0 bg-cover bg-center" 
            style={{
              backgroundImage: `url(${imageUrl})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }} 
          />

          {/* Holographic Silver Effect - only on hover */}
          {isHovered && (
            <>
              {/* Dynamic linear metallic reflection that follows cursor */}
              <div 
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: `linear-gradient(${45 + (mousePosition.x - 50) * 0.5}deg, 
                    transparent 0%,
                    rgba(255, 255, 255, 0.2) 30%,
                    rgba(240, 240, 240, 0.3) 50%,
                    rgba(255, 255, 255, 0.2) 70%,
                    transparent 100%)`,
                  mixBlendMode: 'overlay',
                  transform: `translate(${(mousePosition.x - 50) * 0.5}px, ${(mousePosition.y - 50) * 0.5}px)`,
                  transition: 'all 0.1s ease-out'
                }}
              />
              
              {/* Dynamic edge highlight that follows cursor */}
              <div 
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: `linear-gradient(${90 + (mousePosition.x - 50) * 0.3}deg, 
                    transparent 0%,
                    rgba(255, 255, 255, 0.1) 40%,
                    rgba(240, 240, 240, 0.15) 50%,
                    rgba(255, 255, 255, 0.1) 60%,
                    transparent 100%)`,
                  mixBlendMode: 'screen',
                  transform: `translate(${(mousePosition.x - 50) * 0.3}px, ${(mousePosition.y - 50) * 0.3}px)`,
                  transition: 'all 0.1s ease-out'
                }}
              />
            </>
          )}

        </div>

        {/* Dynamic shadow overlay that follows mouse */}
        <div 
          className="absolute inset-0 pointer-events-none" 
          style={{
            borderRadius: '16px',
            background: `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(0, 0, 0, 0.2), transparent 60%)`,
            mixBlendMode: 'multiply'
          }} 
        />

        {/* Highlight overlay for 3D effect */}
        <div 
          className="absolute inset-0 pointer-events-none" 
          style={{
            borderRadius: '16px',
            background: `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(255, 255, 255, 0.2), transparent 50%)`,
            mixBlendMode: 'overlay'
          }} 
        />
      </motion.div>

      {/* CSS for holographic effect optimization */}
      <style>{`
        .holographic-overlay {
          will-change: background-position, opacity, transform;
        }
        
        /* Enhanced 3D transforms for holographic effect */
        .holographic-overlay::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(45deg, 
            transparent 30%, 
            rgba(255, 255, 255, 0.1) 50%, 
            transparent 70%);
          transform: translateX(-100%);
          transition: transform 0.6s ease;
        }
        
        .holographic-overlay:hover::before {
          transform: translateX(100%);
        }
      `}</style>
    </div>
  );
};
