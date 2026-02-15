import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { solutions } from '../data/solutions';

const Solutions = () => {
    return (
        <div className="bg-gray-50 min-h-screen">
            <div className="bg-fintech-primary text-white pt-36 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
                <div className="max-w-7xl mx-auto relative z-10 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl sm:text-5xl font-extrabold mb-4"
                    >
                        Our Solutions
                    </motion.h1>
                    <p className="text-gray-300 max-w-2xl mx-auto text-lg">
                        Tailored financial strategies for every business need.
                    </p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20 pb-20">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {solutions.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="bg-white p-8 rounded-xl shadow-md border border-gray-100 hover:border-fintech-accent/50 transition-all duration-300"
                        >
                            <div className="text-4xl mb-6">{item.icon}</div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">{item.title}</h3>
                            <p className="text-gray-600 mb-6">{item.description}</p>
                            <ul className="space-y-3">
                                {item.features.map((feature, i) => (
                                    <li key={i} className="flex items-center text-sm text-gray-500">
                                        <svg className="w-4 h-4 text-fintech-success mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                        </svg>
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                            <div className="mt-8">
                                <Link
                                    to={`/solution/${item.id}`}
                                    className="inline-flex items-center text-fintech-accent font-semibold hover:text-cyan-600 transition-colors"
                                >
                                    View More
                                    <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                                    </svg>
                                </Link>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Solutions;
