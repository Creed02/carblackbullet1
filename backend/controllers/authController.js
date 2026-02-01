const jwt = require('jsonwebtoken')
const bcrypt = require('bcryptjs')

// تسجيل الدخول - فقط حساب واحد (من .env)
const login = async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'البريد والكلمة مطلوبين' })
    }

    // مقارنة مع الـ Admin الوحيد في .env
    const adminEmail = process.env.ADMIN_EMAIL
    const adminPassword = process.env.ADMIN_PASSWORD

    if (email !== adminEmail) {
      return res.status(401).json({ success: false, message: 'بيانات الدخول غير صحيحة' })
    }

    // مقارنة كلمة المرور
    // إذا كان الـ ADMIN_PASSWORD في .env مهاش (hashed) استخدم bcrypt
    // وإلا قارنه مباشرة (أبسط للبداية)
    let passwordMatch = false

    // حاول أولاً كـ bcrypt hash
    try {
      passwordMatch = await bcrypt.compare(password, adminPassword)
    } catch {
      // إذا فشل (مهاش غير صالح) قارن مباشرة
      passwordMatch = (password === adminPassword)
    }

    if (!passwordMatch) {
      return res.status(401).json({ success: false, message: 'بيانات الدخول غير صحيحة' })
    }

    // إنشاء JWT
    const token = jwt.sign(
      { email: adminEmail, role: 'admin' },
      process.env.JWT_SECRET,
      { expiresIn: '7d' } // صالح 7 أيام
    )

    res.json({
      success: true,
      token,
      message: 'تسجيل الدخول بنجاح',
    })
  } catch (err) {
    console.error('Login Error:', err)
    res.status(500).json({ success: false, message: 'خطأ في السيرفر' })
  }
}

// التحقق من التوكن
const verify = async (req, res) => {
  try {
    // إذا وصلت هنا فالـ middleware auth نجح
    res.json({
      success: true,
      email: req.admin.email,
      role: req.admin.role,
    })
  } catch (err) {
    res.status(401).json({ success: false, message: 'غير مخول' })
  }
}

module.exports = { login, verify }
