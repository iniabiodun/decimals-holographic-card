import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { CardSettings } from '../../types/cardCustomizer';

type TiltingCardProps = {
  maxTilt?: number;
  className?: string;
  portraitImage?: string;
  settings?: CardSettings;
};

// @component: TiltingCard
export const TiltingCard = ({
  maxTilt = 15,
  className = '',
  portraitImage = 'https://storage.googleapis.com/storage.magicpath.ai/user/302489529921712128/assets/70bbcbb4-bf2d-4f4f-99be-b9ecc7d45654.png?X-Goog-Algorithm=GOOG4-RSA-SHA256&X-Goog-Credential=api-storage%40magicpath.iam.gserviceaccount.com%2F20251029%2Fauto%2Fstorage%2Fgoog4_request&X-Goog-Date=20251029T180727Z&X-Goog-Expires=3600&X-Goog-SignedHeaders=host&X-Goog-Signature=48bde3defc6a160e6e3ce29816f38d088926c806e75b525c26e3d33f39f0cc9c4c9ab84b70da6b69500f2d0fcd460e46f033f97266c50e11db95d5c4aa7e093e7be5868e538b4bbd2c09f96d65b1d3bcb272eeda823f605f611f82b7916898c24b27f4d6057d4786e239537eac79c251fac8b277dfcf7005bb3c6a033a1a4c4b269aa19c2754c65614ba77bf351e1d64a601e8f178a1a15a69eb5eb191e2323986b7721f80c2e6b31be52aa30e662158c421bdb75ffef13ed658baea83150c4d42ce1968fa5eb3688c926198f148269a3020191e469035c354a13825e1149da17cceca456949ab731d4de6ed740faed2afc21a5356c512d2835fbf8575a0f3d9',
  settings
}: TiltingCardProps) => {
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
    
    // Handle tilt if enabled
    if (settings?.tilt.enabled) {
      const tiltAngle = settings?.tilt.maxAngle || maxTilt;
      const sensitivity = settings?.tilt.sensitivity || 1;
      const rotateXValue = (mouseY / (rect.height / 2)) * -tiltAngle * sensitivity;
      const rotateYValue = (mouseX / (rect.width / 2)) * tiltAngle * sensitivity;
      setRotateX(rotateXValue);
      setRotateY(rotateYValue);
    }
  };
  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setIsHovered(false);
  };
  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  // Calculate gradient position based on tilt for dynamic shading
  const tiltAngle = settings?.tilt.maxAngle || maxTilt;
  const gradientX = tiltAngle > 0 ? (rotateY / tiltAngle) * 50 + 50 : 50;
  const gradientY = tiltAngle > 0 ? (rotateX / tiltAngle) * -50 + 50 : 50;

  // @return
  return <div className="flex items-center justify-center p-8">
      <motion.div ref={cardRef} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} onMouseEnter={handleMouseEnter} animate={{
      rotateX: settings?.tilt.enabled ? rotateX : 0,
      rotateY: settings?.tilt.enabled ? rotateY : 0,
      scale: isHovered ? (settings?.effects.scaleOnHover || 1.05) : 1
    }} transition={{
      type: 'spring',
      stiffness: 300,
      damping: settings?.tilt.damping ? (1 - settings.tilt.damping) * 20 + 5 : 20
    }} style={{
      perspective: 1000,
      transformStyle: 'preserve-3d',
      borderRadius: `${settings?.effects.borderRadius || 16}px`
    }} className={`relative w-[380px] h-[480px] cursor-pointer ${className}`}>
        <div className="absolute inset-0 overflow-hidden" style={{
        borderRadius: `${settings?.effects.borderRadius || 16}px`,
        boxShadow: isHovered 
          ? `0 ${30 * (settings?.effects.shadowIntensity || 0.5)}px ${60 * (settings?.effects.shadowIntensity || 0.5)}px -15px rgba(0, 0, 0, ${0.5 * (settings?.effects.shadowIntensity || 0.5)}), 0 ${10 * (settings?.effects.shadowIntensity || 0.5)}px ${30 * (settings?.effects.shadowIntensity || 0.5)}px -10px rgba(0, 0, 0, ${0.3 * (settings?.effects.shadowIntensity || 0.5)})`
          : `0 ${20 * (settings?.effects.shadowIntensity || 0.5)}px ${40 * (settings?.effects.shadowIntensity || 0.5)}px -10px rgba(0, 0, 0, ${0.3 * (settings?.effects.shadowIntensity || 0.5)})`,
        transition: 'box-shadow 0.3s ease'
      }}>
          {/* Your Image as the main content */}
          <div className="absolute inset-0 bg-cover bg-center" style={{
            backgroundImage: `url(${portraitImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }} />

          {/* Silver Shimmer effect */}
          {settings?.shimmer.enabled && (
            <div 
              className="absolute inset-0 pointer-events-none shimmer-container"
              style={{
                background: `radial-gradient(ellipse at ${mousePosition.x}% ${mousePosition.y}%, 
                  rgba(255, 255, 255, ${settings.shimmer.intensity * 0.8}) 0%,
                  rgba(192, 192, 192, ${settings.shimmer.intensity * 0.6}) 15%,
                  rgba(128, 128, 128, ${settings.shimmer.intensity * 0.4}) 30%,
                  transparent 60%)`,
                mixBlendMode: 'overlay',
                transition: 'all 0.1s ease-out'
              }}
            />
          )}
          
          {/* Additional silver sparkle effect */}
          {settings?.shimmer.enabled && (
            <div 
              className="absolute inset-0 pointer-events-none"
              style={{
                background: `conic-gradient(from 0deg at ${mousePosition.x}% ${mousePosition.y}%, 
                  transparent 0deg,
                  rgba(255, 255, 255, ${settings.shimmer.intensity * 0.3}) 45deg,
                  rgba(192, 192, 192, ${settings.shimmer.intensity * 0.5}) 90deg,
                  rgba(255, 255, 255, ${settings.shimmer.intensity * 0.2}) 135deg,
                  transparent 180deg)`,
                mixBlendMode: 'screen',
                animation: `silverShimmer ${2 / (settings.shimmer.speed || 1)}s ease-in-out infinite alternate`,
                transition: 'all 0.1s ease-out'
              }}
            />
          )}

          {/* Glow effect */}
          {settings?.effects.glowIntensity && settings.effects.glowIntensity > 0 && (
            <div 
              className="absolute inset-0 pointer-events-none"
              style={{
                background: `radial-gradient(circle at ${gradientX}% ${gradientY}%, ${settings.effects.glowColor}${Math.round(settings.effects.glowIntensity * 255).toString(16).padStart(2, '0')}, transparent 60%)`,
                mixBlendMode: 'overlay'
              }}
            />
          )}
        </div>

        {/* Dynamic shadow overlay that follows mouse */}
        <div className="absolute inset-0 pointer-events-none" style={{
        borderRadius: `${settings?.effects.borderRadius || 16}px`,
        background: `radial-gradient(circle at ${gradientX}% ${gradientY}%, rgba(0, 0, 0, 0.2), transparent 60%)`,
        mixBlendMode: 'multiply'
      }} />

        {/* Highlight overlay for 3D effect */}
        <div className="absolute inset-0 pointer-events-none" style={{
        borderRadius: `${settings?.effects.borderRadius || 16}px`,
        background: `radial-gradient(circle at ${gradientX}% ${gradientY}%, rgba(255, 255, 255, 0.2), transparent 50%)`,
        mixBlendMode: 'overlay'
      }} />
      </motion.div>
    </div>;
};