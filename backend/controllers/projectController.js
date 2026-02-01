const Project = require('../models/Project')
const cloudinary = require('../config/cloudinary')
const { Readable } = require('stream')

// Helper: رفع صورة لـ Cloudinary من buffer
const uploadImageToCloudinary = async (buffer, originalname) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: 'blackbullet/projects',
        resource_type: 'image',
        transformation: [
          { width: 1200, height: 800, crop: 'limit', quality: 'auto' }
        ],
      },
      (error, result) => {
        if (error) reject(error)
        else resolve(result.secure_url)
      }
    )
    const readableStream = new Readable()
    readableStream.push(buffer)
    readableStream.push(null)
    readableStream.pipe(stream)
  })
}

// GET /api/projects - كل الأعمال
const getProjects = async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 0
    let query = Project.find().sort({ createdAt: -1 })
    if (limit > 0) query = query.limit(limit)

    const projects = await query
    res.json({ success: true, projects })
  } catch (err) {
    console.error('Get Projects Error:', err)
    res.status(500).json({ success: false, message: 'خطأ في جلب الأعمال' })
  }
}

// GET /api/projects/:id - مشروع واحد
const getProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id)
    if (!project) {
      return res.status(404).json({ success: false, message: 'المشروع غير موجود' })
    }
    res.json({ success: true, project })
  } catch (err) {
    res.status(500).json({ success: false, message: 'خطأ في جلب المشروع' })
  }
}

// POST /api/projects - إنشاء مشروع جديد (Admin فقط)
const createProject = async (req, res) => {
  try {
    const { title, description, carBrand, carModel, carYear, serviceType, tags } = req.body

    // Parse tags (يأتي كـ string مفصولة بفاصلة)
    const tagsArray = tags ? tags.split(',').map(t => t.trim()).filter(t => t) : []

    // رفع الصور لـ Cloudinary
    let imageUrls = []
    if (req.files && req.files.length > 0) {
      const uploadPromises = req.files.map(file =>
        uploadImageToCloudinary(file.buffer, file.originalname)
      )
      imageUrls = await Promise.all(uploadPromises)
    }

    const project = await Project.create({
      title,
      description,
      carBrand,
      carModel,
      carYear,
      serviceType,
      tags: tagsArray,
      images: imageUrls,
    })

    res.status(201).json({ success: true, project, message: 'تم إنشاء المشروع بنجاح' })
  } catch (err) {
    console.error('Create Project Error:', err)
    res.status(500).json({ success: false, message: err.message || 'خطأ في إنشاء المشروع' })
  }
}

// PUT /api/projects/:id - تحديث مشروع (Admin فقط)
const updateProject = async (req, res) => {
  try {
    const { title, description, carBrand, carModel, carYear, serviceType, tags, existingImages } = req.body

    const tagsArray = tags ? tags.split(',').map(t => t.trim()).filter(t => t) : []

    // الصور القديمة التي لم تحذفها
    let images = []
    try {
      images = JSON.parse(existingImages || '[]')
    } catch {
      images = []
    }

    // رفع الصور الجديدة
    if (req.files && req.files.length > 0) {
      const uploadPromises = req.files.map(file =>
        uploadImageToCloudinary(file.buffer, file.originalname)
      )
      const newUrls = await Promise.all(uploadPromises)
      images = [...images, ...newUrls]
    }

    const project = await Project.findByIdAndUpdate(
      req.params.id,
      {
        title,
        description,
        carBrand,
        carModel,
        carYear,
        serviceType,
        tags: tagsArray,
        images,
        updatedAt: Date.now(),
      },
      { new: true, runValidators: true }
    )

    if (!project) {
      return res.status(404).json({ success: false, message: 'المشروع غير موجود' })
    }

    res.json({ success: true, project, message: 'تم تحديث المشروع بنجاح' })
  } catch (err) {
    console.error('Update Project Error:', err)
    res.status(500).json({ success: false, message: err.message || 'خطأ في تحديث المشروع' })
  }
}

// DELETE /api/projects/:id - حذف مشروع (Admin فقط)
const deleteProject = async (req, res) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id)
    if (!project) {
      return res.status(404).json({ success: false, message: 'المشروع غير موجود' })
    }

    // حذف الصور من Cloudinary (اختياري)
    if (project.images?.length > 0) {
      project.images.forEach(async (url) => {
        try {
          const publicId = url.split('/').slice(-1)[0].split('.')[0]
          await cloudinary.uploader.destroy(`blackbullet/projects/${publicId}`)
        } catch (e) {
          // تجاهل أخطاء الحذف من Cloudinary
        }
      })
    }

    res.json({ success: true, message: 'تم حذف المشروع بنجاح' })
  } catch (err) {
    res.status(500).json({ success: false, message: 'خطأ في حذف المشروع' })
  }
}

module.exports = { getProjects, getProject, createProject, updateProject, deleteProject }
