// Year in footer
document.addEventListener('DOMContentLoaded', function(){
  const y = document.getElementById('yr'); if(y) y.textContent = new Date().getFullYear();

  // Toastr defaults
  if (window.toastr){
    toastr.options = {
      "positionClass": "toast-bottom-left",
      "timeOut": "2500"
    };
  }

  // Show a welcome toast on homepage
  if (document.body.contains(document.querySelector('#heroCarousel'))){
    setTimeout(()=> { if (window.toastr) toastr.success('مرحباً بك! هذا إشعار (Toast) حسب المتطلبات.'); }, 800);
  }

  // Modal AJAX loader
  const infoModal = document.getElementById('infoModal');
  if (infoModal){
    infoModal.addEventListener('show.bs.modal', async ()=>{
      const body = infoModal.querySelector('.modal-body');
      body.innerHTML = '<div class="text-center py-4">... جارِ التحميل</div>';
      try{
        const res = await fetch('assets/partials/modal-content.html', {cache:'no-store'});
        const html = await res.text();
        body.innerHTML = html;
      }catch(e){
        body.innerHTML = '<div class="alert alert-danger">تعذر تحميل المحتوى.</div>';
      }
    });
  }

  // Contact form validation
  const cForm = document.getElementById('contactForm');
  if (cForm){
    cForm.addEventListener('submit', function(e){
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const msg = document.getElementById('message').value.trim();
      if (name.length < 3){ toastr.error('الاسم قصير جداً'); return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){ toastr.error('بريد غير صالح'); return; }
      if (msg.length < 10){ toastr.error('الرسالة قصيرة'); return; }
      toastr.success('تم إرسال الرسالة بنجاح!');
      cForm.reset();
    });
  }

  // Login validation
  const loginForm = document.getElementById('loginForm');
  if (loginForm){
    loginForm.addEventListener('submit', function(e){
      e.preventDefault();
      const u = document.getElementById('loginUsername').value.trim();
      const p = document.getElementById('loginPassword').value.trim();
      if (u.length < 3){ toastr.error('اسم المستخدم غير صالح'); return; }
      if (p.length < 6){ toastr.error('كلمة المرور قصيرة'); return; }
      toastr.success('تم تسجيل الدخول (واجهة أمامية فقط)');
    });
  }

  // Signup validation
  const signupForm = document.getElementById('signupForm');
  if (signupForm){
    signupForm.addEventListener('submit', function(e){
      e.preventDefault();
      const fullName = document.getElementById('fullName').value.trim();
      const username = document.getElementById('username').value.trim();
      const email = document.getElementById('userEmail').value.trim();
      const pass = document.getElementById('password').value;
      const terms = document.getElementById('terms').checked;

      if (fullName.length < 3){ toastr.error('يرجى إدخال الاسم الكامل'); return; }
      if (username.length < 3){ toastr.error('اسم المستخدم قصير'); return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){ toastr.error('بريد غير صالح'); return; }
      if (pass.length < 6){ toastr.error('كلمة المرور قصيرة'); return; }
      if (!terms){ toastr.error('يرجى الموافقة على الشروط'); return; }

      toastr.success('تم إنشاء الحساب (واجهة أمامية فقط)');
      signupForm.reset();
    });
  }
});
