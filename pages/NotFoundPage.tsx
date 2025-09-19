import React, { useState, useEffect } from 'react';

const NotFoundPage: React.FC = () => {
    const [countdown, setCountdown] = useState(5);

    useEffect(() => {
        if (countdown <= 0) {
            window.location.href = '/';
            return;
        }

        const timer = setTimeout(() => {
            setCountdown(countdown - 1);
        }, 1000);

        return () => clearTimeout(timer);
    }, [countdown]);

    return (
        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 flex flex-col items-center justify-center text-center min-h-screen">
            <h1 className="text-9xl font-black text-gray-400">:(</h1>
            <h2 className="mt-8 text-5xl md:text-6xl font-black tracking-tighter text-white">
                Page Not <span className="text-[#B59410]">Found</span>
            </h2>
            <p className="mt-4 text-lg text-gray-400">
                Oops! Looks like you've taken a wrong turn.
            </p>
            <p className="mt-8 text-gray-500">
                Redirecting you to the homepage in {countdown} second{countdown !== 1 ? 's' : ''}...
            </p>
        </div>
    );
};

export default NotFoundPage;
