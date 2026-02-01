const mongoose = require('mongoose')

const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'العنوان مطلوب'],
    trim: true,
  },
  description: {
    type: String,
    required: [true, 'الوصف مطلوب'],
  },
  carBrand: {
    type: String,
    trim: true,
  },
  carModel: {
    type: String,
    trim: true,
  },
  carYear: {
    type: String,
    trim: true,
  },
  serviceType: {
    type: String,
    trim: true,
  },
  tags: [{
    type: String,
    trim: true,
  }],
  images: [{
    type: String, // Cloudinary URLs
  }],
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
})

projectSchema.pre('save', function(next) {
  this.updatedAt = Date.now()
  next()
})

projectSchema.pre('findOneAndUpdate', function(next) {
  this.set({ updatedAt: Date.now() })
  next()
})

module.exports = mongoose.model('Project', projectSchema)
