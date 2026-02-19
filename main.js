// لتحريك الصفحة الرئيسية

let stars = document.getElementById('stars')
let moon = document.getElementById('moon')

window.onscroll = function(){
    let value = scrollY;
    stars.style.left = value + 'px';
    moon.style.top = value * 4 + 'px';
    }
    
// التبويبات في صفحة Dashboard
document.addEventListener('DOMContentLoaded', function() {
    
    // الحصول على جميع أزرار التبويبات
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    // إضافة حدث النقر لكل زر تبويب
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            // إزالة الـ active من جميع الأزرار والمحتويات
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));

            // إضافة active للزر المضغوط
            this.classList.add('active');

            // إظهار المحتوى المطابق
            const tabId = this.getAttribute('data-tab');
            document.getElementById(tabId).classList.add('active');
        });
    });

    // تأثيرات للأزرار عند التمرير
    const cards = document.querySelectorAll('.stat-card, .my-course-card, .info-card');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease';
        observer.observe(card);
    });

    // تأثير للنقر على أزرار متابعة التعلم
    const continueButtons = document.querySelectorAll('.continue-btn');
    continueButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            alert('سيتم توجيهك إلى صفحة الدورة...');
        });
    });

    // تأثير للنقر على أزرار تحميل الشهادة
    const certificateButtons = document.querySelectorAll('.certificate-btn');
    certificateButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            alert('جاري تحميل الشهادة...');
        });
    });

    // تأثير للنقر على أزرار التسجيل
    const enrollButtons = document.querySelectorAll('.enroll-now-btn');
    enrollButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            alert('سيتم توجيهك إلى صفحة الدفع...');
        });
    });

    // تأثير للنقر على زر تعديل الملف الشخصي
    const editProfileBtn = document.querySelector('.edit-profile-btn');
    if (editProfileBtn) {
        editProfileBtn.addEventListener('click', function() {
            alert('سيتم فتح نموذج تعديل الملف الشخصي...');
        });
    }

    // تأثير لأزرار التعديل
    const editButtons = document.querySelectorAll('.edit-btn');
    editButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            alert('سيتم فتح نموذج التعديل...');
        });
    });

    // تأثير لزر عرض الفواتير
    const viewInvoicesBtn = document.querySelector('.view-invoices-btn');
    if (viewInvoicesBtn) {
        viewInvoicesBtn.addEventListener('click', function() {
            alert('سيتم عرض صفحة الفواتير...');
        });
    }

});



// التحقق من صفحة تسجيل الدخول
if (document.querySelector('.login-box form') && document.title === 'LogIn') {
    const loginForm = document.querySelector('.login-box form');
    
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = this.querySelector('input[type="text"]').value;
        const password = this.querySelector('input[type="password"]').value;
        
        // التحقق من صحة البريد الإلكتروني
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (!emailRegex.test(email)) {
            showMessage('الرجاء إدخال بريد إلكتروني صحيح', 'error');
            return;
        }
        
        if (password.length < 6) {
            showMessage('كلمة المرور يجب أن تكون 6 أحرف على الأقل', 'error');
            return;
        }
        
        // محاكاة عملية تسجيل الدخول
        showMessage('جاري تسجيل الدخول...', 'loading');
        
        setTimeout(() => {
            // حفظ بيانات المستخدم في localStorage
            localStorage.setItem('userEmail', email);
            localStorage.setItem('isLoggedIn', 'true');
            
            showMessage('تم تسجيل الدخول بنجاح!', 'success');
            
            // إعادة التوجيه إلى الصفحة الرئيسية بعد ثانيتين
            setTimeout(() => {
                window.location.href = 'HomePage.html';
            }, 2000);
        }, 1500);
    });
}

