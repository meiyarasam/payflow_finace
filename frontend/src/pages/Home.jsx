import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import FeatureCard from '../components/FeatureCard';
import SecurityBadge from '../components/SecurityBadge';

const Home = () => {
    const fadeInUp = {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.6 }
    };

    const staggerContainer = {
        animate: {
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    return (
        <div className="overflow-x-hidden bg-gray-50">
            {/* Split Hero Section */}
            <section className="relative bg-fintech-primary text-white min-h-screen flex items-center overflow-hidden pt-32">
                {/* Background Decor */}
                <div className="absolute top-0 right-0 w-2/3 h-full bg-gradient-to-l from-fintech-accent/5 to-transparent z-0"></div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        {/* Left: Text Content */}
                        <motion.div
                            initial="initial"
                            animate="animate"
                            variants={staggerContainer}
                            className="text-left"
                        >
                            <motion.div variants={fadeInUp} className="inline-flex items-center px-4 py-2 rounded-full border border-fintech-accent/30 bg-fintech-accent/10 backdrop-blur-sm mb-8">
                                <span className="flex h-2 w-2 rounded-full bg-fintech-accent mr-2 animate-pulse"></span>
                                <span className="text-sm font-medium text-fintech-accent tracking-wide">Next Gen Financial Infrastructure</span>
                            </motion.div>

                            <motion.h1 variants={fadeInUp} className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-8 leading-[1.1]">
                                The Future of <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">Digital Finance</span>
                            </motion.h1>

                            <motion.p variants={fadeInUp} className="text-lg text-gray-400 mb-10 max-w-xl leading-relaxed">
                                Empower your enterprise with banking-grade security, real-time analytics, and seamless global payments. Built for scale, designed for speed.
                            </motion.p>

                            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-5">
                                <Link to="/enquiry" className="px-8 py-4 bg-fintech-accent text-fintech-primary rounded-xl font-bold text-lg hover:bg-cyan-400 transition-all shadow-[0_0_20px_rgba(6,182,212,0.3)] text-center">
                                    Get Started
                                </Link>
                                <Link to="/solutions" className="px-8 py-4 bg-white/5 text-white rounded-xl font-bold text-lg backdrop-blur-md border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all text-center">
                                    View Solutions
                                </Link>
                            </motion.div>
                        </motion.div>

                        {/* Right: 3D Visual */}
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="relative hidden lg:block"
                        >
                            <div className="relative z-10">
                                <img
                                    src="/src/assets/hero_dashboard_3d.png"
                                    alt="Fintech Dashboard 3D"
                                    className="w-full h-auto drop-shadow-2xl animate-float"
                                />
                            </div>
                            {/* Glow Effect behind image */}
                            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-fintech-accent/20 rounded-full blur-[100px] -z-10"></div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="py-32 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-20">
                        <h2 className="text-4xl font-bold text-fintech-primary mb-6">Why Industry Leaders Choose Us</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                            We combine cutting-edge technology with banking-grade compliance to deliver the most reliable financial platform on the market.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        <FeatureCard
                            title="Global Payments"
                            description="Accept payments from anywhere in the world with real-time currency conversion and low transaction fees."
                            icon={<svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
                        />
                        <FeatureCard
                            title="Smart Invoicing"
                            description="Automate your billing process with intelligent recurring invoices and automatic payment reminders."
                            icon={<svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>}
                        />
                        <FeatureCard
                            title="Real-time Analytics"
                            description="Gain deep insights into your cash flow with our advanced dashboard and custom reporting tools."
                            icon={<svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>}
                        />
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="relative py-24 overflow-hidden">
                <div className="absolute inset-0 bg-fintech-primary z-0">
                    <div className="absolute inset-0 bg-fintech-accent/5 backdrop-blur-3xl"></div>
                </div>
                <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
                    <h2 className="text-4xl font-bold text-white mb-8">Ready to Scale?</h2>
                    <p className="text-gray-400 mb-10 text-xl">
                        Join thousands of businesses that trust PayFlow for their financial operations.
                    </p>
                    <Link to="/enquiry" className="inline-block px-12 py-5 bg-gradient-to-r from-fintech-accent to-cyan-500 text-fintech-primary rounded-xl font-bold text-lg hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] transition-shadow">
                        Start for Free
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default Home;
