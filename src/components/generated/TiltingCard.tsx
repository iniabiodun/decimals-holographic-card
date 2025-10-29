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
  const gradientX = rotateY / maxTilt * 50 + 50;
  const gradientY = rotateX / maxTilt * -50 + 50;

  // @return
  return <SortableContainer dndKitId="763a1b55-f5bd-40fd-978f-db6c287533a8" containerType="regular" prevTag="div" className="flex items-center justify-center p-8" data-magicpath-id="0" data-magicpath-path="TiltingCard.tsx">
      <SortableContainer dndKitId="d6974a7e-dbf8-41d1-8423-4167db5df4c0" containerType="regular" prevTag="motion.div" ref={cardRef} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} onMouseEnter={handleMouseEnter} animate={{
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
    }} className={`relative w-[320px] h-[420px] rounded-lg cursor-pointer ${className}`} data-magicpath-id="1" data-magicpath-path="TiltingCard.tsx">
        <SortableContainer dndKitId="c9a0b9e3-9624-4e51-a12b-a2e02a09b550" containerType="regular" prevTag="div" className="absolute inset-0 rounded-lg overflow-hidden shadow-2xl" style={{
        background: `radial-gradient(circle at ${gradientX}% ${gradientY}%, oklch(0.991 0.002 255.7), oklch(0.942 0.003 255.7))`,
        boxShadow: isHovered ? '0 25px 50px -12px oklch(0.187 0.004 262.2 / 0.35)' : '0 25px 50px -12px oklch(0.0 0.0 0 / 0.25)'
      }} data-magicpath-id="2" data-magicpath-path="TiltingCard.tsx">
          <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent pointer-events-none" data-magicpath-id="3" data-magicpath-path="TiltingCard.tsx" />
          
          <SortableContainer dndKitId="714f2a62-9dea-4782-ad3a-7995cfd73261" containerType="regular" prevTag="div" className="relative h-full w-full p-8 flex flex-col justify-between" data-magicpath-id="4" data-magicpath-path="TiltingCard.tsx">
            <SortableContainer dndKitId="52b49068-8029-4621-a4a2-8fa6831ebf3e" containerType="regular" prevTag="div" className="flex flex-col gap-4" data-magicpath-id="5" data-magicpath-path="TiltingCard.tsx">
              <SortableContainer dndKitId="433ca22f-7d76-421a-98e5-1f8871adc855" containerType="regular" prevTag="div" className="w-16 h-16 rounded-full bg-primary flex items-center justify-center" data-magicpath-id="6" data-magicpath-path="TiltingCard.tsx">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary-foreground" data-magicpath-id="7" data-magicpath-path="TiltingCard.tsx">
                  <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" data-magicpath-id="8" data-magicpath-path="TiltingCard.tsx" />
                </svg>
              </SortableContainer>
              
              <SortableContainer dndKitId="a049dc9c-c208-425c-aea9-0d414cc0c5f5" containerType="regular" prevTag="div" data-magicpath-id="9" data-magicpath-path="TiltingCard.tsx">
                <h2 className="text-2xl font-bold text-foreground mb-2" data-magicpath-id="10" data-magicpath-path="TiltingCard.tsx">
                  Premium Card
                </h2>
                <p className="text-muted-foreground text-sm" data-magicpath-id="11" data-magicpath-path="TiltingCard.tsx">
                  Interactive 3D Experience
                </p>
              </SortableContainer>
            </SortableContainer>

            <SortableContainer dndKitId="33097189-7bb3-467d-9012-78e272251caf" containerType="regular" prevTag="div" className="flex flex-col gap-6" data-magicpath-id="12" data-magicpath-path="TiltingCard.tsx">
              <SortableContainer dndKitId="30c9fb88-89eb-42f7-bfcd-9d0123924bc6" containerType="regular" prevTag="div" className="flex flex-col gap-2" data-magicpath-id="13" data-magicpath-path="TiltingCard.tsx">
                <SortableContainer dndKitId="ac467cc7-2350-4d98-ae60-d3deeb41db3b" containerType="regular" prevTag="div" className="flex items-center justify-between" data-magicpath-id="14" data-magicpath-path="TiltingCard.tsx">
                  <span className="text-muted-foreground text-sm" data-magicpath-id="15" data-magicpath-path="TiltingCard.tsx">Balance</span>
                  <span className="text-foreground font-semibold" data-magicpath-id="16" data-magicpath-path="TiltingCard.tsx">$12,459.00</span>
                </SortableContainer>
                <SortableContainer dndKitId="f11e2599-6e0c-49dc-b35f-0973150ab304" containerType="regular" prevTag="div" className="w-full h-2 bg-muted rounded-full overflow-hidden" data-magicpath-id="17" data-magicpath-path="TiltingCard.tsx">
                  <motion.div data-magicpath-motion-tag="motion.div" className="h-full bg-primary" initial={{
                  width: 0
                }} animate={{
                  width: '75%'
                }} transition={{
                  duration: 1,
                  delay: 0.2
                }} data-magicpath-id="18" data-magicpath-path="TiltingCard.tsx" />
                </SortableContainer>
              </SortableContainer>

              <SortableContainer dndKitId="689510e3-8afb-42f1-bd64-0c1dbfc37084" containerType="regular" prevTag="div" className="flex items-center justify-between" data-magicpath-id="19" data-magicpath-path="TiltingCard.tsx">
                <SortableContainer dndKitId="f07ec751-453f-4f4b-8317-2399cd0699fc" containerType="regular" prevTag="div" className="flex flex-col" data-magicpath-id="20" data-magicpath-path="TiltingCard.tsx">
                  <span className="text-muted-foreground text-xs" data-magicpath-id="21" data-magicpath-path="TiltingCard.tsx">Card Number</span>
                  <span className="text-foreground font-mono text-sm" data-magicpath-id="22" data-magicpath-path="TiltingCard.tsx">•••• 4829</span>
                </SortableContainer>
                <SortableContainer dndKitId="635057ef-9133-4e24-a3cf-46e9d9bb7d58" containerType="regular" prevTag="div" className="flex flex-col items-end" data-magicpath-id="23" data-magicpath-path="TiltingCard.tsx">
                  <span className="text-muted-foreground text-xs" data-magicpath-id="24" data-magicpath-path="TiltingCard.tsx">Expires</span>
                  <span className="text-foreground font-mono text-sm" data-magicpath-id="25" data-magicpath-path="TiltingCard.tsx">12/25</span>
                </SortableContainer>
              </SortableContainer>

              <SortableContainer dndKitId="a5cd0a05-a464-459c-b483-31a1334941d8" containerType="regular" prevTag="div" className="flex items-center justify-between pt-4 border-t border-border" data-magicpath-id="26" data-magicpath-path="TiltingCard.tsx">
                <span className="text-foreground font-semibold" data-magicpath-id="27" data-magicpath-path="TiltingCard.tsx">Susan De Sousa</span>
                <SortableContainer dndKitId="08fa1271-1274-4bb0-b77e-6e61ffcce4f4" containerType="regular" prevTag="div" className="w-12 h-12 rounded-full bg-destructive flex items-center justify-center" data-magicpath-id="28" data-magicpath-path="TiltingCard.tsx">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="text-destructive-foreground" data-magicpath-id="29" data-magicpath-path="TiltingCard.tsx">
                    <circle cx="12" cy="12" r="10" data-magicpath-id="30" data-magicpath-path="TiltingCard.tsx" />
                  </svg>
                </SortableContainer>
              </SortableContainer>
            </SortableContainer>
          </SortableContainer>
        </SortableContainer>

        <div className="absolute inset-0 rounded-lg pointer-events-none" style={{
        background: `radial-gradient(circle at ${gradientX}% ${gradientY}%, oklch(0.187 0.004 262.2 / 0.1), transparent 60%)`,
        mixBlendMode: 'overlay'
      }} data-magicpath-id="31" data-magicpath-path="TiltingCard.tsx" />
      </SortableContainer>
    </SortableContainer>;
};