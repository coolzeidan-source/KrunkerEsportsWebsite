
import React, { useState, useEffect } from 'react';
import { PLAYERS } from '../data/playersData';
import { YouTubeIcon, TwitchIcon } from '../components/icons/SocialIcons';
import { GoldMedalIcon, SilverMedalIcon, BronzeMedalIcon } from '../components/icons/MedalIcons';

interface PlayerDetailPageProps {
    playerName: string;
}

const PlayerDetailPage: React.FC<PlayerDetailPageProps> = ({ playerName }) => {
    const player = PLAYERS.find(p => p.name.toLowerCase() === playerName.toLowerCase());
    const [countdown, setCountdown] = useState(6);

    useEffect(() => {
        if (!player) {
            if (countdown <= 0) {
                window.location.href = '/players';
                return;
            }

            const timer = setTimeout(() => {
                setCountdown(countdown - 1);
            }, 1000);

            return () => clearTimeout(timer);
        }
    }, [countdown, player]);

    if (!player) {
        return (
            <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 flex flex-col items-center justify-center text-center min-h-screen">
                <h1 className="text-5xl md:text-6xl font-black tracking-tighter text-white">
                    Player Not <span className="text-[#B59410]">Found</span>
                </h1>
                <p className="mt-4 text-lg text-gray-400">
                    Sorry, we couldn't find a player with that name.
                </p>
                <p className="mt-8 text-gray-500">
                    Redirecting to the players list in {countdown} second{countdown !== 1 ? 's' : ''}...
                </p>
                <a href="/players" className="mt-4 text-lg font-semibold text-[#B59410] hover:text-white transition-colors duration-300">
                    &larr; Back to All Players
                </a>
            </div>
        );
    }
    
    return (
        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
            <div className="max-w-4xl mx-auto">
                <div className="mb-8">
                    <a href="/players" className="text-sm font-semibold text-gray-400 hover:text-[#B59410] transition-colors duration-300 flex items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                        Back to All Players
                    </a>
                </div>

                <div className="bg-gray-900/50 p-6 sm:p-8 rounded-lg border border-gray-700/50 backdrop-blur-sm grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="md:col-span-1 flex flex-col items-center text-center">
                        <div className="relative w-40 h-40">
                             <img src={player.pfp} alt={player.name} className="w-full h-full object-cover rounded-full border-4 border-[#B59410]" />
                             <img src={player.country.flagUrl} alt={player.country.name} className="absolute bottom-2 right-2 w-10 h-auto rounded-md border-2 border-gray-600" />
                        </div>
                        <h1 className="mt-4 text-4xl font-black text-white tracking-wide">{player.name}</h1>
                        <p className="text-gray-400 mt-1">Age: {player.age} | {player.region}</p>
                        
                        <div className="flex items-center justify-center space-x-4 mt-6">
                            {player.socials?.youtube && (
                                <a href={player.socials.youtube} target="_blank" rel="noopener noreferrer" className="social-icon-reimagined youtube" aria-label={`${player.name}'s YouTube`}>
                                    <YouTubeIcon className="w-7 h-7" />
                                </a>
                            )}
                            {player.socials?.twitch && (
                                <a href={player.socials.twitch} target="_blank" rel="noopener noreferrer" className="social-icon-reimagined twitch" aria-label={`${player.name}'s Twitch`}>
                                    <TwitchIcon className="w-7 h-7" />
                                </a>
                            )}
                             {!player.socials?.youtube && !player.socials?.twitch && (
                                 <p className="text-xs text-gray-600">No socials linked</p>
                             )}
                        </div>
                    </div>

                    <div className="md:col-span-2">
                        <div className="flex flex-wrap items-start justify-between gap-6 mb-6">
                            <div>
                                <p className="text-sm font-semibold text-gray-300 uppercase tracking-widest">Total Earnings</p>
                                <p className="text-5xl font-black text-[#B59410] tracking-tighter">${player.earnings.toLocaleString()}</p>
                            </div>
                            <div>
                                <p className="text-sm font-semibold text-gray-300 uppercase tracking-widest text-right">Medals</p>
                                <div className="flex items-center space-x-4 mt-2 justify-end">
                                    <div className="flex items-center text-center flex-col" title={`${player.medals.gold} Gold Medals`}>
                                        <GoldMedalIcon />
                                        <span className="text-lg font-bold text-white mt-1">{player.medals.gold}</span>
                                    </div>
                                    <div className="flex items-center text-center flex-col" title={`${player.medals.silver} Silver Medals`}>
                                        <SilverMedalIcon />
                                        <span className="text-lg font-bold text-white mt-1">{player.medals.silver}</span>
                                    </div>
                                    <div className="flex items-center text-center flex-col" title={`${player.medals.bronze} Bronze Medals`}>
                                        <BronzeMedalIcon />
                                        <span className="text-lg font-bold text-white mt-1">{player.medals.bronze}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold text-white mb-3">Player Bio</h2>
                            <p className="text-gray-300 leading-relaxed whitespace-pre-wrap">{player.bio || 'No biography available for this player.'}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PlayerDetailPage;