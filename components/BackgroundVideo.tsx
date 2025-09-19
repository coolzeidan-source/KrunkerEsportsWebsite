import React, { useRef, useEffect, useState } from 'react';

const BackgroundVideo: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoStyle, setVideoStyle] = useState({});

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const video = videoRef.current;
      if (!video) return;

      const viewportHeight = window.innerHeight;
      const scrollPercent = Math.min(scrollY / (viewportHeight * 0.75), 1);

      if (scrollPercent > 0.9 && !video.paused) {
        video.pause();
      } else if (scrollPercent <= 0.9 && video.paused) {
        video.play().catch(() => {});
      }

      const blur = scrollPercent * 20;
      const sepia = scrollPercent * 0.85;
      const brightness = 1 - scrollPercent * 0.5;

      setVideoStyle({
        filter: `blur(${blur}px) sepia(${sepia}) brightness(${brightness})`,
        transition: 'filter 0.3s ease-out',
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <video
      ref={videoRef}
      src="/videos/krunker-bg.mp4"
      autoPlay
      muted
      loop
      playsInline
      className="fixed top-0 left-0 w-full h-full object-cover -z-50"
      style={videoStyle}
    />
  );
};

export default BackgroundVideo;
