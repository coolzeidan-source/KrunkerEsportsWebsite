import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer className="py-8 border-t border-gray-800">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-500 select-none">
                <p>&copy; {new Date().getFullYear()} Krunker eSports Managers. All rights reserved.</p>
                <div className="mt-4 flex justify-center space-x-4">
                    <a href="/terms-of-service" className="text-sm text-gray-400 hover:text-[#B59410] transition-colors duration-300">
                        Terms of Service
                    </a>
                    <a href="/privacy-policy" className="text-sm text-gray-400 hover:text-[#B59410] transition-colors duration-300">
                        Privacy Policy
                    </a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;