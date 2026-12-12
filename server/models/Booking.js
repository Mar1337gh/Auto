const mongoose = require('mongoose');

const Booking = new mongoose.Schema({
  room: {
    type: String,
    required: true
  },
  date: {
    type: String,
    required: true
  },
  payment: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['Новая', 'Машина назначена', 'Завершено'],
    default: 'Новая'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }}); 
  module.exports = mongoose.model('Booking', Booking);
