# مشروع واجهة ويب (متطلبات مقرر تصميم الويب)

يغطي هذا القالب كل البنود المطلوبة في ورقة المتطلبات:
1) هيكلة مجلدات منظمة: `assets/css`, `assets/js`, `assets/img`, `assets/partials`  
2) تقسيم الصفحة إلى: `header`, `nav`, `section`, `aside`, `footer` (في `index.html`)  
3) استخدام عناصر HTML الأساسية: عناوين، فقرات، قوائم، جداول (يمكن إضافة جدول لاحقاً حسب الحاجة)  
4) أكثر من 5 صفحات: `index, about, services, gallery, contact, login, signup`  
5) أيقونات Font Awesome مضمنة عبر CDN  
6) واجهات إنشاء حساب وتسجيل الدخول مع **Validation** في `signup.html` و`login.html`  
7) شريط صور متحرك (Carousel) في الصفحة الرئيسية  
8) استخدام **CSS Grid** في `gallery.html` + **Flex/Grid** في بطاقات الخدمات  
9) **Responsive** عبر Media Queries في `assets/css/styles.css`  
10) **Toast Notification** (توست) باستخدام Toastr + **Modal** يحمل محتوى عبر **AJAX**  
11) استخدام **Bootstrap**  
12) استخدام **jQuery**  
13) لرفع المشروع على GitHub Pages:
    - أنشئ مستودعًا جديدًا وادفع الملفات إليه.
    - من إعدادات المستودع: Pages ← اختر الفرع `main` والمجلد `/root`.
    - ستحصل على رابط مباشر للموقع.

> ملاحظة: يمكنك استبدال Bootstrap Carousel بـ WowSlider إذا كان ذلك شرطًا إلزاميًا لدى الدكتور؛ يكفي تحميل ملفات WowSlider وإضافتها داخل `assets` وربطها في `index.html` بدل الكاروسيل.
