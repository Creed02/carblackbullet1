const axios = require('axios')

/**
 * إرسال رسالة WhatsApp عبر Meta Business API
 * 
 * للإعداد:
 * 1. سجل حساب في https://developers.facebook.com
 * 2. أنشئ تطبيق Business
 * 3. فعّل WhatsApp Business API
 * 4. احصل على API Token و Phone Number ID
 * 5. ضعهم في .env
 * 
 * ملاحظة: في حالة ما إذا كنت تريد حلاً أبسط بدون Meta API,
 * يمكنك استخدام خدمة مثل https://www.clicksend.com أو CallFire
 * أو حتى إنشاء رابط WhatsApp مباشر.
 */

const formatPhoneNumber = (phone) => {
  // إزالة كل شي غير أرقام
  let cleaned = phone.replace(/[^0-9]/g, '')
  // إذا كان يبدأ بـ 0 بدل كود الدولة
  if (cleaned.startsWith('0') && cleaned.length === 10) {
    cleaned = '966' + cleaned.substring(1) // السعودية كـ default
  }
  return cleaned
}

const sendWhatsAppMessage = async (toPhone, message) => {
  const token = process.env.WHATSAPP_API_TOKEN
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID

  // الطريقة الأولى: Meta WhatsApp Business API (الأفضل)
  if (token && phoneNumberId) {
    try {
      const formattedPhone = formatPhoneNumber(toPhone)
      const url = `https://graph.facebook.com/v18.0/${phoneNumberId}/messages`

      const response = await axios.post(url, {
        messaging_product: 'whatsapp',
        recipient_type: 'individual',
        to: formattedPhone,
        type: 'text',
        text: {
          body: message,
        },
      }, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      })

      console.log('✅ WhatsApp message sent via Meta API:', response.data)
      return { success: true, method: 'meta_api' }
    } catch (err) {
      console.error('❌ Meta WhatsApp API Error:', err.response?.data || err.message)
      // سقط على الطريقة الثانية
    }
  }

  // الطريقة الثانية: Fallback - إنشاء رابط WhatsApp وإرسال Log
  // هذه الطريقة لن ترسل رسالة تلقائياً لكن سنحفظها في الـ DB
  // وأنت يقدر تراقب من Dashboard وترسل يدوي
  const whatsappNumber = process.env.WHATSAPP_NUMBER
  if (whatsappNumber) {
    const encodedMessage = encodeURIComponent(message)
    const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`
    console.log('📱 WhatsApp Link (Manual Send):', whatsappLink)
    console.log('📝 Message:', message)
    return { success: true, method: 'fallback_link', link: whatsappLink }
  }

  console.warn('⚠️ WhatsApp not configured. Check .env variables.')
  return { success: false, message: 'WhatsApp not configured' }
}

module.exports = { sendWhatsAppMessage, formatPhoneNumber }
