import { SortableContainer } from "@/dnd-kit/SortableContainer";
import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
type TiltingCardProps = {
  maxTilt?: number;
  className?: string;
};

// @component: TiltingCard
export const TiltingCard = ({
  maxTilt = 15,
  className = ''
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
  return <SortableContainer dndKitId="03aa7826-3b6a-48d8-a085-9f6d2fdcd417" containerType="regular" prevTag="div" className="flex items-center justify-center p-8" data-magicpath-id="0" data-magicpath-path="TiltingCard.tsx">
      <SortableContainer dndKitId="7b073d54-90ba-4581-a473-76562d9225bf" containerType="regular" prevTag="motion.div" ref={cardRef} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} onMouseEnter={handleMouseEnter} animate={{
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
        <SortableContainer dndKitId="0a32a903-ad41-4fe8-807c-8aafcea4695a" containerType="regular" prevTag="div" className="absolute inset-0 rounded-2xl overflow-hidden" style={{
        background: `radial-gradient(circle at ${gradientX}% ${gradientY}%, #ffffff, #f8f9fa)`,
        boxShadow: isHovered ? '0 30px 60px -15px rgba(0, 0, 0, 0.3), 0 10px 30px -10px rgba(0, 0, 0, 0.15)' : '0 20px 40px -10px rgba(0, 0, 0, 0.2)',
        transition: 'box-shadow 0.3s ease'
      }} data-magicpath-id="2" data-magicpath-path="TiltingCard.tsx">
          {/* Subtle gradient overlay for depth */}
          <div className="absolute inset-0 pointer-events-none opacity-40" style={{
          background: `radial-gradient(circle at ${gradientX}% ${gradientY}%, rgba(255, 255, 255, 0.8), transparent 70%)`
        }} data-magicpath-id="3" data-magicpath-path="TiltingCard.tsx" />
          
          {/* Main content */}
          <SortableContainer dndKitId="0312cc6f-f89b-48cb-bb6c-2f6f5c4322ba" containerType="regular" prevTag="div" className="relative h-full w-full p-10 flex flex-col items-center justify-center text-center" data-magicpath-id="4" data-magicpath-path="TiltingCard.tsx">
            {/* Icon circle */}
            <SortableContainer dndKitId="d360336d-a40f-4af3-a7cf-180f9258b579" containerType="regular" prevTag="motion.div" className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mb-8 shadow-lg" animate={{
            scale: isHovered ? 1.1 : 1
          }} transition={{
            type: 'spring',
            stiffness: 400,
            damping: 15
          }} data-magicpath-id="5" data-magicpath-path="TiltingCard.tsx">
              <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-magicpath-id="6" data-magicpath-path="TiltingCard.tsx">
                <path d="M12 2L2 7l10 5 10-5-10-5z" data-magicpath-id="7" data-magicpath-path="TiltingCard.tsx" />
                <path d="M2 17l10 5 10-5" data-magicpath-id="8" data-magicpath-path="TiltingCard.tsx" />
                <path d="M2 12l10 5 10-5" data-magicpath-id="9" data-magicpath-path="TiltingCard.tsx" />
              </svg>
            </SortableContainer>
            
            {/* Title */}
            <h2 className="text-3xl font-bold text-gray-900 mb-4 tracking-tight" data-magicpath-id="10" data-magicpath-path="TiltingCard.tsx">
              Your card title
            </h2>
            
            {/* Description */}
            <p className="text-gray-600 text-base leading-relaxed max-w-[280px]" data-magicpath-id="11" data-magicpath-path="TiltingCard.tsx">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt.
            </p>
          </SortableContainer>
        </SortableContainer>

        {/* Dynamic shadow overlay that follows mouse */}
        <div className="absolute inset-0 rounded-2xl pointer-events-none" style={{
        background: `radial-gradient(circle at ${gradientX}% ${gradientY}%, rgba(0, 0, 0, 0.08), transparent 60%)`,
        mixBlendMode: 'multiply'
      }} data-magicpath-id="12" data-magicpath-path="TiltingCard.tsx" />

        {/* Highlight overlay for 3D effect */}
        <div className="absolute inset-0 rounded-2xl pointer-events-none" style={{
        background: `radial-gradient(circle at ${gradientX}% ${gradientY}%, rgba(255, 255, 255, 0.6), transparent 50%)`,
        mixBlendMode: 'overlay'
      }} data-magicpath-id="13" data-magicpath-path="TiltingCard.tsx" />
      </SortableContainer>
    </SortableContainer>;
};