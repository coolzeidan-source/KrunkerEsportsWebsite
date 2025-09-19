import React from 'react';

interface TeamMemberInfo {
    name: string;
    slug: string;
    pfp: string;
}

interface AboutMeModalProps {
  member: TeamMemberInfo | null;
  onClose: () => void;
}

const DrEvilContent: React.FC = () => (
    <div className="md:col-span-2 bg-gray-800/50 p-6 rounded-lg border border-gray-700/50 backdrop-blur-sm">
        <h3 className="text-2xl font-semibold mb-4 text-[#B59410]">Developer & Automation, Krunker Esports (2023-Present)</h3>
        <ul className="list-disc list-inside space-y-2 text-gray-300">
            <li>Automated Challonge tournament processes, including bracket generation and map bans.</li>
            <li>Built moderation and data tools for both NACK & KPC competitive circuits.</li>
            <li>Designed and implemented a mini ranked system for Krunker scrims.</li>
            <li>Developed and launched krunkeresports.com to archive and showcase Krunker Esports progress.</li>
            <li>Created automated Discord bots to streamline match reporting, moderation, and player verification.</li>
            <li>Integrated APIs and databases to track player stats, rankings, and match outcomes across events.</li>
            <li>Optimized tournament operations by reducing manual workload through custom automation pipelines.</li>
        </ul>
    </div>
);


const AsokraContent: React.FC = () => (
    <div className="md:col-span-2 bg-gray-800/50 p-6 rounded-lg border border-gray-700/50 backdrop-blur-sm">
        <h3 className="text-2xl font-semibold mb-4 text-[#B59410]">Lead, Krunker Esports (2023–Present | unofficially since 2020)</h3>
        <ul className="list-disc list-inside space-y-2 text-gray-300">
            <li>Raised capital to fund tournaments, league seasons, and competitive initiatives.</li>
            <li>Hosted, coordinated, and managed large- and small-scale tournaments.</li>
            <li>Developed content strategies, including bot systems and community tools.</li>
            <li>Directed investigations and dispute resolution to ensure integrity and fairness.</li>
            <li>Led both short-term initiatives and long-term strategic planning for Krunker Competitive.</li>
            <li>Built partnerships with creators, organizations, and community leaders to expand reach.</li>
            <li>Supported player and community development through outreach and engagement.</li>
        </ul>
    </div>
);

const AaronContent: React.FC = () => (
    <div className="md:col-span-2 bg-gray-800/50 p-6 rounded-lg border border-gray-700/50 backdrop-blur-sm">
        <h3 className="text-2xl font-semibold mb-4 text-[#B59410]">Co-lead, Krunker Esports (2023-Present)</h3>
        <ul className="list-disc list-inside space-y-2 text-gray-300">
            <li>Led collaboration within Tier 2 and lower-tier communities to integrate them into competitive circuits.</li>
            <li>Assisted with event operations, identifying and addressing blind spots during planning and execution.</li>
            <li>Oversaw investigations in Tier 1 and Tier 2 scenes, supporting tournament integrity and rule enforcement.</li>
            <li>Coordinated with organizers to ensure fair play standards and consistent enforcement across regions.</li>
            <li>Built connections between grassroots players and top-level competition, expanding the competitive ecosystem.</li>
            <li>Provided strategic input on tournament formats, schedules, and community engagement initiatives.</li>
            <li>Supported moderation and conflict resolution across leagues to maintain professionalism and trust.</li>
        </ul>
    </div>
);


const ComingSoonContent: React.FC = () => (
    <div className="text-center col-span-1 md:col-span-2 py-16">
        <p className="text-2xl text-gray-400">This page is currently under construction. Check back soon!</p>
    </div>
);


const AboutMeModal: React.FC<AboutMeModalProps> = ({ member, onClose }) => {
    if (!member) return null;

    const renderContent = () => {
        switch (member.slug) {
            case 'drevil':
                return <DrEvilContent />;            
            case 'asokra':
               return <AsokraContent />;
            case 'aaron':
               return <AaronContent />;
            
            // case 'aaron':
            // case 'drevil':
            // case 'asokra':
            //     return <ComingSoonContent />;
            
            default:
                return null;
        }
    }

    return (
        <div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-labelledby="about-me-title"
        >
            <div
                className="bg-gray-900/80 border border-[#B59410]/50 rounded-lg shadow-2xl shadow-[#B59410]/20 w-full max-w-4xl max-h-[90vh] overflow-y-auto animate-fade-scale-in"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="p-6 sm:p-8">
                    <div className="flex justify-between items-start mb-8">
                        <div className="flex items-center">
                            <img src={member.pfp} alt={`${member.name}'s profile picture`} className="w-16 h-16 rounded-full mr-6 object-cover border-2 border-[#B59410] flex-shrink-0" />
                            <div>
                                <h2 id="about-me-title" className="text-3xl font-bold text-white">
                                    About <span className="text-[#B59410]">{member.name}</span>
                                </h2>
                            </div>
                        </div>
                        <button
                            onClick={onClose}
                            className="text-gray-400 hover:text-white transition-colors ml-4"
                            aria-label={`Close about ${member.name} modal`}
                        >
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                        </button>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                       {renderContent()}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AboutMeModal;