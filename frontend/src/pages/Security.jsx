import React from 'react';
import { motion } from 'framer-motion';

const Security = () => {
    return (
        <div className="bg-fintech-primary text-white min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-36 pb-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="inline-block bg-fintech-accent/20 text-fintech-accent px-4 py-1 rounded-full text-sm font-semibold mb-6">
                            Security First
                        </div>
                        <h1 className="text-4xl lg:text-5xl font-bold mb-6 leading-tight">
                            Uncompromising Security Standards
                        </h1>
                        <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                            We protect your money and data with rigorous compliance, bank-grade encryption, and real-time fraud detection systems. Your trust is our foundation.
                        </p>

                        <div className="space-y-6">
                            <SecurityItem
                                title="End-to-End Encryption"
                                desc="All data is encrypted in transit and at rest using AES-256 protocols."
                            />
                            <SecurityItem
                                title="PCI DSS Compliant"
                                desc="Certified Level 1 PCI DSS provider, ensuring the highest standards of payment security."
                            />
                            <SecurityItem
                                title="24/7 Fraud Monitoring"
                                desc="AI-powered systems monitor transactions round-the-clock to detect preventing suspicious activity."
                            />
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >
                        <div className="absolute inset-0 bg-fintech-accent/20 blur-3xl rounded-full"></div>
                        <div className="relative bg-fintech-secondary p-8 rounded-2xl border border-gray-700 shadow-2xl">
                            <div className="flex items-center justify-center mb-8">
                                <svg className="w-24 h-24 text-fintech-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                </svg>
                            </div>
                            <h3 className="text-2xl font-bold text-center mb-2">100% Secure</h3>
                            <p className="text-center text-gray-400 text-sm mb-6">Verified by global security leaders</p>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="bg-gray-800 p-3 rounded text-center text-xs text-gray-400 font-mono">SOC2 Type II</div>
                                <div className="bg-gray-800 p-3 rounded text-center text-xs text-gray-400 font-mono">ISO 27001</div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

const SecurityItem = ({ title, desc }) => (
    <div className="flex items-start">
        <div className="flex-shrink-0 mt-1">
            <svg className="w-6 h-6 text-fintech-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
            </svg>
        </div>
        <div className="ml-4">
            <h3 className="text-xl font-semibold text-white">{title}</h3>
            <p className="text-gray-400 text-sm mt-1">{desc}</p>
        </div>
    </div>
);

export default Security;
