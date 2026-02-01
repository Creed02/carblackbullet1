# 🚗 Black Bullet Garage - Full Stack Website

## البنية الكاملة للمشروع

```
carblackbullet/
├── frontend/                    # React + Vite (واجهة المستخدم)
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx       # شريط التنقل
│   │   │   ├── Footer.jsx       # القدم
│   │   │   └── AdminSidebar.jsx # شريط جانبي الإدارة
│   │   ├── pages/
│   │   │   ├── HomePage.jsx     # الرئيسية
│   │   │   ├── ProjectsPage.jsx # معرض الأعمال
│   │   │   ├── ProjectDetail.jsx# تفاصيل مشروع
│   │   │   ├── ContactPage.jsx  # تواصل معنا
│   │   │   └── admin/
│   │   │       ├── AdminLogin.jsx      # تسجيل الدخول
│   │   │       ├── AdminDashboard.jsx  # الداشبورد
│   │   │       ├── AdminProjects.jsx   # إدارة الأعمال
│   │   │       └── AdminProjectForm.jsx# إنشاء/تعديل مشروع
│   │   ├── utils/
│   │   │   └── api.js           # Axios setup
│   │   └── styles/
│   │       └── index.css        # Tailwind
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── backend/                     # Express + MongoDB (الباك اند)
│   ├── src/
│   │   └── app.js               # Main server entry
│   ├── config/
│   │   ├── database.js          # MongoDB connection
│   │   └── cloudinary.js        # Image hosting
│   ├── models/
│   │   ├── Project.js           # مشروع نموذج
│   │   └── Contact.js           # طلب تواصل نموذج
│   ├── controllers/
│   │   ├── authController.js    # تسجيل دخول
│   │   ├── projectController.js # CRUD الأعمال
│   │   └── contactController.js # WhatsApp إرسال
│   ├── middleware/
│   │   ├── auth.js              # JWT حماية
│   │   └── upload.js            # صور رفع
│   ├── routes/
│   │   ├── auth.js
│   │   ├── projects.js
│   │   └── contact.js
│   ├── utils/
│   │   └── whatsapp.js          # WhatsApp API
│   ├── .env.example
│   └── package.json
│
├── package.json                 # Root (concurrently)
└── .gitignore
```

---

## 🚀 الإعداد (Setup)

### 1. متطلبات
- Node.js 18+
- npm
- حساب MongoDB Atlas (مجاني): https://www.mongodb.com/cloud/atlas
- حساب Cloudinary (مجاني): https://cloudinary.com

### 2. تنزيل وإعداد

```bash
# Clone المشروع (أو نسخه من هنا)
cd carblackbullet

# تنزيل الـ dependencies
npm install
cd frontend && npm install
cd ../backend && npm install
```

### 3. إعداد .env

```bash
# نسخ الـ example
cd backend
cp .env.example .env
```

ثم عدّل الـ `.env` بالقيم الحقيقية:

```
MONGODB_URI=mongodb+srv://...        # من MongoDB Atlas
JWT_SECRET=your_secret               # أي نص طويل عشوائي
ADMIN_EMAIL=admin@blackbullet.com    # البريد للدخول
ADMIN_PASSWORD=your_password         # كلمة المرور للدخول
CLOUDINARY_CLOUD_NAME=...            # من Cloudinary Dashboard
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...
WHATSAPP_NUMBER=966XXXXXXXXX         # رقم الواتساب (كود دولي)
WHATSAPP_API_TOKEN=...               # من Meta Business API (اختياري)
WHATSAPP_PHONE_NUMBER_ID=...         # من Meta Business API (اختياري)
PORT=5000
```

### 4. تشغيل (Development)

```bash
# من الـ root folder
cd carblackbullet

# تشغيل Frontend
cd frontend && npm run dev
# سيكون متاح على: http://localhost:5173

# في terminal آخر - تشغيل Backend
cd backend && npx nodemon src/app.js
# سيكون متاح على: http://localhost:5000
```

---

## 📱 WhatsApp Integration

### الخيار الأفضل: Meta WhatsApp Business API

1. اذهب إلى https://developers.facebook.com
2. أنشئ تطبيق جديد (Business)
3. فعّل WhatsApp Business API
4. احصل على:
   - **Access Token**
   - **Phone Number ID**
5. ضعهم في `.env`

### الخيار البديل (بدون API)
إذا لم تفعّل Meta API، النظام سيحفظ الطلبات في الـ Database.
يمكنك رؤيتها من الـ Dashboard وإرسالها يدوياً عبر WhatsApp.

---

## 🌐 النشر على دومين (Deployment)

### الخيار الأسهل: Vercel + Railway

**Backend (Railway):**
1. سجل في https://railway.app
2. أنشئ مشروع جديد من GitHub
3. اختر الـ `backend` folder
4. أضف نفس الـ Environment Variables
5. Railway سيعطيك URL مثل: `https://your-app.railway.app`

**Frontend (Vercel):**
1. سجل في https://vercel.com
2. Deploy من GitHub
3. اختر الـ `frontend` folder
4. أنشئ ملف `frontend/.env.production`:
```
VITE_API_URL=https://your-app.railway.app/api
```
5. اربط دومينك الـ `.com` من Vercel Settings

### الخيار الثاني: كل شي على سيرفر واحد (VPS)

1. اشتري VPS (Contabo, DigitalOcean, etc.)
2. ارفع الـ code
3. `npm run build` في Frontend
4. شغّل Backend فقط (سيخدم الـ React build)
5. استخدم Nginx + SSL
6. اربط الدومين

---

## 🔐 الأمان

- ✅ فقط حساب admin واحد (من .env)
- ✅ JWT مع صلاحية 7 أيام
- ✅ كل API routes للإدارة محمية
- ✅ Multer file validation (صور فقط)
- ✅ CORS protection
- ✅ .env لا يُرفع للـ GitHub (.gitignore)

---

## 📝 كيف تنشر محتوى

1. اذهب إلى: `yourdomain.com/admin`
2. سجل الدخول بـ email و password من .env
3. من الـ Dashboard:
   - أنشئ مشروع جديد (إضافة صور + وصف)
   - عدّل أي مشروع موجود
   - حذف مشروع
4. المحتوى يظهر تلقائياً على الموقع

---

## ❓ FAQ

**Q: كيف أغيّر كلمة المرور؟**
A: غيّر الـ ADMIN_PASSWORD في .env وأعد تشغيل الـ Backend.

**Q: كيف أضيف صور جديدة؟**
A: من Admin → إدارة الأعمال → تعديل المشروع → إضافة صور

**Q: WhatsApp لا يعمل؟**
A: تأكد إنك فعّلت Meta WhatsApp Business API أو الطلبات ستحفظ في الـ DB وتقدر ترسلها يدوي.

**Q: كيف أربط الدومين؟**
A: عبر Vercel Settings → Domains → أضف دومينك وأنشئ DNS records كما يوضحهم Vercel.
