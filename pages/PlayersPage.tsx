// FIX: Import React hooks to resolve 'Cannot find name' errors.
import React, { useRef, useEffect, useState, useMemo } from 'react';
import { PLAYERS } from '../data/playersData';
import type { Player } from '../types';
import useScrollAnimation from '../hooks/useScrollAnimation';
import { GoldMedalIcon, SilverMedalIcon, BronzeMedalIcon } from '../components/icons/MedalIcons';

type SortOption = 'earnings' | 'name' | 'region';

interface PlayerCardProps {
    player: Player;
    isVisible: boolean;
    delay: number;
}

const PlayerCard: React.FC<PlayerCardProps> = ({ player, isVisible, delay }) => {
    const cardRef = useRef<HTMLAnchorElement>(null);

    useEffect(() => {
        const card = cardRef.current;
        if (!card) return;

        const handleMouseMove = (e: MouseEvent) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const rotateX = (rect.height / 2 - y) / (rect.height / 2) * -8;
            const rotateY = (x - rect.width / 2) / (rect.width / 2) * 8;
            
            card.style.setProperty('--glow-x', `${x}px`);
            card.style.setProperty('--glow-y', `${y}px`);
            card.style.setProperty('--rotate-x', `${rotateX}deg`);
            card.style.setProperty('--rotate-y', `${rotateY}deg`);
        };

        const handleMouseLeave = () => {
            card.style.setProperty('--rotate-x', '0deg');
            card.style.setProperty('--rotate-y', '0deg');
        };

        card.addEventListener('mousemove', handleMouseMove);
        card.addEventListener('mouseleave', handleMouseLeave);

        return () => {
            card.removeEventListener('mousemove', handleMouseMove);
            card.removeEventListener('mouseleave', handleMouseLeave);
        };
    }, []);

    return (
        <a
            href={`/players/${player.name.toLowerCase()}`}
            ref={cardRef} 
            className={`player-card-reimagined group reveal ${isVisible ? 'visible' : ''}`}
            style={{ transitionDelay: `${delay}ms` }}
        >
            <div className="player-card-inner">
                <div className="player-card-glow"></div>
                <div className="player-card-border"></div>
                
                <div className="absolute top-4 right-4 z-20 flex items-center space-x-2 bg-black/40 backdrop-blur-sm p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                    <div className="flex items-center" title={`${player.medals.gold} Gold Medals`}>
                        <GoldMedalIcon />
                        <span className="text-sm font-bold text-white ml-1">{player.medals.gold}</span>
                    </div>
                    <div className="flex items-center" title={`${player.medals.silver} Silver Medals`}>
                        <SilverMedalIcon />
                        <span className="text-sm font-bold text-white ml-1">{player.medals.silver}</span>
                    </div>
                    <div className="flex items-center" title={`${player.medals.bronze} Bronze Medals`}>
                        <BronzeMedalIcon />
                        <span className="text-sm font-bold text-white ml-1">{player.medals.bronze}</span>
                    </div>
                </div>

                <div className="p-6 relative z-10 flex flex-col h-full">
                    {/* Top Section: PFP and Name */}
                    <div className="flex items-center mb-4">
                        <div className="pfp-frame">
                            <img src={player.pfp} alt={player.name} className="pfp-image" />
                        </div>
                        <div className="ml-4">
                            <h3 className="text-2xl font-black text-white tracking-wide">{player.name}</h3>
                            <div className="flex items-center mt-1">
                                <img src={player.country.flagUrl} alt={player.country.name} className="w-5 h-auto rounded-sm mr-2 border border-gray-600" />
                                <p className="text-sm text-gray-400">Age: {player.age} | {player.region}</p>
                            </div>
                        </div>
                    </div>

                    {/* Middle Section: Earnings */}
                    <div className="flex-grow flex items-center justify-center my-4">
                        <div className="earnings-panel">
                            <p className="text-sm font-semibold text-gray-300 uppercase tracking-widest">Total Earnings</p>
                            <p className="text-4xl font-black text-[#B59410] tracking-tighter">${player.earnings.toLocaleString()}</p>
                        </div>
                    </div>

                </div>
            </div>
        </a>
    );
};


const PlayersPage: React.FC = () => {
    const { ref, isVisible } = useScrollAnimation<HTMLDivElement>({ threshold: 0.05 });
    const [sortBy, setSortBy] = useState<SortOption>('earnings');

    const sortedPlayers = useMemo(() => {
        const players = [...PLAYERS];
        switch (sortBy) {
            case 'name':
                return players.sort((a, b) => a.name.localeCompare(b.name));
            case 'region':
                const regionOrder: { [key in Player['region']]: number } = { EU: 1, NA: 2, APAC: 3 };
                return players.sort((a, b) => (regionOrder[a.region] || 99) - (regionOrder[b.region] || 99));
            case 'earnings':
            default:
                return players.sort((a, b) => b.earnings - a.earnings);
        }
    }, [sortBy]);

    const SortButton: React.FC<{ value: SortOption; label: string }> = ({ value, label }) => (
        <button
            onClick={() => setSortBy(value)}
            className={sortBy === value ? 'active-sort-button' : 'sort-button'}
            aria-pressed={sortBy === value}
        >
            {label}
        </button>
    );

    return (
        <div ref={ref} className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
            <div className="max-w-6xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-8">
                    <div>
                        <h1 className="text-5xl md:text-6xl font-black tracking-tighter text-white text-center md:text-left">
                            Meet The <span className="text-[#B59410]">Players</span>
                        </h1>
                        <p className="mt-2 text-sm italic text-gray-500 text-center md:text-left">
                           This data could change soon as it only reflects community esports from July 2024 onwards.
                        </p>
                    </div>
                    <div className="flex-shrink-0 flex items-center justify-center p-1 bg-gray-900/50 border border-gray-700/50 rounded-lg space-x-1 backdrop-blur-sm">
                        <SortButton value="earnings" label="Earnings" />
                        <SortButton value="name" label="Name" />
                        <SortButton value="region" label="Region" />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 md:gap-10">
                    {sortedPlayers.map((player, index) => (
                       <PlayerCard 
                            key={player.id} 
                            player={player}
                            isVisible={isVisible}
                            delay={index * 100}
                       />
                    ))}
                </div>

                <div className="text-center mt-16">
                    <a href="/" className="text-lg font-semibold text-[#B59410] hover:text-white transition-colors duration-300">
                        &larr; Back to Home
                    </a>
                </div>
            </div>
        </div>
    );
};

export default PlayersPage;