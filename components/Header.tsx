
import React, { useState, useRef } from 'react';

const navLinks = [
  { href: '#team', label: 'The Team' },
  { href: '#projects', label: 'Projects' },
  { href: '#esports', label: 'eSports' },
  { href: '/players', label: 'Players' },
];

const communityLinks = [
    {
        id: 'nack',
        href: 'https://discord.gg/nJmqWam3tj',
        ariaLabel: 'NACK Discord',
        imgSrc: '/photos/NACK_Logo.png',
        imgAlt: 'NACK Logo',
        description: 'NACK is currently the official pickup server for North America. We provide both a casual and competitive experience for players trying to get better at Krunker.io and start competing.',
    },
    {
        id: 'kpc',
        href: 'https://discord.gg/kpc-672146248182136863',
        ariaLabel: 'KPC Discord',
        imgSrc: '/photos/KPC_Logo.png',
        imgAlt: 'KPC Logo',
        description: 'KPC is the largest competitive Krunker community for Europe. We provide an environment for players to test their skills in the competitive scene through tournaments & pickup games.',
    }
];
const [nackLink, kpcLink] = communityLinks;

interface PopupState {
    id: string;
    rect: DOMRect;
    description: string;
    href: string;
}


const Header: React.FC = () => {
  const [activePopup, setActivePopup] = useState<PopupState | null>(null);
  const hideTimerRef = useRef<number | null>(null);
  const isHomePage = window.location.pathname === '/';

  const handleShowPopup = (id: string, event: React.MouseEvent<HTMLAnchorElement>) => {
    if (hideTimerRef.current) {
      clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }

    const link = communityLinks.find(l => l.id === id);
    if (link) {
      const rect = event.currentTarget.getBoundingClientRect();
      setActivePopup({
        id,
        rect,
        description: link.description,
        href: link.href,
      });
    }
  };

  const handleHidePopup = () => {
    hideTimerRef.current = window.setTimeout(() => {
      setActivePopup(null);
    }, 200);
  };
  
  const handlePopupMouseEnter = () => {
    if (hideTimerRef.current) {
      clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
  };

  const getLinkHref = (link: typeof navLinks[0]) => {
    if (link.href.startsWith('/')) {
        return link.href;
    }
    return isHomePage ? link.href : `/${link.href}`;
  };

  const TickerContent = () => (
    <div className="flex-shrink-0 flex items-center space-x-4 px-4">
      <a
        href={nackLink.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={nackLink.ariaLabel}
        className="block"
        onMouseEnter={(e) => handleShowPopup('nack', e)}
        onMouseLeave={handleHidePopup}
      >
        <img src={nackLink.imgSrc} alt={nackLink.imgAlt} className="h-10 w-10 object-contain transition-transform duration-300 hover:scale-110" />
      </a>
      <span className="join-us-ticket font-black text-base sm:text-lg tracking-wider select-none">JOIN US</span>
      <a
        href={kpcLink.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={kpcLink.ariaLabel}
        className="block"
        onMouseEnter={(e) => handleShowPopup('kpc', e)}
        onMouseLeave={handleHidePopup}
      >
        <img src={kpcLink.imgSrc} alt={kpcLink.imgAlt} className="h-10 w-10 object-contain transition-transform duration-300 hover:scale-110" />
      </a>
    </div>
  );
  
  return (
    <>
      <header className="fixed top-0 z-40 w-full backdrop-blur flex-none transition-colors duration-500 lg:z-50 lg:border-b lg:border-slate-900/10 dark:border-slate-50/[0.06] bg-black/10">
        <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
          
            <div className="flex-1 flex justify-start">
              <a href="/" className="flex items-center text-xl font-bold text-white group">
                <img src="/photos/KrunkerEsportsLogo.png" alt="Krunker eSports Managers Logo" className="h-8 w-8 mr-3" />
                <span className="hidden lg:inline">
                  Krunker eSports <span className="text-[#B59410] group-hover:text-white transition-colors duration-300">Managers</span>
                </span>
              </a>
            </div>

            <div className="flex-1 flex justify-center overflow-hidden" style={{ WebkitMaskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)', maskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)' }}>
              <div
                className="flex pause-on-hover animate-ticker-scroll"
              >
                <TickerContent />
                <TickerContent />
                <TickerContent />
                <TickerContent />
                <TickerContent />
                <TickerContent />
                <TickerContent />
                <TickerContent />
              </div>
            </div>

            <div className="flex-1 flex justify-end">
              <div className="hidden sm:flex items-center sm:space-x-8">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={getLinkHref(link)}
                    className="relative text-sm font-medium text-gray-300 hover:text-[#B59410] transition-colors duration-300 after:content-[''] after:absolute after:left-0 after:bottom-[-4px] after:h-[2px] after:w-0 after:bg-[#B59410] after:transition-all after:duration-300 hover:after:w-full"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

          </div>
        </nav>
      </header>

      {activePopup && activePopup.rect && (
        <div
          style={{
            position: 'fixed',
            top: `${activePopup.rect.bottom + 8}px`,
            left: `${activePopup.rect.left + activePopup.rect.width / 2}px`,
            transform: 'translateX(-50%)',
          }}
          onMouseEnter={handlePopupMouseEnter}
          onMouseLeave={handleHidePopup}
          className="w-64 p-3 bg-gray-900/80 backdrop-blur-sm rounded-lg border border-gray-700/50 text-left origin-top z-[999] animate-fade-scale-in"
          >
          <a href={activePopup.href} target="_blank" rel="noopener noreferrer" className="block text-sm text-gray-300 hover:text-[#B59410] transition-colors">
              {activePopup.description}
          </a>
        </div>
      )}
    </>
  );
};

export default Header;