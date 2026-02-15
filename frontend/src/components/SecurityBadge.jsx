import React from 'react';

const SecurityBadge = ({ text }) => {
    return (
        <div className="flex items-center space-x-2 bg-fintech-success/10 px-3 py-1 rounded-full border border-fintech-success/20">
            <svg className="w-4 h-4 text-fintech-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-sm font-medium text-fintech-success">{text}</span>
        </div>
    );
};

export default SecurityBadge;
