const mongoose = require('mongoose');

const enquirySchema = mongoose.Schema({
    companyName: {
        type: String,
        required: [true, 'Please add a company name']
    },
    contactPerson: {
        type: String,
        required: [true, 'Please add a contact person']
    },
    email: {
        type: String,
        required: [true, 'Please add an email'],
        match: [
            /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
            'Please add a valid email'
        ]
    },
    phone: {
        type: String,
        required: [true, 'Please add a phone number']
    },
    service: {
        type: String,
        required: [true, 'Please select a service']
    },
    message: {
        type: String,
        required: [true, 'Please add a message']
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Enquiry', enquirySchema);