// التحقق من صفحة إنشاء الحساب
if (document.querySelector('.login-box form') && document.title === 'SignUp') {
    const signupForm = document.querySelector('.login-box form');
    
    signupForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const firstName = this.querySelectorAll('input[type="text"]')[0].value;
        const lastName = this.querySelectorAll('input[type="text"]')[1].value;
        const email = this.querySelector('input[type="email"]').value;
        const phone = this.querySelector('input[type="tel"]').value;
        const password = this.querySelector('input[type="password"]').value;
        
        // التحقق من الاسم الأول
        if (firstName.length < 2) {
            showMessage('الاسم الأول يجب أن يكون حرفين على الأقل', 'error');
            return;
        }
        
        // التحقق من الاسم الأخير
        if (lastName.length < 2) {
            showMessage('الاسم الأخير يجب أن يكون حرفين على الأقل', 'error');
            return;
        }
        
        // التحقق من صحة البريد الإلكتروني
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showMessage('الرجاء إدخال بريد إلكتروني صحيح', 'error');
            return;
        }
        
        // التحقق من رقم الجوال (10 أرقام)
        const phoneRegex = /^[0-9]{10}$/;
        if (!phoneRegex.test(phone)) {
            showMessage('رقم الجوال يجب أن يكون 10 أرقام', 'error');
            return;
        }
        
        // التحقق من كلمة المرور
        if (password.length < 8) {
            showMessage('كلمة المرور يجب أن تكون 8 أحرف على الأقل', 'error');
            return;
        }
        
        // التحقق من قوة كلمة المرور
        const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/;
        if (!strongPasswordRegex.test(password)) {
            showMessage('كلمة المرور يجب أن تحتوي على حرف كبير وحرف صغير ورقم', 'error');
            return;
        }
        
        // محاكاة عملية إنشاء الحساب
        showMessage('جاري إنشاء الحساب...', 'loading');
        
        setTimeout(() => {
            // حفظ بيانات المستخدم في localStorage
            const userData = {
                firstName: firstName,
                lastName: lastName,
                email: email,
                phone: phone
            };
            
            localStorage.setItem('userData', JSON.stringify(userData));
            localStorage.setItem('userEmail', email);
            localStorage.setItem('isLoggedIn', 'true');
            
            showMessage('تم إنشاء الحساب بنجاح!', 'success');
            
            // إعادة التوجيه إلى صفحة تسجيل الدخول بعد ثانيتين
            setTimeout(() => {
                window.location.href = 'LogIn.html';
            }, 2000);
        }, 1500);
    });
}

// دالة لعرض الرسائل
function showMessage(message, type) {
    // إزالة أي رسالة موجودة
    const existingMessage = document.querySelector('.message-box');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // إنشاء عنصر الرسالة
    const messageBox = document.createElement('div');
    messageBox.className = `message-box ${type}`;
    messageBox.textContent = message;
    
    // إضافة الرسالة إلى الصفحة
    document.body.appendChild(messageBox);
    
    // إظهار الرسالة بتأثير
    setTimeout(() => {
        messageBox.classList.add('show');
    }, 10);
    
    // إخفاء الرسالة بعد 4 ثوان (إلا إذا كانت loading)
    if (type !== 'loading') {
        setTimeout(() => {
            messageBox.classList.remove('show');
            setTimeout(() => {
                messageBox.remove();
            }, 300);
        }, 4000);
    }
}

// إضافة تأثير hover للأزرار
document.addEventListener('DOMContentLoaded', function() {
    const buttons = document.querySelectorAll('button[type="submit"]');
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
});

// إضافة تأثير للحقول عند التركيز
document.addEventListener('DOMContentLoaded', function() {
    const inputs = document.querySelectorAll('input');
    
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.style.transform = 'scale(1.02)';
            this.style.boxShadow = '0 0 10px rgba(74, 144, 226, 0.3)';
        });
        
        input.addEventListener('blur', function() {
            this.style.transform = 'scale(1)';
            this.style.boxShadow = 'none';
        });
    });
});



