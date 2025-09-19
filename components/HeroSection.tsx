import React from 'react';
import AnimatedName from './AnimatedName';

const HeroSection: React.FC = () => {
  return (
    <section
      id="home"
      className="relative flex flex-col items-center justify-center min-h-screen text-center pb-20"
    >
      <div className="z-10">
        <AnimatedName name="KRUNKER ESPORTS" />
        <p className="mt-4 text-xl sm:text-2xl text-gray-400">
          Team Managers <span className="text-[#B59410]">&</span> Developers
        </p>
      </div>
    </section>
  );
};

export default HeroSection;
