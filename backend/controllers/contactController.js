const Contact = require('../models/Contact')
const { sendWhatsAppMessage } = require('../utils/whatsapp')

// POST /api/contact - استقبال نموذج التواصل
const createContact = async (req, res) => {
  try {
    const { name, phone, email, carBrand, carModel, serviceType, message } = req.body

    // التحقق من البيانات
    if (!name || !phone || !message) {
      return res.status(400).json({ success: false, message: 'الاسم والهاتف والرسالة مطلوبين' })
    }

    // حفظ في الـ Database
    const contact = await Contact.create({
      name, phone, email, carBrand, carModel, serviceType, message,
    })

    // إنشاء رسالة WhatsApp المنسقة
    const whatsappMessage = `
🚗 طلب جديد من موقع Black Bullet
━━━━━━━━━━━━━━━━━━━━━━━━━━

👤 الاسم: ${name}
📱 الهاتف: ${phone}
${email ? `📧 البريد: ${email}` : ''}

🚙 السيارة: ${carBrand || '-'} ${carModel || ''}
🔧 الخدمة: ${serviceType || 'غير محدد'}

💬 الرسالة:
${message}

━━━━━━━━━━━━━━━━━━━━━━━━━━
📅 التاريخ: ${new Date().toLocaleDateString('ar-SA')}
    `.trim()

    // إرسال عبر WhatsApp
    const whatsappResult = await sendWhatsAppMessage(
      process.env.WHATSAPP_NUMBER,
      whatsappMessage
    )

    // تحديث حالة الإرسال
    if (whatsappResult.success) {
      await Contact.findByIdAndUpdate(contact._id, { whatsappSent: true })
    }

    res.status(201).json({
      success: true,
      message: 'تم إرسال طلبك بنجاح! سنتواصل معك قريباً.',
      contactId: contact._id,
    })
  } catch (err) {
    console.error('Contact Error:', err)
    res.status(500).json({ success: false, message: 'حدث خطأ غير متوقع. حاول مجدداً.' })
  }
}

// GET /api/contacts - كل الطلبات (Admin فقط)
const getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 })
    res.json({ success: true, contacts })
  } catch (err) {
    res.status(500).json({ success: false, message: 'خطأ في جلب الطلبات' })
  }
}

module.exports = { createContact, getContacts }
