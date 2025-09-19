import React from 'react';

const PrivacyPolicy: React.FC = () => {
    return (
        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-12">
                    <h1 className="text-5xl md:text-6xl font-black tracking-tighter text-white">
                        Privacy <span className="text-[#B59410]">Policy</span>
                    </h1>
                    <p className="mt-4 text-gray-400">Effective Date: September 1, 2025</p>
                </div>

                <div className="space-y-8 text-gray-300 bg-gray-900/50 p-6 sm:p-8 rounded-lg border border-gray-700/50 backdrop-blur-sm">
                    <p>At Krunker Esports, we care about your privacy. This Privacy Policy explains what information we collect, how we use it, and your rights. By using www.KrunkerEsports.com, you agree to this Policy.</p>

                    <section>
                        <h2 className="text-2xl font-bold text-[#B59410] mb-3">1. What We Collect</h2>
                        <p>We keep data collection minimal. We may collect:</p>
                        <ul className="list-disc list-inside space-y-2 pl-2 mt-2">
                            <li>Email addresses if you contact us directly.</li>
                            <li>Content from third-party embeds (such as YouTube, Twitch, and Discord), which may collect their own usage data.</li>
                            <li className='list-none'>We do not collect account sign-ups, IP addresses, or tracking data ourselves.</li>
                        </ul>
                    </section>
                    
                    <section>
                        <h2 className="text-2xl font-bold text-[#B59410] mb-3">2. How We Use Information</h2>
                        <p>We may use your information to:</p>
                        <ul className="list-disc list-inside space-y-2 pl-2 mt-2">
                            <li>Respond to inquiries.</li>
                            <li>Showcase content from our esports community.</li>
                            <li>Comply with legal requirements if necessary.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-[#B59410] mb-3">3. Sharing Information</h2>
                        <p>We do not sell or rent your personal information. Third-party embeds (e.g., YouTube, Twitch, Discord) may collect data under their own policies, which we do not control.</p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-[#B59410] mb-3">4. Cookies</h2>
                        <p>We do not use tracking cookies.</p>
                        <ul className="list-disc list-inside space-y-2 pl-2 mt-2">
                            <li>Some third-party embeds may use their own cookies. You can manage or disable these in your browser settings.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-[#B59410] mb-3">5. Data Security</h2>
                        <p>We take reasonable steps to protect your information, but no system is 100% secure. You use the Site at your own risk.</p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-[#B59410] mb-3">6. Data Retention</h2>
                        <p>If you email us, we only keep your information as long as needed to respond. We do not maintain long-term user databases.</p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-[#B59410] mb-3">7. Children’s Privacy</h2>
                        <p>The Site is for users 13 and older. We do not knowingly collect data from children under 13. If we learn that we have, we will delete it.</p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-[#B59410] mb-3">8. International Users & Rights</h2>
                        <p>Depending on where you live, you may have rights under data protection laws like GDPR (Europe) or CCPA/CPRA (California). These may include:</p>
                        <ul className="list-disc list-inside space-y-2 pl-2 mt-2">
                            <li>Accessing the data we hold about you.</li>
                            <li>Correcting or updating your information.</li>
                            <li>Requesting deletion of your information.</li>
                            <li>Withdrawing consent to data use.</li>
                            <li>For GDPR users: the right to portability, to restrict processing, or to lodge a complaint with your local data authority.</li>
                            <li>For California users: the right to know, delete, opt out of sale (we don’t sell), and non-discrimination.</li>
                        </ul>
                        <p className="mt-2">To exercise these rights, email us at: <a href="mailto:communitykrunkeresports@gmail.com" className="text-blue-400 hover:underline">communitykrunkeresports@gmail.com</a></p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-[#B59410] mb-3">9. Changes to This Policy</h2>
                        <p>We may update this Privacy Policy from time to time. If we do, the revised version will be posted here with a new effective date.</p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-[#B59410] mb-3">10. Contact Us</h2>
                        <p>If you have questions about this Privacy Policy, contact us at:</p>
                        <p className="mt-2">📧 <a href="mailto:communitykrunkeresports@gmail.com" className="text-blue-400 hover:underline">communitykrunkeresports@gmail.com</a></p>
                    </section>
                    
                    <p className="pt-4 border-t border-gray-700">© 2025 Krunker Esports. All rights reserved.</p>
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

export default PrivacyPolicy;
