
import React from 'react';

interface AnimatedNameProps {
  name: string;
}

const AnimatedName: React.FC<AnimatedNameProps> = ({ name }) => {
  const characters = name.split('');

  return (
    <h1 className="group text-7xl sm:text-8xl md:text-9xl font-black tracking-tighter text-gray-200 cursor-pointer select-none" aria-label={name}>
      {characters.map((char, index) => (
        <span
          key={index}
          className="inline-block relative overflow-hidden"
          style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0% 100%)' }}
        >
          <span
            className="inline-block transition-transform duration-500 ease-out group-hover:translate-y-[-100%]"
            style={{ transitionDelay: `${index * 0.05}s` }}
          >
            {char === ' ' ? '\u00A0' : char}
          </span>
          <span
            className="absolute left-0 inline-block text-[#B59410] transition-transform duration-500 ease-out translate-y-full group-hover:translate-y-0"
            style={{ transitionDelay: `${index * 0.05}s` }}
          >
            {char === ' ' ? '\u00A0' : char}
          </span>
        </span>
      ))}
    </h1>
  );
};

export default AnimatedName;
