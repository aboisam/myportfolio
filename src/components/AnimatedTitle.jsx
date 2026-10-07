import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const AnimatedTitle = ({ roles }) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setIndex((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(intervalId);
  }, [roles]);

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
      <span style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: '600' }}>I am a</span>
      <div style={{ position: 'relative', overflow: 'hidden', height: '3rem', minWidth: '250px' }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -30, opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            style={{ 
              position: 'absolute', 
              top: 0, 
              left: 0,
              fontSize: 'clamp(1.5rem, 3vw, 2rem)',
              fontWeight: '700',
              color: 'var(--bp-accent)'
            }}
          >
            {roles[index]}
            {/* Thick Blue Underline */}
            <motion.div 
              layoutId="underline"
              style={{
                height: '6px',
                background: 'var(--bp-accent)',
                borderRadius: '10px',
                marginTop: '4px',
                width: '100%'
              }}
            />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default AnimatedTitle;
