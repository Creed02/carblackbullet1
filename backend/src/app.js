const express = require('express')
const cors = require('cors')
const path = require('path')
require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') })

const connectDB = require('../config/database')
const authRoutes = require('../routes/auth')
const projectRoutes = require('../routes/projects')
const contactRoutes = require('../routes/contact')

const app = express()
const PORT = process.env.PORT || 5000

// ============ Middleware ============
app.use(cors({
  origin: process.env.NODE_ENV === 'production' ? process.env.FRONTEND_URL : '*',
  credentials: true,
}))

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// ============ Routes ============
app.use('/api/auth', authRoutes)
app.use('/api/projects', projectRoutes)
app.use('/api/contact', contactRoutes)
app.use('/api/contacts', contactRoutes)  // alias for admin

// ============ Health Check ============
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

// ============ Production: Serve React Build ============
if (process.env.NODE_ENV === 'production') {
  const frontendBuild = path.join(__dirname, '..', 'frontend', 'dist')
  app.use(express.static(frontendBuild))

  // كل route غير API يرجع الـ index.html (SPA routing)
  app.get('*', (req, res) => {
    res.sendFile(path.join(frontendBuild, 'index.html'))
  })
}

// ============ Error Handler ============
app.use((err, req, res, next) => {
  console.error('Server Error:', err)
  res.status(500).json({ success: false, message: 'خطأ في السيرفر' })
})

// ============ Start ============
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`\n🚀 Black Bullet Server running on port ${PORT}`)
    console.log(`📍 API: http://localhost:${PORT}/api`)
    console.log(`🌐 Frontend: http://localhost:3000 (dev) or served from build (prod)\n`)
  })
})

module.exports = app
