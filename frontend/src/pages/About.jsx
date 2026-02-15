import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <div className="bg-slate-50 min-h-screen">
            {/* Header */}
            <div className="bg-fintech-secondary pt-36 pb-20 text-center text-white">
                <motion.h1
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-4xl font-bold mb-4"
                >
                    About PayFlow Finance
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-gray-400 max-w-2xl mx-auto px-4"
                >
                    Building the financial infrastructure for the next generation of businesses.
                </motion.p>
            </div>

            {/* Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl font-bold text-fintech-primary mb-6">Our Vision & Mission</h2>
                        <p className="text-gray-600 mb-4 leading-relaxed">
                            At PayFlow, we envision a world where financial friction is eliminated. Our mission is to provide businesses of all sizes with the tools they need to manage their money efficiently, securely, and intelligently.
                        </p>
                        <p className="text-gray-600 leading-relaxed">
                            We are committed to constant innovation in the fintech space, leveraging AI and blockchain technology to ensure our users are always ahead of the curve.
                        </p>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="bg-white p-8 rounded-xl shadow-lg border-l-4 border-fintech-accent"
                    >
                        <h3 className="text-xl font-bold text-fintech-primary mb-4">Innovation Focus</h3>
                        <ul className="space-y-3 text-gray-600">
                            <li className="flex items-center">
                                <span className="text-fintech-accent mr-2">✓</span> Real-time Payment Processing
                            </li>
                            <li className="flex items-center">
                                <span className="text-fintech-accent mr-2">✓</span> AI-Driven Financial Insights
                            </li>
                            <li className="flex items-center">
                                <span className="text-fintech-accent mr-2">✓</span> Seamless API Integration
                            </li>
                            <li className="flex items-center">
                                <span className="text-fintech-accent mr-2">✓</span> Global Compliance Standards
                            </li>
                        </ul>
                    </motion.div>
                </div>

                {/* Values */}
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-fintech-primary mb-12">Our Core Values</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <ValueCard title="Trust" description="We build systems that you can rely on, 24/7/365." />
                        <ValueCard title="Security" description="Your data security is our absolute top priority." />
                        <ValueCard title="Transparency" description="No hidden fees. No surprises. Just honest service." />
                    </div>
                </div>
            </div>
        </div>
    );
};

const ValueCard = ({ title, description }) => (
    <motion.div
        whileHover={{ y: -5 }}
        className="bg-white p-6 rounded-lg shadow-md border border-gray-100"
    >
        <h3 className="text-xl font-bold text-fintech-primary mb-2">{title}</h3>
        <p className="text-gray-600">{description}</p>
    </motion.div>
);

export default About;
