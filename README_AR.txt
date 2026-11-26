# HAMO AI — Starter

## الملفات
- `index.html`: واجهة الموقع.
- `worker.js`: خادم المحادثة الذي يتصل بـ Cloudflare Workers AI.

## ملاحظة مهمة
واجهة الموقع وحدها لا تشغّل نموذج ذكاء اصطناعي. يلزم نشر `worker.js` وربط AI binding في Cloudflare، ثم وضع رابط Worker في `index.html` مكان:
`PASTE_YOUR_CLOUDFLARE_WORKER_URL_HERE`

## نشر الواجهة على GitHub Pages
1. أنشئ مستودع GitHub جديداً باسم `hamo-ai`.
2. ارفع `index.html` إلى الصفحة الرئيسية للمستودع.
3. من Settings ثم Pages اختر النشر من الفرع الرئيسي `main` والمجلد `/root`.
4. بعد النشر افتح رابط الموقع.

## إعداد Worker
1. أنشئ Worker جديداً في لوحة Cloudflare.
2. انسخ محتوى `worker.js` إلى محرر Worker ثم انشره.
3. من إعدادات Worker افتح Bindings وأضف Workers AI binding بالاسم `AI`.
4. احفظ وانشر مجدداً.
5. انسخ رابط Worker وضعه في `index.html` مكان النص المشار إليه أعلاه، ثم ارفع الملف المعدّل إلى GitHub.

## تنبيه
الخطة المجانية لها حدود استخدام يومية وقد تتغير. لا تضف بطاقة أو تختَر خطة مدفوعة. لا تضع مفاتيح سرية داخل `index.html`.