//invoces

 
        // ===== DATA =====
        const invoices = [
            {
                id: 'INV-2026-001',
                course: 'أساسيات البرمجة بلغة Python',
                instructor: 'م. خالد أحمد',
                icon: 'fa-code',
                date: '12 يناير 2026',
                year: '2026',
                amount: 499,
                method: 'بطاقة مدى',
                status: 'paid',
                statusLabel: 'مدفوعة'
            },
            {
                id: 'INV-2026-002',
                course: 'تطوير المواقع بـ HTML & CSS',
                instructor: 'م. سارة عبدالله',
                icon: 'fa-laptop-code',
                date: '20 يناير 2026',
                year: '2026',
                amount: 350,
                method: 'Apple Pay',
                status: 'paid',
                statusLabel: 'مدفوعة'
            },
            {
                id: 'INV-2026-003',
                course: 'عضوية مميزة - شهر مارس',
                instructor: 'COURSEY Pro',
                icon: 'fa-crown',
                date: '1 مارس 2026',
                year: '2026',
                amount: 199,
                method: 'بطاقة فيزا',
                status: 'pending',
                statusLabel: 'قيد الانتظار'
            },
            {
                id: 'INV-2025-004',
                course: 'أساسيات التصميم الجرافيكي',
                instructor: 'م. ليلى حسن',
                icon: 'fa-palette',
                date: '5 أكتوبر 2025',
                year: '2025',
                amount: 399,
                method: 'STC Pay',
                status: 'paid',
                statusLabel: 'مدفوعة'
            },
            {
                id: 'INV-2025-005',
                course: 'مبادئ UI/UX Design',
                instructor: 'م. فهد العتيبي',
                icon: 'fa-pen-nib',
                date: '18 سبتمبر 2025',
                year: '2025',
                amount: 549,
                method: 'بطاقة مدى',
                status: 'paid',
                statusLabel: 'مدفوعة'
            },
            {
                id: 'INV-2025-006',
                course: 'أساسيات قواعد البيانات SQL',
                instructor: 'د. محمد القرني',
                icon: 'fa-database',
                date: '2 أغسطس 2025',
                year: '2025',
                amount: 454,
                method: 'Apple Pay',
                status: 'paid',
                statusLabel: 'مدفوعة'
            }
        ];

        let filteredInvoices = [...invoices];
        let currentPage = 1;
        const perPage = 5;

        // ===== RENDER =====
        function renderTable() {
            const tbody = document.getElementById('invoicesBody');
            const start = (currentPage - 1) * perPage;
            const slice = filteredInvoices.slice(start, start + perPage);

            if (slice.length === 0) {
                tbody.innerHTML = `
                    <tr><td colspan="7">
                        <div class="empty-state">
                            <i class="fas fa-file-invoice"></i>
                            <h3>لا توجد فواتير</h3>
                            <p>لم يتم العثور على فواتير تطابق البحث</p>
                        </div>
                    </td></tr>`;
                return;
            }

            tbody.innerHTML = slice.map((inv, i) => `
                <tr style="animation: fadeInUp 0.3s ease ${i * 0.05}s both">
                    <td><span class="invoice-number">${inv.id}</span></td>
                    <td>
                        <div class="course-cell">
                            <div class="course-cell-icon"><i class="fas ${inv.icon}"></i></div>
                            <div class="course-cell-info">
                                <span>${inv.course}</span>
                                <small>${inv.instructor}</small>
                            </div>
                        </div>
                    </td>
                    <td>${inv.date}</td>
                    <td><span class="amount-cell">${inv.amount.toLocaleString()} ر.س</span></td>
                    <td>${inv.method}</td>
                    <td>
                        <span class="status-badge ${inv.status}">
                            <i class="fas ${inv.status === 'paid' ? 'fa-check-circle' : 'fa-clock'}"></i>
                            ${inv.statusLabel}
                        </span>
                    </td>
                    <td>
                        <div class="action-buttons">
                            <button class="action-btn view" title="عرض" onclick="viewInvoice('${inv.id}')">
                                <i class="fas fa-eye"></i>
                            </button>
                            <button class="action-btn download" title="تحميل" onclick="downloadSingle('${inv.id}')">
                                <i class="fas fa-download"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `).join('');

            updatePagination();
        }

        // ===== FILTER =====
        function filterInvoices() {
            const search  = document.getElementById('searchInput').value.toLowerCase();
            const status  = document.getElementById('statusFilter').value;
            const year    = document.getElementById('yearFilter').value;

            filteredInvoices = invoices.filter(inv => {
                const matchSearch = inv.course.toLowerCase().includes(search) || inv.id.toLowerCase().includes(search);
                const matchStatus = status === 'all' || inv.status === status;
                const matchYear   = year   === 'all' || inv.year === year;
                return matchSearch && matchStatus && matchYear;
            });
            currentPage = 1;
            renderTable();
        }

        // ===== PAGINATION =====
        function updatePagination() {
            const totalPages = Math.ceil(filteredInvoices.length / perPage);
            for (let i = 1; i <= 2; i++) {
                const btn = document.getElementById('p' + i);
                if (btn) {
                    btn.style.display = i <= totalPages ? 'flex' : 'none';
                    btn.classList.toggle('active', i === currentPage);
                    btn.onclick = () => { currentPage = i; renderTable(); };
                }
            }
        }

        function changePage(dir) {
            const total = Math.ceil(filteredInvoices.length / perPage);
            currentPage = Math.max(1, Math.min(total, currentPage + dir));
            renderTable();
        }

        // ===== MODAL =====
        function viewInvoice(id) {
            const inv = invoices.find(i => i.id === id);
            if (!inv) return;

            document.getElementById('modalBody').innerHTML = `
                <div class="invoice-preview-header">
                    <div class="invoice-logo">COURSEY</div>
                    <div class="invoice-meta" style="text-align:left">
                        <h4>فاتورة رقم: ${inv.id}</h4>
                        <p>تاريخ الإصدار: ${inv.date}</p>
                        <p>الحالة: <strong style="color:${inv.status === 'paid' ? '#2e7d32' : '#e65100'}">${inv.statusLabel}</strong></p>
                    </div>
                </div>

                <div class="invoice-parties">
                    <div class="party-box">
                        <h5>من</h5>
                        <p><strong>COURSEY للتعليم الإلكتروني</strong><br>
                        الرياض، المملكة العربية السعودية<br>
                        support@coursey.sa<br>
                        +966 50 000 0000</p>
                    </div>
                    <div class="party-box">
                        <h5>إلى</h5>
                        <p><strong>أحمد محمد العلي</strong><br>
                        الرياض، المملكة العربية السعودية<br>
                        ahmed@example.com<br>
                        +966 50 123 4567</p>
                    </div>
                </div>

                <table class="invoice-items-table">
                    <thead>
                        <tr>
                            <th>البند</th>
                            <th>الكمية</th>
                            <th style="text-align:left">السعر</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>${inv.course}</td>
                            <td>1</td>
                            <td style="text-align:left;font-weight:600">${inv.amount.toLocaleString()} ر.س</td>
                        </tr>
                    </tbody>
                </table>

                <div class="invoice-totals">
                    <div class="total-row"><span>المجموع الفرعي</span><span>${inv.amount.toLocaleString()} ر.س</span></div>
                    <div class="total-row"><span>ضريبة القيمة المضافة (15%)</span><span>${Math.round(inv.amount * 0.15).toLocaleString()} ر.س</span></div>
                    <div class="total-row grand"><span>الإجمالي</span><span>${Math.round(inv.amount * 1.15).toLocaleString()} ر.س</span></div>
                </div>

                <p style="font-size:13px;color:#aaa;text-align:center">طريقة الدفع: ${inv.method} &nbsp;|&nbsp; شكراً لثقتك بمنصة COURSEY</p>
            `;

            document.getElementById('invoiceModal').classList.add('active');
        }

        function closeModal() {
            document.getElementById('invoiceModal').classList.remove('active');
        }

        // Close on backdrop click
        document.getElementById('invoiceModal').addEventListener('click', function(e) {
            if (e.target === this) closeModal();
        });

        // ===== ACTIONS =====
        function downloadSingle(id) {
            const inv = invoices.find(i => i.id === id);
            if (inv) showNotification(`جاري تحميل الفاتورة ${inv.id}...`, 'info');
        }

        function downloadAll() {
            showNotification('جاري تحميل جميع الفواتير...', 'info');
        }

        function printInvoice() {
            window.print();
        }

        function downloadInvoice() {
            showNotification('جاري تحميل الفاتورة بصيغة PDF...', 'info');
        }

        // ===== NOTIFICATION =====
        function showNotification(msg, type) {
            const box = document.createElement('div');
            box.className = `message-box ${type === 'info' ? 'loading' : 'success'}`;
            box.innerHTML = `<i class="fas fa-${type === 'info' ? 'spinner fa-spin' : 'check'}"></i> ${msg}`;
            document.body.appendChild(box);
            setTimeout(() => box.classList.add('show'), 10);
            setTimeout(() => { box.classList.remove('show'); setTimeout(() => box.remove(), 400); }, 3000);
        }

        // ===== INIT =====
        renderTable();



         //Forgetpassword
         
        let userEmail = '';

        // Step 1: Send Verification Code
        function sendVerificationCode(event) {
            event.preventDefault();
            userEmail = document.getElementById('email').value;
            
            // Simulate sending code
            showNotification('جاري إرسال رمز التحقق...', 'loading');
            
            setTimeout(() => {
                document.getElementById('displayEmail').textContent = userEmail;
                showStep('step2');
                showNotification('تم إرسال رمز التحقق بنجاح!', 'success');
                document.getElementById('code1').focus();
            }, 1500);
            
            return false;
        }

        // Step 2: Verify Code
        function verifyCode(event) {
            event.preventDefault();
            
            const code = ['code1', 'code2', 'code3', 'code4', 'code5', 'code6']
                .map(id => document.getElementById(id).value)
                .join('');
            
            if (code.length !== 6) {
                showNotification('الرجاء إدخال الرمز كاملاً', 'error');
                return false;
            }
            
            // Simulate verification
            showNotification('جاري التحقق من الرمز...', 'loading');
            
            setTimeout(() => {
                // Accept any 6-digit code for demo
                showStep('step3');
                showNotification('تم التحقق بنجاح!', 'success');
                document.getElementById('newPassword').focus();
            }, 1200);
            
            return false;
        }

        // Step 3: Reset Password
        function resetPassword(event) {
            event.preventDefault();
            
            const newPass = document.getElementById('newPassword').value;
            const confirmPass = document.getElementById('confirmPassword').value;
            
            if (newPass.length < 8) {
                showNotification('كلمة المرور يجب أن تكون 8 أحرف على الأقل', 'error');
                return false;
            }
            
            if (newPass !== confirmPass) {
                showNotification('كلمات المرور غير متطابقة', 'error');
                return false;
            }
            
            // Simulate password reset
            showNotification('جاري حفظ كلمة المرور...', 'loading');
            
            setTimeout(() => {
                showStep('step4');
                showNotification('تم إعادة تعيين كلمة المرور بنجاح!', 'success');
            }, 1500);
            
            return false;
        }

        // Helper Functions
        function showStep(stepId) {
            document.querySelectorAll('.form-step').forEach(step => {
                step.classList.remove('active');
            });
            document.getElementById(stepId).classList.add('active');
        }

        function moveToNext(current, nextId) {
            if (current.value.length === 1 && nextId) {
                document.getElementById(nextId).focus();
            }
        }

        function moveToPrev(event, current, prevId) {
            if (event.key === 'Backspace' && current.value === '' && prevId) {
                document.getElementById(prevId).focus();
            }
        }

        function resendCode() {
            showNotification('جاري إعادة إرسال الرمز...', 'loading');
            setTimeout(() => {
                showNotification('تم إعادة إرسال الرمز بنجاح!', 'success');
                // Clear code inputs
                ['code1', 'code2', 'code3', 'code4', 'code5', 'code6'].forEach(id => {
                    document.getElementById(id).value = '';
                });
                document.getElementById('code1').focus();
            }, 1200);
        }

        function checkPasswordStrength() {
            const password = document.getElementById('newPassword').value;
            const strength = document.getElementById('passwordStrength');
            
            if (password.length === 0) {
                strength.style.display = 'none';
                return;
            }
            
            let score = 0;
            if (password.length >= 8) score++;
            if (password.length >= 12) score++;
            if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;
            if (/[0-9]/.test(password)) score++;
            if (/[^a-zA-Z0-9]/.test(password)) score++;
            
            if (score <= 2) {
                strength.className = 'password-strength weak';
                strength.innerHTML = '<i class="fas fa-exclamation-circle"></i> كلمة مرور ضعيفة';
            } else if (score <= 3) {
                strength.className = 'password-strength medium';
                strength.innerHTML = '<i class="fas fa-exclamation-triangle"></i> كلمة مرور متوسطة';
            } else {
                strength.className = 'password-strength strong';
                strength.innerHTML = '<i class="fas fa-check-circle"></i> كلمة مرور قوية';
            }
        }

        function showNotification(msg, type) {
            const existing = document.querySelector('.message-box');
            if (existing) existing.remove();
            
            const box = document.createElement('div');
            box.className = 'message-box ' + type;
            box.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                padding: 15px 25px;
                border-radius: 10px;
                font-size: 15px;
                font-weight: bold;
                z-index: 10000;
                box-shadow: 0 4px 15px rgba(0,0,0,0.2);
                transform: translateX(400px);
                transition: transform 0.3s ease;
            `;
            
            if (type === 'success') {
                box.style.background = '#4CAF50';
                box.style.color = 'white';
                box.innerHTML = `<i class="fas fa-check-circle"></i> ${msg}`;
            } else if (type === 'error') {
                box.style.background = '#f44336';
                box.style.color = 'white';
                box.innerHTML = `<i class="fas fa-times-circle"></i> ${msg}`;
            } else if (type === 'loading') {
                box.style.background = '#2196F3';
                box.style.color = 'white';
                box.innerHTML = `<i class="fas fa-spinner fa-spin"></i> ${msg}`;
            }
            
            document.body.appendChild(box);
            setTimeout(() => box.style.transform = 'translateX(0)', 10);
            setTimeout(() => {
                box.style.transform = 'translateX(400px)';
                setTimeout(() => box.remove(), 300);
            }, 3000);
        }

        // Auto-focus first input on page load
        window.addEventListener('load', () => {
            document.getElementById('email').focus();
        });
    
    //checkout

        function selectPayment(element, type) {
            // Remove selected from all
            document.querySelectorAll('.payment-option').forEach(opt => {
                opt.classList.remove('selected');
            });
            
            // Add selected to clicked
            element.classList.add('selected');

            // Show/hide card details
            const cardDetails = document.getElementById('cardDetails');
            if (type === 'card') {
                cardDetails.classList.add('active');
            } else {
                cardDetails.classList.remove('active');
            }
        }

        function processPayment() {
            // Show loading
            const btn = event.target;
            const originalText = btn.innerHTML;
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري المعالجة...';
            btn.disabled = true;

            // Simulate payment processing
            setTimeout(() => {
                alert('تمت عملية الدفع بنجاح! ✓\n\nتم تسجيلك في الدورات وسيتم إرسال رسالة تأكيد على البريد الإلكتروني.');
                window.location.href = 'Dashboard.html';
            }, 2500);
        }

        // Auto-format card number
        document.addEventListener('DOMContentLoaded', () => {
            const cardInput = document.querySelector('input[placeholder="1234 5678 9012 3456"]');
            if (cardInput) {
                cardInput.addEventListener('input', (e) => {
                    let value = e.target.value.replace(/\s/g, '');
                    let formatted = value.match(/.{1,4}/g)?.join(' ') || value;
                    e.target.value = formatted;
                });
            }

            const expiryInput = document.querySelector('input[placeholder="MM/YY"]');
            if (expiryInput) {
                expiryInput.addEventListener('input', (e) => {
                    let value = e.target.value.replace(/\D/g, '');
                    if (value.length >= 2) {
                        value = value.slice(0, 2) + '/' + value.slice(2, 4);
                    }
                    e.target.value = value;
                });
            }
        });


        //Cart

        function removeItem(button) {
            const item = button.closest('.cart-item');
            item.style.animation = 'fadeOut 0.3s ease';
            setTimeout(() => {
                item.remove();
                updateCart();
                checkEmptyCart();
            }, 300);
        }

        function updateCart() {
            const items = document.querySelectorAll('.cart-item').length;
            document.querySelector('.page-header p').textContent = items + ' دورات في سلتك';
            
            // Recalculate totals (simplified)
            if (items === 2) {
                document.getElementById('subtotal').textContent = '198 ر.س';
                document.getElementById('discount').textContent = '-0 ر.س';
                document.getElementById('tax').textContent = '30 ر.س';
                document.getElementById('total').textContent = '228 ر.س';
            } else if (items === 1) {
                document.getElementById('subtotal').textContent = '99 ر.س';
                document.getElementById('discount').textContent = '-0 ر.س';
                document.getElementById('tax').textContent = '15 ر.س';
                document.getElementById('total').textContent = '114 ر.س';
            }
        }

        function checkEmptyCart() {
            const items = document.querySelectorAll('.cart-item').length;
            if (items === 0) {
                document.querySelector('.cart-layout').innerHTML = `
                    <div class="empty-cart" style="grid-column: 1/-1;">
                        <i class="fas fa-shopping-cart"></i>
                        <h2>سلتك فارغة</h2>
                        <p>لم تقم بإضافة أي دورات بعد. تصفح دوراتنا وابدأ رحلتك التعليمية!</p>
                        <button class="browse-courses-btn" onclick="window.location.href='Courses.html'">
                            <i class="fas fa-book"></i> تصفح الدورات
                        </button>
                    </div>
                `;
                document.querySelector('.page-header p').textContent = 'لا توجد دورات في سلتك';
            }
        }

        function applyCoupon() {
            const code = document.getElementById('couponCode').value.trim().toUpperCase();
            if (code === 'AXON50') {
                alert('تم تطبيق كود الخصم بنجاح! حصلت على خصم إضافي 50 ر.س');
                document.getElementById('discount').textContent = '-152 ر.س';
                document.getElementById('total').textContent = '209 ر.س';
            } else if (code === '') {
                alert('الرجاء إدخال كود الخصم');
            } else {
                alert('كود الخصم غير صحيح');
            }
        }

        //coursePlayer

        function toggleSection(element) {
            element.classList.toggle('collapsed');
            const lessons = element.nextElementSibling;
            lessons.classList.toggle('collapsed');
        }

        function loadLesson(lessonId) {
            // Remove active from all lessons
            document.querySelectorAll('.lesson-item').forEach(item => {
                item.classList.remove('active');
            });
            // Add active to clicked lesson
            event.currentTarget.classList.add('active');
            
            alert('تحميل الدرس رقم ' + lessonId);
        }

        function markComplete(btn) {
            if (btn.classList.contains('completed')) {
                btn.classList.remove('completed');
                btn.innerHTML = '<i class="fas fa-check-circle"></i> تحديد كمكتمل';
                btn.style.background = '#4caf50';
            } else {
                btn.classList.add('completed');
                btn.innerHTML = '<i class="fas fa-check"></i> تم الإكمال';
            }
        }
    
    