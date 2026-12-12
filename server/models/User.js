const mongoose = require('mongoose');

const User = new mongoose.Schema({

    login: {
        type: String,
        required: true,
        unique: true,
        minlength: 6
    },

    password: {
        type: String,
        required: true
    },

    fullName: {
        type: String,
        required: true
    },

    phone: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    }

});
module.exports = mongoose.model('User', User);
