import React from 'react';
import { motion } from 'framer-motion';

interface VisualFrameProps {
  src: string;
  alt: string;
  height?: string;
  accentColor?: string;
  borderRadius?: string;
  overlayOpacity?: number;
}

/**
 * Reusable lazy-loaded visual frame with subtle hover zoom and domain-matched border glow.
 */
const VisualFrame: React.FC<VisualFrameProps> = ({
  src,
  alt,
  height = '260px',
  accentColor = '#00D4FF',
  borderRadius = '16px',
  overlayOpacity = 0.28,
}) => {
  return (
    <motion.div
      whileHover={{ y: -4, borderColor: `${accentColor}66`, boxShadow: `0 18px 40px rgba(0,0,0,0.6), 0 0 28px ${accentColor}22` }}
      transition={{ duration: 0.3 }}
      style={{
        position: 'relative',
        width: '100%',
        height,
        borderRadius,
        overflow: 'hidden',
        border: `1px solid ${accentColor}2b`,
        backgroundColor: '#080a0f',
        boxShadow: `0 12px 32px rgba(0, 0, 0, 0.45)`,
      }}
    >
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          display: 'block',
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background: `linear-gradient(180deg, rgba(10,10,14,${overlayOpacity * 0.4}) 0%, rgba(10,10,14,${overlayOpacity}) 100%)`,
          pointerEvents: 'none',
        }}
      />
    </motion.div>
  );
};

export default VisualFrame;
