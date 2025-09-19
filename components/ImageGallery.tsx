import React, { useEffect, useState, useMemo } from 'react';

interface ImageGalleryProps {
  images: string[];
  onClose: () => void;
}

interface ImgStyle {
  top: number;
  left: number;
  width: number;
  rotation: number;
}

const ImageGallery: React.FC<ImageGalleryProps> = ({ images, onClose }) => {
  const [isMounted, setIsMounted] = useState(false);
  const [activeImage, setActiveImage] = useState<number | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsMounted(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const handleImageClick = (e: React.MouseEvent, index: number) => {
    e.stopPropagation();
    setActiveImage(index);
  };

  const handleClose = () => {
    if (activeImage !== null) {
      setActiveImage(null);
    } else {
      onClose();
    }
  };

  const randomLayout = useMemo(() => {
    const placed: ImgStyle[] = [];

    const modalZone = {
      top: 20,
      bottom: 80,
      left: 25,
      right: 75,
    };

    const tryPlace = (i: number): ImgStyle => {
      for (let attempt = 0; attempt < 100; attempt++) {
        const width = Math.random() * 10 + 12;
        const top = Math.random() * (100 - width - 10) + 5;
        const left = Math.random() * (100 - width - 10) + 5;
        const rotation = Math.floor(Math.random() * 20 - 10);

        const candidate = { top, left, width, rotation };

        const inModal =
          candidate.top < modalZone.bottom &&
          candidate.top + candidate.width > modalZone.top &&
          candidate.left < modalZone.right &&
          candidate.left + candidate.width > modalZone.left;

        if (inModal) continue;

        const overlaps = placed.some((p) => {
          const dx = Math.abs(p.left - left);
          const dy = Math.abs(p.top - top);
          return dx < (p.width + width) * 0.7 && dy < (p.width + width) * 0.7;
        });

        if (!overlaps) return candidate;
      }

      
      return { top: 10 + i * 8, left: 10 + i * 10, width: 15, rotation: 0 };
    };

    for (let i = 0; i < images.length; i++) {
      placed.push(tryPlace(i));
    }

    return placed;
  }, [images]);

  return (
    <div
      className={`fixed inset-0 z-[60] flex items-center justify-center animate-fade-in transition-all duration-500 ${
        activeImage !== null ? 'backdrop-blur-md' : ''
      }`}
      onClick={handleClose}
    >
      {images.map((src, index) => {
        const layout = randomLayout[index];
        if (!layout) return null;

        const isActive = activeImage === index;
        const isAnotherActive = activeImage !== null && !isActive;

        const baseClasses =
          'absolute bg-black/40 rounded-md shadow-lg cursor-pointer transition-all duration-500 ease-in-out';
        const visibilityClasses = isMounted ? 'opacity-100' : 'opacity-0';
        const interactionClasses = isAnotherActive
          ? 'opacity-0 scale-75 pointer-events-none'
          : 'opacity-100';
        const hoverClasses =
          activeImage === null ? 'image-border-animate hover:z-20' : '';

        const dynamicStyle: React.CSSProperties = isActive
          ? {
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%) scale(1)',
              width: 'auto',
              height: 'auto',
              maxWidth: '75vw',
              maxHeight: '75vh',
              zIndex: 50,
              padding: '6px',
            }
          : {
              top: `${layout.top}%`,
              left: `${layout.left}%`,
              width: `${layout.width}%`,
              transform: `rotate(${layout.rotation}deg)`,
              transitionDelay: `${index * 70}ms`,
            };

        return (
          <div
            key={src}
            className={`${baseClasses} ${visibilityClasses} ${interactionClasses} ${hoverClasses}`}
            style={dynamicStyle}
            onClick={(e) => handleImageClick(e, index)}
          >
            <img
              src={src}
              alt={`Gallery image ${index + 1}`}
              className="w-full h-full object-contain rounded"
            />
          </div>
        );
      })}
    </div>
  );
};

export default ImageGallery;
