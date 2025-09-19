import React from 'react';
import { TOURNAMENTS } from '../constants';
import { ExternalLinkIcon } from './icons/ExternalLinkIcon';
import useCountUp from '../hooks/useCountUp';
import useScrollAnimation from '../hooks/useScrollAnimation';

const EsportsSection: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 });
  const prizePool = useCountUp(30000, 2000, isVisible);

  const duplicatedTournaments = [...TOURNAMENTS, ...TOURNAMENTS];

  return (
    <section id="esports" className="py-20 lg:py-32" ref={ref}>
      <div className="max-w-0.1xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        <div className={`reveal ${isVisible ? 'visible' : ''}`}>
          <div className="lg:sticky lg:top-24">
            <div className={`title ${isVisible ? 'visible' : ''}`}>
              <p className="primary-text">
                eSports <span className="text-blue-500">Management</span>
              </p>
            </div>
            <p className="text-lg text-gray-300 mb-8 max-w-xl">
              Asokra, as Lead of Krunker Esports, oversees strategic direction, capital acquisition, and partnership development, while also guiding data-driven initiatives that shape the long-term vision of the competitive ecosystem. DrEvil leads technical development by engineering automation systems, data tools, and infrastructure that streamline tournaments and strengthen operational efficiency. Aaron, as Co-Lead, bridges leadership and community by integrating grassroots players, supporting event execution, and contributing to technical and data-focused discussions that ensure fairness and consistency. Collectively, the team combines strategic leadership, technical innovation, and data-informed decision-making to advance and sustain Krunker Esports.
            </p>

            <div className="bg-gray-900/50 p-6 rounded-lg border border-gray-700/50 backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:border-gray-600/50 hover:shadow-2xl hover:shadow-gray-500/20">
              <p className="text-xl font-bold text-white mb-2">Total Prize Pools Managed</p>
              <div>
                <p className="text-5xl lg:text-6xl font-black text-green-400 tracking-tighter">
                  ${prizePool.toLocaleString()}
                </p>
              </div>
              <p className="text-sm text-gray-400 mt-2">
                In collaboration with our core team: <span className="font-semibold text-[#B59410]">Asokra</span> & <span className="font-semibold text-[#B59410]">Aaron</span>
              </p>
              <p className="text-xs text-gray-500 mt-3 italic">
                *$8,000 of this was generously sponsored by the community. A huge thanks to Asokra & Aaron for handling all communications.
              </p>
            </div>
          </div>
        </div>

        <div className={`w-full reveal ${isVisible ? 'visible' : ''}`} style={{ transitionDelay: '200ms' }}>
          <h3 className="text-4xl font-bold mb-6 text-center lg:text-left">
            <span className="text-white">Managed</span>{" "}
            <span className="text-[#B59410]">Tournaments</span>
          </h3>
          <div className="h-[39rem] overflow-hidden relative marquee-container">
            <div className="marquee-content space-y-3">
              {duplicatedTournaments.map((tourney, index) => (
                <a
                  key={`${tourney.url}-${index}`}
                  href={tourney.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block p-4 bg-gray-900/50 rounded-lg border border-gray-700/50 hover:bg-gray-800/70 hover:border-[#B59410] transition-all duration-300 backdrop-blur-sm"
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-semibold text-white">{tourney.name}</p>
                      <p className="text-xs text-gray-400">Date: {tourney.date}</p>
                      {tourney.sponsors && tourney.sponsors.length > 0 && (
                        <p className="text-xs text-gray-500 mt-1">
                          <span className="font-semibold text-gray-400">Sponsor(s):</span> {tourney.sponsors.join(', ')}
                        </p>
                      )}
                    </div>
                    <ExternalLinkIcon className="w-5 h-5 text-gray-400 flex-shrink-0 ml-4" />
                  </div>
                </a>
              ))}
            </div>
          </div>
          <div className="mt-8 text-center">
            <a
              href="/tournaments"
              className="inline-block join-us-ticket text-lg font-bold py-3 px-8 rounded-lg transition-all duration-300 hover:scale-105"
              aria-label="View all managed tournaments"
            >
              View All Tournaments
            </a>
            <a
              href="/players"
              className="inline-block join-us-ticket text-lg font-bold py-3 px-8 rounded-lg transition-all duration-300 hover:scale-105"
              aria-label="View all players"
            >
              View All Players
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EsportsSection;