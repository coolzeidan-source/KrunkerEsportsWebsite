import React from 'react';
import { ALL_TOURNAMENTS } from '../constants';
import { ExternalLinkIcon } from '../components/icons/ExternalLinkIcon';
import type { Tournament } from '../types';

const dateStringToParts = (dateStr: string) => {
    const monthNames = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
    try {
        const [month, day, year] = dateStr.split('-');
        return {
            month: monthNames[parseInt(month, 10) - 1] || '???',
            day: day || '??',
            year: `20${year || '??'}`
        };
    } catch (e) {
        return { month: 'N/A', day: '', year: '' };
    }
};


interface CardProps {
    tourney: Tournament;
}

const TournamentCard: React.FC<CardProps> = ({ tourney }) => {
    const isLink = tourney.url !== '#';
    const date = dateStringToParts(tourney.date);
    
    const Wrapper = isLink ? 'a' : 'div';
    const wrapperProps = isLink ? {
        href: tourney.url,
        target: "_blank",
        rel: "noopener noreferrer",
    } : {};

    return (
        <Wrapper {...wrapperProps} className={`group tournament-card ${isLink ? 'is-link' : ''}`}>
            <div className="card-date">
                <span className="month">{date.month}</span>
                <span className="day">{date.day}</span>
                <span className="year">{date.year}</span>
            </div>
            <div className="card-content">
                <div>
                    <p className="tournament-name">{tourney.name}</p>
                    {tourney.sponsors && tourney.sponsors.length > 0 && (
                        <p className="text-sm text-gray-400 mt-1">
                          <span className="font-semibold text-gray-500">Sponsored by:</span> {tourney.sponsors.join(', ')}
                        </p>
                    )}
                </div>
                {isLink && (
                    <ExternalLinkIcon className="w-6 h-6 text-gray-500 group-hover:text-[#B59410] transition-colors flex-shrink-0 ml-4" />
                )}
            </div>
        </Wrapper>
    );
};


const TournamentsPage: React.FC = () => {
    return (
        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-16">
                    <h1 className="text-5xl md:text-6xl font-black tracking-tighter text-white">
                        All <span className="text-[#B59410]">Tournaments</span>
                    </h1>
                    <p className="mt-4 text-gray-400">A history of most of the events managed by our team.</p>
                </div>

                <div className="relative pl-8">
                    {/* the line */}
                    <div className="absolute left-0 top-2 h-full w-px bg-gray-700"></div>

                    <div className="space-y-8">
                        {ALL_TOURNAMENTS.map((tourney, index) => (
                            <div key={`${tourney.name}-${index}`} className="relative">
                                {/* dots on line */}
                                <div className="absolute -left-[42px] top-1/2 -translate-y-1/2 h-5 w-5 rounded-full bg-gray-900 border-2 border-[#B59410]"></div>
                                <TournamentCard tourney={tourney} />
                            </div>
                        ))}
                    </div>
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

export default TournamentsPage;