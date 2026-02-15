const express = require('express');
const router = express.Router();
const Enquiry = require('../models/Enquiry');

// @desc    Create a new enquiry
// @route   POST /api/enquiry
// @access  Public
router.post('/', async (req, res) => {
    try {
        const { companyName, contactPerson, email, phone, service, message } = req.body;

        if (!companyName || !contactPerson || !email || !phone || !service || !message) {
            return res.status(400).json({ message: 'Please fill in all fields' });
        }

        const enquiry = await Enquiry.create({
            companyName,
            contactPerson,
            email,
            phone,
            service,
            message
        });

        res.status(201).json(enquiry);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @desc    Get all enquiries
// @route   GET /api/enquiry
// @access  Public (should be Private in real app)
router.get('/', async (req, res) => {
    try {
        const enquiries = await Enquiry.find().sort({ createdAt: -1 });
        res.status(200).json(enquiries);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @desc    Delete an enquiry
// @route   DELETE /api/enquiry/:id
// @access  Public (should be Private in real app)
router.delete('/:id', async (req, res) => {
    try {
        const enquiry = await Enquiry.findById(req.params.id);

        if (!enquiry) {
            return res.status(404).json({ message: 'Enquiry not found' });
        }

        await enquiry.deleteOne();
        res.status(200).json({ id: req.params.id });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
