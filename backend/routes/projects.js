const express = require('express')
const router = express.Router()
const { getProjects, getProject, createProject, updateProject, deleteProject } = require('../controllers/projectController')
const authMiddleware = require('../middleware/auth')
const upload = require('../middleware/upload')

// Public Routes
router.get('/', getProjects)                    // GET /api/projects
router.get('/:id', getProject)                  // GET /api/projects/:id

// Admin Routes (محمية)
router.post('/', authMiddleware, upload.array('images', 10), createProject)           // POST /api/projects
router.put('/:id', authMiddleware, upload.array('images', 10), updateProject)         // PUT /api/projects/:id
router.delete('/:id', authMiddleware, deleteProject)                                   // DELETE /api/projects/:id

module.exports = router
