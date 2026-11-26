HAMO AI v2
واجهة الموقع تدعم الصور حتى 5MB وملفات TXT وMD وCSV.
PDF وDOCX والصوت ليست مضافة في هذا الإصدار.
ارفع index.html و worker.js إلى GitHub مع استبدال النسخ القديمة.
في Cloudflare Worker اربط Workers AI Binding بالاسم AI ثم انشر Worker.
نموذج الصور: @cf/meta/llama-3.2-11b-vision-instruct ويتطلب الموافقة على ترخيص Meta أول مرة.
ضع رابط Worker في index.html مكان PASTE_YOUR_CLOUDFLARE_WORKER_URL_HERE ثم ارفع index.html مجدداً.
لا تضع مفاتيح API أو أسرار داخل ملف HTML.
الخطة المجانية لها حدود استخدام يومية؛ راجع لوحة Cloudflare للاستهلاك الحالي.
