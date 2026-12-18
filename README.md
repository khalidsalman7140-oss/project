# برج أفق الذكية — OFUQ Smart Building Systems

منصة تعليمية تفاعلية لإنترنت الأشياء والمباني الذكية: توأم رقمي ثلاثي الأبعاد لمبنى من ثلاثة
طوابق، محرك محاكاة حي، طبقة BACnet مصممة وفق خدمات البروتوكول الحقيقية، جلسة طلاب تفاعلية عبر
QR، ومسار علمي عربي كامل من المستشعر إلى BACnet.

## التشغيل محلياً

```bash
npm install
npm run dev
```

## النشر على Render (مجاني)

1. ارفع هذا المجلد إلى مستودع GitHub خاص بك.
2. في لوحة Render اختر New → Blueprint واختر المستودع؛ سيقرأ ملف `render.yaml` تلقائياً.
3. أو أنشئ خدمة Static Site يدوياً بإعدادات:
   - Build Command: `npm install && npm run build`
   - Publish Directory: `dist`
4. الرابط العام يظهر بعد أول نشر (مثل `https://ofuq-smart-building.onrender.com`).

يمكن النشر بنفس الخطوات على Netlify أو Vercel أو GitHub Pages — المشروع مبنى ثابت بالكامل
(static) ولا يحتاج خادماً.

## بنية المشروع

```
src/
  core/       محرك المحاكاة وطبقة BACnet وتعريف المبنى
  three/      النموذج ثلاثي الأبعاد (Three.js)
  components/ واجهات النظام (غرفة العمليات، الجلسة، المسار التعليمي)
```

## ملاحظة علمية

جميع الأجهزة والبيانات مُحاكاة داخل المتصفح لأغراض تعليمية. طبقة BACnet تنمذج خدمات
البروتوكول الفعلية (Who-Is / I-Am / ReadProperty / WriteProperty / COV / Event Notification
ومصفوفة الأولويات) لكنها ليست اتصالاً BACnet/IP على الشبكة الفعلية.

---

جميع الحقوق محفوظة © 2027 — المهندس خالد سلمان · الجمهورية اليمنية
البريد: Khalidsalman7140@gmail.com · تيليجرام: @tqgskek · GitHub: khalidsalman7140-oss
الهاتف: +967 783701365
