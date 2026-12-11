import React from 'react';
import { motion } from 'framer-motion';

export default function Nodes() {
  const techTokens = Array.from({ length: 42 }); 
  
  const tokens = [
    "0", "1", "</>", "{ }", "💻", "✦", "API", "SQL", "JS", 
    "🖳", "JAVA", "PYTHON", "HTML", "SOWMYA", "⚡", "⚙️"
  ];


  const colorPalette = [
    "#0096c7", 
    "#ff007f", 
    "#9d4edd", 
    "#00b4d8" ,
    "#008000",
    "#4169E1",
    "#006400"
  ];

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      zIndex: -1, pointerEvents: 'none', overflow: 'hidden', background: '#eef4f8'
    }}>
      
      {/* బ్యాక్‌గ్రౌండ్ సాఫ్ట్ అంబియంట్ గ్లోస్ */}
      <div style={{
        position: 'absolute', top: '-10%', left: '-5%', width: '500px', height: '500px',
        background: 'radial-gradient(circle, rgba(0, 150, 199, 0.15) 0%, transparent 70%)', filter: 'blur(50px)'
      }} />
      <div style={{
        position: 'absolute', bottom: '-10%', right: '-5%', width: '550px', height: '550px',
        background: 'radial-gradient(circle, rgba(255, 0, 127, 0.12) 0%, transparent 70%)', filter: 'blur(60px)'
      }} />

     
      {techTokens.map((_, i) => {
        const randomX = Math.random() * 95; 
        const randomDelay = Math.random() * 8;
        const randomDuration = 6 + Math.random() * 4; 
        
        const scaleSize = 0.65 + Math.random() * 0.45;
        const assignedColor = colorPalette[i % colorPalette.length];
        const currentToken = tokens[i % tokens.length];

        
        const isInCenterZone = randomX > 18 && randomX < 82;
        const opacitySequence = isInCenterZone 
          ? [0, 0.35, 0, 0, 0.35, 0]
          : [0, 0.45, 0.45, 0];     

        return (
          <motion.div
            key={i}
            initial={{ y: '-10vh', opacity: 0 }}
            animate={{
              y: '105vh',
              opacity: opacitySequence,
              scale: [scaleSize, scaleSize * 1.1, scaleSize]
            }}
            transition={{
              duration: randomDuration,
              repeat: Infinity,
              delay: randomDelay,
              ease: "linear"
            }}
            style={{
              position: 'absolute', 
              left: `${randomX}%`,
              fontFamily: '"Courier New", Courier, monospace',
              fontSize: '16px', 
              fontWeight: '700',
              color: assignedColor,
              textShadow: `0 0 8px ${assignedColor}30`,
              userSelect: 'none'
            }}
          >
            {currentToken}
          </motion.div>
        );
      })}
    </div>
  );
}
