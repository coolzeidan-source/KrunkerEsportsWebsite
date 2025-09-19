

import React, { useState, useEffect } from 'react';

const CustomCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isInViewport, setIsInViewport] = useState(true);

  useEffect(() => {
    document.body.style.cursor = 'none';
    
    const handleMouseEnter = () => setIsInViewport(true);
    const handleMouseLeave = () => setIsInViewport(false);

    document.documentElement.addEventListener('mouseenter', handleMouseEnter);
    document.documentElement.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      document.body.style.cursor = 'auto';
      document.documentElement.removeEventListener('mouseenter', handleMouseEnter);
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const onMouseOver = (e: MouseEvent) => {
        if (e.target instanceof HTMLElement && e.target.closest('a, button')) {
            setIsHovering(true);
        }
    };
    
    const onMouseOut = (e: MouseEvent) => {
        if (e.target instanceof HTMLElement && e.target.closest('a, button')) {
            setIsHovering(false);
        }
    };

    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseover', onMouseOver);
    document.addEventListener('mouseout', onMouseOut);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseover', onMouseOver);
      document.removeEventListener('mouseout', onMouseOut);
    };
  }, []);

  const cursorClasses = isInViewport ? 'opacity-100' : 'opacity-0';

  const cursorDotStyle: React.CSSProperties = {
    transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
  };

  const cursorOutlineStyle: React.CSSProperties = {
    transform: `translate3d(calc(${position.x}px - 12px), calc(${position.y}px - 12px), 0)`,
  };
  
  const dotClasses = `fixed top-0 left-0 w-2 h-2 bg-[#B59410] rounded-full pointer-events-none z-[9999] transition-transform duration-100 ease-out ${cursorClasses} ${isHovering ? 'scale-150' : ''}`;
  const outlineClasses = `fixed w-8 h-8 border-2 border-[#B59410] rounded-full pointer-events-none z-[9999] transition-all duration-300 ease-out ${cursorClasses} ${isHovering ? 'scale-150 opacity-50' : ''}`;

  return (
    <>
      <div className={dotClasses} style={cursorDotStyle} />
      <div className={outlineClasses} style={cursorOutlineStyle} />
    </>
  );
};

export default CustomCursor;