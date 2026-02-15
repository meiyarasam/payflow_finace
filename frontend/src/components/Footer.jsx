import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-fintech-primary text-gray-300 border-t border-gray-800">
            <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="mb-8 md:mb-0">
                        <h3 className="text-2xl font-bold text-white mb-4">PayFlow<span className="text-fintech-accent">Finance</span></h3>
                        <p className="text-sm leading-relaxed">
                            Empowering businesses with secure, scalable, and innovative financial solutions.
                            Your growth is our priority.
                        </p>
                    </div>
                    <div>
                        <h4 className="text-lg font-semibold text-white mb-4">Platform</h4>
                        <ul className="space-y-2">
                            <li><Link to="/products" className="hover:text-fintech-accent transition-colors">Services</Link></li>
                            <li><Link to="/solutions" className="hover:text-fintech-accent transition-colors">Solutions</Link></li>
                            <li><Link to="/security" className="hover:text-fintech-accent transition-colors">Security</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-lg font-semibold text-white mb-4">Company</h4>
                        <ul className="space-y-2">
                            <li><Link to="/about" className="hover:text-fintech-accent transition-colors">About Us</Link></li>
                            <li><Link to="/contact" className="hover:text-fintech-accent transition-colors">Contact</Link></li>
                            <li><Link to="/enquiry" className="hover:text-fintech-accent transition-colors">Enquiry</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-lg font-semibold text-white mb-4">Contact</h4>
                        <ul className="space-y-2 text-sm">
                            <li>123 Finance District, City</li>
                            <li>support@payflow.com</li>
                            <li>+1 (555) 123-4567</li>
                        </ul>
                    </div>
                </div>
                <div className="mt-8 border-t border-gray-800 pt-8 text-center">
                    <p className="text-sm text-gray-500">
                        &copy; {new Date().getFullYear()} PayFlow Finance. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
