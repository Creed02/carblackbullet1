const multer = require('multer')

// استخدام memory storage لأنه سنرفعها مباشرة لـ Cloudinary
const storage = multer.memoryStorage()

const fileFilter = (req, file, cb) => {
  const allowedTypes = /image\/(jpeg|png|gif|webp)/
  if (allowedTypes.test(file.mimetype)) {
    cb(null, true)
  } else {
    cb(new Error('فقط صور JPG, PNG, GIF, WebP مسموح بها'), false)
  }
}

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB max per file
    files: 10, // max 10 images
  },
})

module.exports = upload
