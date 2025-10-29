import { SortableContainer } from "@/dnd-kit/SortableContainer";
import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
type TiltingCardProps = {
  maxTilt?: number;
  className?: string;
  backgroundImage?: string;
};

// @component: TiltingCard
export const TiltingCard = ({
  maxTilt = 15,
  className = '',
  backgroundImage = 'https://storage.googleapis.com/storage.magicpath.ai/user/302489529921712128/assets/70bbcbb4-bf2d-4f4f-99be-b9ecc7d45654.png?X-Goog-Algorithm=GOOG4-RSA-SHA256&X-Goog-Credential=api-storage%40magicpath.iam.gserviceaccount.com%2F20251029%2Fauto%2Fstorage%2Fgoog4_request&X-Goog-Date=20251029T180727Z&X-Goog-Expires=3600&X-Goog-SignedHeaders=host&X-Goog-Signature=48bde3defc6a160e6e3ce29816f38d088926c806e75b525c26e3d33f39f0cc9c4c9ab84b70da6b69500f2d0fcd460e46f033f97266c50e11db95d5c4aa7e093e7be5868e538b4bbd2c09f96d65b1d3bcb272eeda823f605f611f82b7916898c24b27f4d6057d4786e239537eac79c251fac8b277dfcf7005bb3c6a033a1a4c4b269aa19c2754c65614ba77bf351e1d64a601e8f178a1a15a69eb5eb191e2323986b7721f80c2e6b31be52aa30e662158c421bdb75ffef13ed658baea83150c4d42ce1968fa5eb3688c926198f148269a3020191e469035c354a13825e1149da17cceca456949ab731d4de6ed740faed2afc21a5356c512d2835fbf8575a0f3d9'
}: TiltingCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const mouseX = e.clientX - centerX;
    const mouseY = e.clientY - centerY;
    const rotateXValue = mouseY / (rect.height / 2) * -maxTilt;
    const rotateYValue = mouseX / (rect.width / 2) * maxTilt;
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

  // Calculate gradient position based on tilt for dynamic shading
  const gradientX = rotateY / maxTilt * 50 + 50;
  const gradientY = rotateX / maxTilt * -50 + 50;

  // @return
  return <SortableContainer dndKitId="39cb7b8b-150b-4979-9faf-f4b06fb9659e" containerType="regular" prevTag="div" className="flex items-center justify-center p-8" data-magicpath-id="0" data-magicpath-path="TiltingCard.tsx">
      <SortableContainer dndKitId="c934fd37-66f7-4777-891b-82b04dca78de" containerType="regular" prevTag="motion.div" ref={cardRef} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} onMouseEnter={handleMouseEnter} animate={{
      rotateX,
      rotateY,
      scale: isHovered ? 1.05 : 1
    }} transition={{
      type: 'spring',
      stiffness: 300,
      damping: 20
    }} style={{
      perspective: 1000,
      transformStyle: 'preserve-3d'
    }} className={`relative w-[380px] h-[480px] rounded-2xl cursor-pointer ${className}`} data-magicpath-id="1" data-magicpath-path="TiltingCard.tsx">
        <SortableContainer dndKitId="bd601b45-1a7a-4497-97f0-a1308f481ea6" containerType="regular" prevTag="div" className="absolute inset-0 rounded-2xl overflow-hidden" style={{
        boxShadow: isHovered ? '0 30px 60px -15px rgba(0, 0, 0, 0.5), 0 10px 30px -10px rgba(0, 0, 0, 0.3)' : '0 20px 40px -10px rgba(0, 0, 0, 0.3)',
        transition: 'box-shadow 0.3s ease'
      }} data-magicpath-id="2" data-magicpath-path="TiltingCard.tsx">
          {/* Background Image */}
          <div className="absolute inset-0 bg-cover bg-center" style={{
          backgroundImage: `url(${backgroundImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }} data-magicpath-id="3" data-magicpath-path="TiltingCard.tsx" />

          {/* Subtle gradient overlay for depth */}
          <div className="absolute inset-0 pointer-events-none opacity-30" style={{
          background: `radial-gradient(circle at ${gradientX}% ${gradientY}%, rgba(255, 255, 255, 0.3), transparent 70%)`
        }} data-magicpath-id="4" data-magicpath-path="TiltingCard.tsx" />
          
          {/* Main content */}
          <SortableContainer dndKitId="b9bd6ce7-cbe4-47a7-92bb-1128b5eea41a" containerType="regular" prevTag="div" className="relative h-full w-full p-10 flex flex-col items-center justify-center text-center z-10" data-magicpath-id="5" data-magicpath-path="TiltingCard.tsx">
            {/* Icon circle */}
            <SortableContainer dndKitId="16b459a8-9e35-480b-b6c8-4534a7c8d5e3" containerType="regular" prevTag="motion.div" className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center mb-8 shadow-2xl backdrop-blur-sm bg-opacity-90" animate={{
            scale: isHovered ? 1.1 : 1
          }} transition={{
            type: 'spring',
            stiffness: 400,
            damping: 15
          }} data-magicpath-id="6" data-magicpath-path="TiltingCard.tsx">
              <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-magicpath-id="7" data-magicpath-path="TiltingCard.tsx">
                <path d="M12 2L2 7l10 5 10-5-10-5z" data-magicpath-id="8" data-magicpath-path="TiltingCard.tsx" />
                <path d="M2 17l10 5 10-5" data-magicpath-id="9" data-magicpath-path="TiltingCard.tsx" />
                <path d="M2 12l10 5 10-5" data-magicpath-id="10" data-magicpath-path="TiltingCard.tsx" />
              </svg>
            </SortableContainer>
            
            {/* Title */}
            <h2 className="text-3xl font-bold text-white mb-4 tracking-tight drop-shadow-lg" data-magicpath-id="11" data-magicpath-path="TiltingCard.tsx">
              Your card title
            </h2>
            
            {/* Description */}
            <p className="text-white/90 text-base leading-relaxed max-w-[280px] drop-shadow-md" data-magicpath-id="12" data-magicpath-path="TiltingCard.tsx">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt.
            </p>
          </SortableContainer>
        </SortableContainer>

        {/* Dynamic shadow overlay that follows mouse */}
        <div className="absolute inset-0 rounded-2xl pointer-events-none" style={{
        background: `radial-gradient(circle at ${gradientX}% ${gradientY}%, rgba(0, 0, 0, 0.2), transparent 60%)`,
        mixBlendMode: 'multiply'
      }} data-magicpath-id="13" data-magicpath-path="TiltingCard.tsx" />

        {/* Highlight overlay for 3D effect */}
        <div className="absolute inset-0 rounded-2xl pointer-events-none" style={{
        background: `radial-gradient(circle at ${gradientX}% ${gradientY}%, rgba(255, 255, 255, 0.2), transparent 50%)`,
        mixBlendMode: 'overlay'
      }} data-magicpath-id="14" data-magicpath-path="TiltingCard.tsx" />
      </SortableContainer>
    </SortableContainer>;
};