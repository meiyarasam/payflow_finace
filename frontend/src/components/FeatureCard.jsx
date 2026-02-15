import React from 'react';
import { motion } from 'framer-motion';

const FeatureCard = ({ title, description, icon }) => {
    return (
        <motion.div
            whileHover={{ y: -10 }}
            className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-2xl hover:shadow-fintech-accent/10 hover:border-fintech-accent/30 transition-all duration-300 group"
        >
            <div className="h-16 w-16 bg-gradient-to-br from-fintech-accent/10 to-blue-500/10 rounded-2xl flex items-center justify-center mb-6 text-fintech-accent group-hover:scale-110 transition-transform duration-300">
                {icon}
            </div>
            <h3 className="text-2xl font-bold text-fintech-primary mb-3 group-hover:text-fintech-accent transition-colors">{title}</h3>
            <p className="text-gray-600 leading-relaxed text-lg">
                {description}
            </p>
        </motion.div>
    );
};

export default FeatureCard;
