const mongoose = require('mongoose')

const contactSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'الاسم مطلوب'],
    trim: true,
  },
  phone: {
    type: String,
    required: [true, 'رقم الهاتف مطلوب'],
    trim: true,
  },
  email: {
    type: String,
    trim: true,
  },
  carBrand: {
    type: String,
    trim: true,
  },
  carModel: {
    type: String,
    trim: true,
  },
  serviceType: {
    type: String,
    trim: true,
  },
  message: {
    type: String,
    required: [true, 'الرسالة مطلوبة'],
  },
  whatsappSent: {
    type: Boolean,
    default: false,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
})

module.exports = mongoose.model('Contact', contactSchema)
