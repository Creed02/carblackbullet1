const express = require('express')
const router = express.Router()
const { createContact, getContacts } = require('../controllers/contactController')
const authMiddleware = require('../middleware/auth')

// Public
router.post('/', createContact)                    // POST /api/contact

// Admin Only
router.get('/', authMiddleware, getContacts)       // GET /api/contacts

module.exports = router
