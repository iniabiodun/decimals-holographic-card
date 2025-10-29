import { SortableContainer } from "@/dnd-kit/SortableContainer";
import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
type TiltingCardProps = {
  maxTilt?: number;
  className?: string;
  portraitImage?: string;
};

// @component: TiltingCard
export const TiltingCard = ({
  maxTilt = 15,
  className = '',
  portraitImage = 'https://storage.googleapis.com/storage.magicpath.ai/user/302489529921712128/assets/70bbcbb4-bf2d-4f4f-99be-b9ecc7d45654.png?X-Goog-Algorithm=GOOG4-RSA-SHA256&X-Goog-Credential=api-storage%40magicpath.iam.gserviceaccount.com%2F20251029%2Fauto%2Fstorage%2Fgoog4_request&X-Goog-Date=20251029T180727Z&X-Goog-Expires=3600&X-Goog-SignedHeaders=host&X-Goog-Signature=48bde3defc6a160e6e3ce29816f38d088926c806e75b525c26e3d33f39f0cc9c4c9ab84b70da6b69500f2d0fcd460e46f033f97266c50e11db95d5c4aa7e093e7be5868e538b4bbd2c09f96d65b1d3bcb272eeda823f605f611f82b7916898c24b27f4d6057d4786e239537eac79c251fac8b277dfcf7005bb3c6a033a1a4c4b269aa19c2754c65614ba77bf351e1d64a601e8f178a1a15a69eb5eb191e2323986b7721f80c2e6b31be52aa30e662158c421bdb75ffef13ed658baea83150c4d42ce1968fa5eb3688c926198f148269a3020191e469035c354a13825e1149da17cceca456949ab731d4de6ed740faed2afc21a5356c512d2835fbf8575a0f3d9'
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
  return <SortableContainer dndKitId="b4ba4727-bb1b-4091-b859-2b0f69e0ab7e" containerType="regular" prevTag="div" className="flex items-center justify-center p-8" data-magicpath-id="0" data-magicpath-path="TiltingCard.tsx">
      <SortableContainer dndKitId="7929b7ed-589b-41fc-a274-f8c506168e3f" containerType="regular" prevTag="motion.div" ref={cardRef} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} onMouseEnter={handleMouseEnter} animate={{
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
        <SortableContainer dndKitId="a0690adf-ba09-4d8b-b030-7972b198bcc4" containerType="regular" prevTag="div" className="absolute inset-0 rounded-2xl overflow-hidden" style={{
        boxShadow: isHovered ? '0 30px 60px -15px rgba(0, 0, 0, 0.5), 0 10px 30px -10px rgba(0, 0, 0, 0.3)' : '0 20px 40px -10px rgba(0, 0, 0, 0.3)',
        transition: 'box-shadow 0.3s ease'
      }} data-magicpath-id="2" data-magicpath-path="TiltingCard.tsx">
          {/* Portrait Image */}
          <div className="absolute inset-0 bg-cover bg-center" style={{
          backgroundImage: `url(${portraitImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }} data-magicpath-id="3" data-magicpath-path="TiltingCard.tsx" />

          {/* Subtle gradient overlay for depth */}
          <div className="absolute inset-0 pointer-events-none opacity-30" style={{
          background: `radial-gradient(circle at ${gradientX}% ${gradientY}%, rgba(255, 255, 255, 0.3), transparent 70%)`
        }} data-magicpath-id="4" data-magicpath-path="TiltingCard.tsx" />
        </SortableContainer>

        {/* Dynamic shadow overlay that follows mouse */}
        <div className="absolute inset-0 rounded-2xl pointer-events-none" style={{
        background: `radial-gradient(circle at ${gradientX}% ${gradientY}%, rgba(0, 0, 0, 0.2), transparent 60%)`,
        mixBlendMode: 'multiply'
      }} data-magicpath-id="5" data-magicpath-path="TiltingCard.tsx" />

        {/* Highlight overlay for 3D effect */}
        <div className="absolute inset-0 rounded-2xl pointer-events-none" style={{
        background: `radial-gradient(circle at ${gradientX}% ${gradientY}%, rgba(255, 255, 255, 0.2), transparent 50%)`,
        mixBlendMode: 'overlay'
      }} data-magicpath-id="6" data-magicpath-path="TiltingCard.tsx" />
      </SortableContainer>
    </SortableContainer>;
};