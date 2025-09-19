import React, { useState } from 'react';
import { DiscordIcon, EmailIcon } from './icons/SocialIcons';
import useScrollAnimation from '../hooks/useScrollAnimation';
import AboutMeModal from './AboutMeModal';

const teamMembers = [
    {
        name: 'Asokra (Jake)',
        role: 'Lead Esports Manager',
        slug: 'asokra',
        pfp: '/photos/AsokraPfp.png',
        flags: ['https://upload.wikimedia.org/wikipedia/en/a/a4/Flag_of_the_United_States.svg'],
        socials: [
            { Icon: DiscordIcon, url: 'https://discord.com/users/815003739702034482', color: '#a5b4fc' },
            { Icon: EmailIcon, url: 'mailto:asokrapvps@gmail.com', color: '#f9a8d4' },
        ],
    },
    {
        name: 'DrEvil (Abdo)',
        role: 'Development & Automation',
        slug: 'drevil',
        pfp: '/photos/DrEvilPfp.png',
        flags: [
            'https://upload.wikimedia.org/wikipedia/commons/f/fe/Flag_of_Egypt.svg',
            'https://upload.wikimedia.org/wikipedia/commons/c/cb/Flag_of_the_United_Arab_Emirates.svg'
        ],
        socials: [
            { Icon: DiscordIcon, url: 'https://discord.com/users/9370718294100000987', color: '#a5b4fc' },
            { Icon: EmailIcon, url: 'mailto:drevil6766@gmail.com', color: '#f9a8d4' },
        ],
    },
    {
        name: 'RT3126 (Aaron)',
        role: 'Assistant eSports Manager',
        slug: 'aaron',
        pfp: '/photos/AaronPfp.png',
        flags: ['https://upload.wikimedia.org/wikipedia/en/c/cf/Flag_of_Canada.svg'],
        socials: [
            { Icon: DiscordIcon, url: 'https://discord.com/users/735555013426020372', color: '#a5b4fc' },
            { Icon: EmailIcon, url: 'mailto:aaronren2112@gmail.com', color: '#f9a8d4' },
        ],
    },
];

type TeamMember = typeof teamMembers[0];

const TeamSection: React.FC = () => {
    const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 });
    const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

    return (
        <>
            <section id="team" className="py-20 lg:py-32" ref={ref}>
                <h2 className={`text-5xl md:text-6xl font-black tracking-tighter text-center mb-16 text-white reveal ${isVisible ? 'visible' : ''}`}>
                    THE <span className="text-[#B59410]">TEAM</span>
                </h2>
                <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
                    {teamMembers.map((member, index) => (
                        <div 
                            key={member.name} 
                            className={`relative group flex flex-col items-center text-center p-8 bg-gray-800/50 rounded-lg border border-gray-700/50 hover:border-[#B59410] transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-[#B59410]/10 reveal ${isVisible ? 'visible' : ''}`}
                            style={{ transitionDelay: `${index * 200}ms` }}
                        >
                            <button
                                onClick={() => setSelectedMember(member)}
                                className="absolute top-4 right-4 bg-gray-900/80 text-[#B59410] text-xs font-bold py-1 px-3 rounded-full opacity-0 transform translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-[#B59410] hover:text-black z-10"
                                aria-label={`About ${member.name}`}
                            >
                                About me :)
                            </button>
                            <div className="relative mb-6">
                                <div className="relative w-40 h-40 rounded-full overflow-hidden border-4 border-gray-700 group-hover:border-[#B59410] transition-all duration-300 bg-black">
                                    <img 
                                        src={member.pfp} 
                                        alt={member.name} 
                                        className="relative w-full h-full object-cover"
                                    />
                                </div>

                                <div className="absolute bottom-1 left-1 flex items-center space-x-1 transition-all duration-300 ease-out opacity-0 transform scale-0 group-hover:opacity-100 group-hover:scale-100 origin-bottom-left">
                                    {member.flags.map((flag, flagIndex) => (
                                        <img
                                            key={flagIndex}
                                            src={flag}
                                            alt=""
                                            className="w-8 h-5 object-cover rounded-sm border-2 border-gray-500"
                                            aria-hidden="true"
                                        />
                                    ))}
                                </div>
                            </div>

                            <div className="text-center overflow-hidden transition-all duration-300 ease-in-out max-h-0 group-hover:max-h-12 group-hover:mb-2">
                                <p className="text-lg font-semibold text-[#B59410]">{member.role}</p>
                            </div>

                            <h3 className="text-2xl font-bold text-white mb-6 transition-all duration-300 group-hover:mb-4">{member.name}</h3>
                            
                            <div className="flex space-x-4 transition-all duration-300 group-hover:scale-90">
                                {member.socials.map(({ Icon, url, color }, socialIndex) => (
                                    <a 
                                        key={socialIndex}
                                        href={url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="glow-box text-white"
                                        style={{'--clr': color} as React.CSSProperties}
                                        aria-label={`${member.name}'s profile`}
                                    >
                                        <Icon className="w-8 h-8"/>
                                    </a>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </section>
            <AboutMeModal member={selectedMember} onClose={() => setSelectedMember(null)} />
        </>
    );
};

export default TeamSection;