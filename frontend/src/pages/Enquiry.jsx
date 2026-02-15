import React, { useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';

const Enquiry = () => {
    const [formData, setFormData] = useState({
        companyName: '',
        contactPerson: '',
        email: '',
        phone: '',
        service: '',
        message: ''
    });

    const [status, setStatus] = useState(''); // success, error, loading

    const handleChange = (e) => {
        const { name, value } = e.target;

        // Validation Logic
        if (name === 'companyName' || name === 'contactPerson') {
            // Allow only alphabets and spaces
            if (/[^a-zA-Z\s]/.test(value)) return;
        }

        if (name === 'phone') {
            // Allow only numbers and max 10 digits
            if (/[^0-9]/.test(value) || value.length > 10) return;
        }

        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Final validation before submit
        if (formData.phone.length !== 10) {
            alert('Phone number must be exactly 10 digits.');
            return;
        }

        setStatus('loading');

        try {
            const response = await axios.post('http://localhost:5000/api/enquiry', formData);
            if (response.status === 201) {
                setStatus('success');
                setFormData({
                    companyName: '',
                    contactPerson: '',
                    email: '',
                    phone: '',
                    service: '',
                    message: ''
                });
            }
        } catch (error) {
            console.error(error);
            setStatus('error');
        }
    };

    return (
        <div className="bg-slate-50 min-h-screen pt-36 pb-20 px-4">
            <div className="max-w-3xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-2xl shadow-xl overflow-hidden"
                >
                    <div className="bg-fintech-primary py-10 px-8 text-center text-white">
                        <h1 className="text-3xl font-bold mb-2">Business Enquiry</h1>
                        <p className="text-gray-300">Tell us about your needs and we'll get back to you shortly.</p>
                    </div>

                    <div className="p-8 md:p-12">
                        {status === 'success' && (
                            <div className="mb-6 bg-green-50 text-green-700 p-4 rounded-lg border border-green-200">
                                Thank you! Your enquiry has been submitted successfully. We will contact you soon.
                            </div>
                        )}
                        {status === 'error' && (
                            <div className="mb-6 bg-red-50 text-red-700 p-4 rounded-lg border border-red-200">
                                Something went wrong. Please try again later or contact us directly.
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="companyName" className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
                                    <input
                                        type="text"
                                        id="companyName"
                                        name="companyName"
                                        required
                                        value={formData.companyName}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-fintech-accent focus:border-transparent outline-none transition-all"
                                        placeholder="Acme Corp"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="contactPerson" className="block text-sm font-medium text-gray-700 mb-1">Contact Person</label>
                                    <input
                                        type="text"
                                        id="contactPerson"
                                        name="contactPerson"
                                        required
                                        value={formData.contactPerson}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-fintech-accent focus:border-transparent outline-none transition-all"
                                        placeholder="John Doe"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        required
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-fintech-accent focus:border-transparent outline-none transition-all"
                                        placeholder="john@example.com"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        required
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-fintech-accent focus:border-transparent outline-none transition-all"
                                        placeholder="1234567890"
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-1">Required Service</label>
                                <select
                                    id="service"
                                    name="service"
                                    required
                                    value={formData.service}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-fintech-accent focus:border-transparent outline-none transition-all bg-white"
                                >
                                    <option value="" disabled>Select a service...</option>
                                    <option value="Digital Payments">Digital Payments</option>
                                    <option value="Business Invoicing">Business Invoicing</option>
                                    <option value="Expense Tracking">Expense Tracking</option>
                                    <option value="Financial Analytics">Financial Analytics</option>
                                    <option value="Enterprise Solution">Enterprise Solution</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    required
                                    rows="4"
                                    value={formData.message}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-fintech-accent focus:border-transparent outline-none transition-all"
                                    placeholder="Tell us more about your requirements..."
                                ></textarea>
                            </div>

                            <div className="text-center pt-4">
                                <button
                                    type="submit"
                                    disabled={status === 'loading'}
                                    className={`px-8 py-3 bg-fintech-primary text-white font-bold rounded-lg hover:bg-fintech-secondary transition-colors ${status === 'loading' ? 'opacity-70 cursor-not-allowed' : ''}`}
                                >
                                    {status === 'loading' ? 'Submitting...' : 'Submit Enquiry'}
                                </button>
                            </div>
                        </form>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Enquiry;
