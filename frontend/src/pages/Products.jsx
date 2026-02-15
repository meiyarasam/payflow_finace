import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

import { services } from '../data/services';

const Products = () => {
    // Use the shared data source
    const products = services;

    return (
        <div className="bg-gray-50 min-h-screen">
            {/* Header Section */}
            <div className="bg-fintech-primary text-white pt-36 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
                    {/* Background elements or patterns can go here */}
                </div>
                <div className="max-w-7xl mx-auto relative z-10 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl sm:text-5xl font-extrabold mb-4"
                    >
                        Our Services
                    </motion.h1>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Everything you need to manage your business finances in one place.
                    </p>
                </div>

            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20 pb-20">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {products.map((product, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 group"
                        >
                            <div className={`h-2 w-full ${product.color}`}></div>
                            <div className="p-8">
                                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-fintech-accent transition-colors">{product.title}</h3>
                                <p className="text-gray-600 mb-6 leading-relaxed">
                                    {product.desc}
                                </p>
                                <ul className="space-y-2">
                                    {product.features.map((feature, i) => (
                                        <li key={i} className="flex items-center text-sm text-gray-500">
                                            <span className={`w-1.5 h-1.5 rounded-full ${product.color} mr-2`}></span>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                                <div className="mt-8">
                                    <Link
                                        to={`/service/${product.id}`}
                                        className="inline-flex items-center text-fintech-accent font-semibold hover:text-fintech-primary transition-colors group-hover:underline decoration-2 underline-offset-4"
                                    >
                                        View Details
                                        <svg className="ml-2 w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                                        </svg>
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div >
    );
};

export default Products;
