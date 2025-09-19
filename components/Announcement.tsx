import React, { useState, useEffect, useRef } from 'react';

const Announcement: React.FC = () => {
    const [isVisible, setIsVisible] = useState(false);
    const hideTimeoutRef = useRef<number | null>(null);
    const showIntervalRef = useRef<number | null>(null);

    const showAnnouncement = () => {
        setIsVisible(true);
        if (hideTimeoutRef.current) clearTimeout(hideTimeoutRef.current);
        hideTimeoutRef.current = window.setTimeout(() => {
            setIsVisible(false);
        }, 30 * 1000);
    };

    useEffect(() => {
        const initialShowTimer = setTimeout(showAnnouncement, 2000);

        showIntervalRef.current = window.setInterval(showAnnouncement, 5 * 60 * 1000);

        return () => {
            clearTimeout(initialShowTimer);
            if (hideTimeoutRef.current) clearTimeout(hideTimeoutRef.current);
            if (showIntervalRef.current) clearInterval(showIntervalRef.current);
        };
    }, []);

    const handleClose = () => {
        if (hideTimeoutRef.current) clearTimeout(hideTimeoutRef.current);
        setIsVisible(false);
    };

    const kpcLink = "https://discord.gg/kpc-672146248182136863";

    return (
        <div
            className={`fixed top-4 right-4 z-[100] w-full max-w-sm transition-all duration-500 ease-in-out ${
                isVisible ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
            }`}
            role="alert"
            aria-live="polite"
            aria-hidden={!isVisible}
        >
            <div className="bg-gray-900/80 backdrop-blur-md border border-[#B59410]/50 rounded-lg shadow-2xl p-4 flex items-start space-x-4">
                <a href={kpcLink} target="_blank" rel="noopener noreferrer" className="flex-shrink-0" aria-label="KPC Discord">
                    <img src="/photos/KPC_Logo.png" alt="KPC Logo" className="h-12 w-12 object-contain" />
                </a>
                <div className="flex-grow">
                    <p className="font-bold text-white">KPC Tournament Announcement</p>
                    <a href={kpcLink} target="_blank" rel="noopener noreferrer" className="text-sm text-[#B59410] hover:underline">
                        Join the $500 tournament now!
                    </a>
                </div>
                <button
                    onClick={handleClose}
                    className="text-gray-500 hover:text-white transition-colors"
                    aria-label="Close announcement"
                >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>
        </div>
    );
};

export default Announcement;