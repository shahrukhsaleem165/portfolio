const Contact = require('../models/Contact');
// const nodemailer = require('nodemailer'); // Uncomment to configure real email

exports.sendMessage = async (req, res) => {
  try {
    const newContact = new Contact(req.body);
    const savedContact = await newContact.save();
    
    // TODO: Implement Nodemailer logic here
    // For now, just save to DB
    
    res.status(201).json(savedContact);
  } catch (err) {
    res.status(500).json(err);
  }
};

exports.getAllMessages = async (req, res) => {
  try {
    const messages = await Contact.find().sort({ createdAt: -1 });
    res.status(200).json(messages);
  } catch (err) {
    res.status(500).json(err);
  }
};
