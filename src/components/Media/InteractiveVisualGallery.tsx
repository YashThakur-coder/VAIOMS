import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export interface GalleryMediaItem {
  src: string;
  alt: string;
  thumbSrc?: string;
}

interface InteractiveVisualGalleryProps {
  items: GalleryMediaItem[];
  accentColor?: string;
  height?: string;
}

/**
 * Purely visual interactive media switcher with thumbnails and smooth crossfade.
 * Preserves page text without adding extra copy.
 */
const InteractiveVisualGallery: React.FC<InteractiveVisualGalleryProps> = ({
  items,
  accentColor = '#00D4FF',
  height = '380px',
}) => {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!items.length) return null;
  const activeItem = items[activeIndex] ?? items[0];

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
      }}
    >
      <div
        style={{
          position: 'relative',
          width: '100%',
          height,
          borderRadius: '18px',
          overflow: 'hidden',
          border: `1px solid ${accentColor}33`,
          backgroundColor: '#07090e',
          boxShadow: `0 20px 50px rgba(0, 0, 0, 0.55), 0 0 32px ${accentColor}14`,
        }}
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={activeItem.src}
            src={activeItem.src}
            alt={activeItem.alt}
            loading="lazy"
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block',
            }}
          />
        </AnimatePresence>

        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(10,10,14,0.12) 0%, rgba(10,10,14,0.08) 65%, rgba(10,10,14,0.65) 100%)',
            pointerEvents: 'none',
          }}
        />
      </div>

      {items.length > 1 && (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))`,
            gap: '0.75rem',
          }}
        >
          {items.map((item, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={item.src}
                type="button"
                aria-label={item.alt}
                aria-pressed={isSelected}
                onClick={() => setActiveIndex(idx)}
                style={{
                  position: 'relative',
                  height: '68px',
                  borderRadius: '10px',
                  overflow: 'hidden',
                  padding: 0,
                  border: isSelected
                    ? `2px solid ${accentColor}`
                    : '1px solid rgba(255,255,255,0.12)',
                  opacity: isSelected ? 1 : 0.62,
                  boxShadow: isSelected ? `0 0 18px ${accentColor}38` : 'none',
                  transition: 'all 0.25s ease',
                  cursor: 'pointer',
                  backgroundColor: '#090b10',
                }}
              >
                <img
                  src={item.thumbSrc ?? item.src}
                  alt=""
                  loading="lazy"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default InteractiveVisualGallery;
