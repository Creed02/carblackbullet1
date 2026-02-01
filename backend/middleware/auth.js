const jwt = require('jsonwebtoken')

const authMiddleware = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ success: false, message: 'غير مخول - لا توجد رمز الدخول' })
    }

    const token = authHeader.split(' ')[1]
    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    // تأكد إنه الـ email في التوكن يطابق الـ ADMIN_EMAIL
    if (decoded.email !== process.env.ADMIN_EMAIL) {
      return res.status(403).json({ success: false, message: 'غير مسموح' })
    }

    req.admin = decoded
    next()
  } catch (err) {
    return res.status(401).json({ success: false, message: 'رمز الدخول غير صالح أو منتهي' })
  }
}

module.exports = authMiddleware
