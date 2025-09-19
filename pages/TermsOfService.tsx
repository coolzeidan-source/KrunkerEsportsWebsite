import React from 'react';

const TermsOfService: React.FC = () => {
    return (
        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-12">
                    <h1 className="text-5xl md:text-6xl font-black tracking-tighter text-white">
                        Terms of <span className="text-[#B59410]">Service</span>
                    </h1>
                    <p className="mt-4 text-gray-400">Effective Date: September 1, 2025</p>
                </div>

                <div className="space-y-8 text-gray-300 bg-gray-900/50 p-6 sm:p-8 rounded-lg border border-gray-700/50 backdrop-blur-sm">
                    <p>Welcome to Krunker Esports (“we,” “our,” or “us”). By using our website at www.KrunkerEsports.com (the “Site”), you agree to these Terms.</p>
                    
                    <section>
                        <h2 className="text-2xl font-bold text-[#B59410] mb-3">1. Content and Ownership</h2>
                        <p>All logos, graphics, images, videos, and text on this Site belong to Krunker Esports or our partners. Please do not copy, modify, or reuse without permission.</p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-[#B59410] mb-3">2. Third-Party Content</h2>
                        <p>We may feature or link to third-party platforms such as YouTube, Twitch, and Discord. We are not responsible for the content, policies, or availability of those platforms.</p>
                    </section>
                    
                    <section>
                        <h2 className="text-2xl font-bold text-[#B59410] mb-3">3. Disclaimer</h2>
                        <p>The Site is provided “as-is.” We make no guarantees about uptime, accuracy, or completeness of the information.</p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-[#B59410] mb-3">4. Limitation of Liability</h2>
                        <p>To the fullest extent permitted by law, Krunker Esports is not responsible for any damages, losses, or issues arising from your use of the Site or reliance on its content.</p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-[#B59410] mb-3">5. Changes</h2>
                        <p>We may update these Terms from time to time. Any changes will be posted on this page with a new effective date.</p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-[#B59410] mb-3">6. Governing Law</h2>
                        <p>These Terms are governed by applicable international laws and are intended to apply neutrally, without reliance on any single country’s laws.</p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-[#B59410] mb-3">7. Contact</h2>
                        <p>Questions? Reach us at:</p>
                        <p className="mt-2">
                            📧 <a href="mailto:communitykrunkeresports@gmail.com" className="text-blue-400 hover:underline">communitykrunkeresports@gmail.com</a>
                        </p>
                    </section>

                    <p className="pt-4 border-t border-gray-700 select-none">© 2025 Krunker Esports. All rights reserved.</p>
                </div>
                <div className="text-center mt-12">
                    <a href="/" className="text-lg font-semibold text-[#B59410] hover:text-white transition-colors duration-300">
                        &larr; Back to Home
                    </a>
                </div>
            </div>
        </div>
    );
};

export default TermsOfService;