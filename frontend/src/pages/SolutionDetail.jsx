import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { solutions } from '../data/solutions';

const SolutionDetail = () => {
    const { id } = useParams();
    const solution = solutions.find(s => s.id === id);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    if (!solution) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <div className="text-center">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">Solution Not Found</h2>
                    <p className="text-gray-600 mb-8">The solution you are looking for does not exist.</p>
                    <Link to="/solutions" className="bg-fintech-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-fintech-secondary transition-colors">
                        Back to Solutions
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-slate-50 min-h-screen pt-36 pb-20 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                {/* Back Link */}
                <div className="mb-8">
                    <Link to="/solutions" className="inline-flex items-center text-fintech-primary font-medium hover:text-fintech-accent transition-colors">
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        Back to Solutions
                    </Link>
                </div>

                <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
                    <div className="p-8 md:p-12">
                        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-8">
                            <div>
                                <h1 className="text-4xl font-bold text-gray-900 mb-4">{solution.title}</h1>
                                <p className="text-xl text-gray-600 max-w-3xl leading-relaxed">
                                    {solution.description}
                                </p>
                            </div>
                            <div className="hidden md:flex items-center justify-center w-24 h-24 rounded-full bg-slate-100 text-6xl">
                                {solution.icon}
                            </div>
                        </div>

                        {/* Full Description */}
                        <div className="mb-12">
                            <h2 className="text-2xl font-bold text-gray-900 mb-4">The Solution</h2>
                            <p className="text-gray-600 leading-relaxed text-lg">
                                {solution.fullDescription}
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                            {/* Key Features */}
                            <div>
                                <h3 className="text-xl font-bold text-gray-900 mb-6">Key Features</h3>
                                <ul className="space-y-4">
                                    {solution.features.map((feature, index) => (
                                        <li key={index} className="flex items-center text-gray-600">
                                            <svg className="w-5 h-5 text-fintech-success mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                            </svg>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Benefits */}
                            <div>
                                <h3 className="text-xl font-bold text-gray-900 mb-6">Your Benefits</h3>
                                <ul className="space-y-4">
                                    {solution.benefits.map((benefit, index) => (
                                        <motion.li
                                            key={index}
                                            initial={{ opacity: 0, x: 20 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: index * 0.1 }}
                                            className="flex items-start"
                                        >
                                            <svg className={`flex-shrink-0 w-6 h-6 ${solution.color || 'text-fintech-accent'} mr-3`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                            <span className="text-gray-600">{benefit}</span>
                                        </motion.li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        {/* CTA Section */}
                        <div className="mt-16 pt-10 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-6">
                            <div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-2">Build your future with PayFlow</h3>
                                <p className="text-gray-600">Let's verify if our {solution.title} package is right for you.</p>
                            </div>
                            <Link to="/enquiry" className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-base font-bold rounded-lg text-white bg-fintech-primary hover:bg-fintech-secondary transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all">
                                Contact Sales
                                <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SolutionDetail;
