LEON PROFILE ANIMATION PACK
===========================

این بسته برای افکت آواتار داخل کارت پروفایل LEON ساخته شده است.

محتوا:
- animation/leon-anime-loop.webp : انیمیشن اصلی 256x256، 32 فریم، loop بی‌نهایت
- animation/leon-anime-loop.gif : نسخه جایگزین برای مرورگرهای قدیمی
- animation/source-sprite-sheet.jpg : شیت منبع 4x4
- css/leon-profile-fx.css : هاله، حلقه، بال/انرژی، پروانه، پر و ذرات
- js/leon-profile-fx.js : اسکریپت اختیاری برای مدیریت نمایش خارج از صفحه
- svg/ : اجزای تزئینی وکتور
- preview/index.html : پیش‌نمایش مستقل

اتصال پیشنهادی:
1) فایل‌های animation و css و svg را در پوشه assets سایت قرار بده.
2) CSS را در صفحه پروفایل وارد کن:
   <link rel="stylesheet" href="/assets/css/leon-profile-fx.css">
3) داخل کارت فعلی، ظرف افکت را اطراف آواتار قرار بده و کلاس leonfx-stage را اضافه کن.
4) به عنصر کارت کلاس leonfx-card بده.
5) برای اینکه بال/ذرات از کارت بیرون بزنند، روی کارت و والدهایش overflow:hidden نگذار.
   اگر کارت فعلی برای گرد کردن گوشه‌ها overflow:hidden لازم دارد، افکت را در wrapper بیرونی قرار بده.
6) مسیر تصویر را به /assets/animation/leon-anime-loop.webp تغییر بده.

نمونه HTML:
<div class="leonfx-stage">
  <div class="leonfx-halo"></div>
  <img class="leonfx-loop" src="/assets/animation/leon-anime-loop.webp" alt="">
  <img class="leonfx-butterfly b1" src="/assets/svg/butterfly.svg" alt="">
  <img class="leonfx-feather f1" src="/assets/svg/feather.svg" alt="">
  <div class="leonfx-sparks"><i></i><i></i><i></i><i></i></div>
</div>

سبک‌سازی:
- تصویر اصلی 256 پیکسل است و برای آواتار کافی است.
- WebP متحرک به عنوان نسخه اصلی استفاده شود.
- GIF فقط fallback است و معمولاً حجم بیشتری دارد.
- افکت‌های اطراف با CSS/SVG ساخته شده‌اند و نیاز به ویدئوی سنگین ندارند.
- در سیستم‌های ضعیف می‌توان انیمیشن‌های CSS را با prefers-reduced-motion خاموش کرد.

مهم:
این بسته مستقل است و هنوز روی مخزن/سایت زنده نصب نشده. برای ادغام بی‌خطر باید فایل پروفایل فعلی بررسی شود تا قابلیت‌های موجود حفظ شوند.
