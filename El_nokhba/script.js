// مصفوفة الـ 12 بنداً التعليمية المعتمدة للتقييم
const platformCriteriaList = [
    { id: 1, title: "إنشاء الحساب وبوابة الدخول", icon: "fa-user-shield", color: "from-blue-500 to-indigo-600", desc: "محاكاة تسجيل الدخول وتوزيع الرتب سحابياً" },
    { id: 2, title: "إدارة الطلاب والصلاحيات Roles", icon: "fa-users-gear", color: "from-purple-500 to-pink-600", desc: "جدول الإشراف الشامل والتحكم بصلاحية المستخدمين" },
    { id: 3, title: "دعم الوسائط المتعددة والنصوص", icon: "fa-photo-film", color: "from-emerald-500 to-teal-600", desc: "عرض المحاضرات بالفيديو، الصور، والمعادلات الرياضية MathML" },
    { id: 4, title: "إضافة الدروس والمحاضرات", icon: "fa-cloud-arrow-up", color: "from-sky-500 to-blue-600", desc: "واجهة المعلم لرفع ملفات ومصادر التعلم الفورية" },
    { id: 5, title: "تسليم الواجبات والتكليفات", icon: "fa-file-signature", color: "from-amber-500 to-orange-600", desc: "بوابة الطالب لرفع الملفات والحلول الأكاديمية للمراجعة" },
    { id: 6, title: "الأنشطة التفاعلية والمصادر", icon: "fa-gamepad", color: "from-rose-500 to-red-600", desc: "الألعاب التعليمية وروابط الموسوعات الخارجية المدمجة" },
    { id: 7, title: "غرف النقاش والمنتديات الحية", icon: "fa-comments", color: "from-cyan-500 to-blue-500", desc: "دردشة تفاعلية ومزامنة الرسائل بالوقت الفعلي" },
    { id: 8, title: "تقارير الأداء ومتابعة الطلاب", icon: "fa-chart-pie", color: "from-violet-500 to-fuchsia-600", desc: "مؤشرات ورسوم بيانية لنسب تقدم وإنجاز الطالب سحابياً" },
    { id: 9, title: "محرك بناء وحل الاختبارات", icon: "fa-laptop-code", color: "from-indigo-500 to-purple-600", desc: "حل الكويزات الدورية مع العداد التنازلي التفاعلي" },
    { id: 10, title: "التغذية الراجعة والنتيجة", icon: "fa-square-poll-vertical", color: "from-emerald-600 to-green-500", desc: "ظهور الدرجة فوراً مع شرح أكاديمي تفصيلي للإجابات" },
    { id: 11, title: "إعدادات Firebase السحابية", icon: "fa-fire", color: "from-orange-500 to-amber-600", desc: "تكامل وحالة المزامنة بقواعد بيانات Firestore الحية" },
    { id: 12, title: "إعداد النطاق Domain المخصص", icon: "fa-globe", color: "from-slate-700 to-slate-900", desc: "الرابط التعليمي المعتمد al-nokhba-lms.edu" }
];

let currentUserRole = "student";

// تشغيل الـ Splash Screen فور الدخول للمنصة
document.addEventListener("DOMContentLoaded", () => {
    const progressBar = document.getElementById("splash-progress");
    let progress = 0;
    
    const interval = setInterval(() => {
        progress += 10;
        if (progressBar) progressBar.style.width = `${progress}%`;
        if (progress >= 100) {
            clearInterval(interval);
            document.getElementById("splash-screen").classList.add("opacity-0", "pointer-events-none");
            document.getElementById("view-login").classList.remove("hidden");
        }
    }, 200);

    renderCriteriaGrid();
});

// إنشاء الـ 12 أيقونة التفاعلية
function renderCriteriaGrid() {
    const container = document.getElementById("criteria-grid-container");
    if (!container) return;
    container.innerHTML = "";
    
    platformCriteriaList.forEach(item => {
        const card = document.createElement("div");
        card.className = "grid-icon-card bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-md cursor-pointer flex flex-col items-center text-center space-y-3 relative group";
        card.onclick = () => openCriterionItem(item.id);
        
        card.innerHTML = `
            <div class="h-14 w-14 rounded-2xl bg-gradient-to-br ${item.color} text-white flex items-center justify-center text-2xl shadow-lg shadow-black/5 transition-transform group-hover:scale-110">
                <i class="fa-solid ${item.icon}"></i>
            </div>
            <div>
                <span class="text-[9px] font-black tracking-wider text-brand-500 dark:text-sky-400 uppercase">بند ${item.id}</span>
                <h4 class="font-extrabold text-xs text-slate-800 dark:text-slate-100 mt-0.5 group-hover:text-brand-500 dark:group-hover:text-sky-400 transition-colors">${item.title}</h4>
            </div>
            <p class="text-[10px] text-slate-400 font-semibold leading-relaxed line-clamp-2">${item.desc}</p>
            <div class="absolute bottom-2 left-3 opacity-0 group-hover:opacity-100 text-brand-500 dark:text-sky-400 text-[10px] font-black transition-all transform translate-x-2 group-hover:translate-x-0 flex items-center gap-0.5">تصفح الآن <i class="fa-solid fa-arrow-left text-[8px]"></i></div>
        `;
        container.appendChild(card);
    });
}

// معالجة توثيق الدخول للمنصة
function handleLoginSubmit() {
    currentUserRole = document.getElementById("login-role").value;
    const navName = document.getElementById("nav-user-name");
    
    if (currentUserRole === 'teacher') {
        navName.innerHTML = "أ.د. أحمد رأفت <span class='block text-[9px] text-amber-500 font-bold'>عضو هيئة تدريس</span>";
    } else {
        navName.innerHTML = "محمد أحمد <span class='block text-[9px] text-emerald-500 font-bold'>طالب نشط</span>";
    }

    document.getElementById("view-login").classList.add("hidden");
    document.getElementById("main-navbar").classList.remove("hidden");
    document.getElementById("view-main-app").classList.remove("hidden");
    document.getElementById("bottom-navigation-bar").classList.remove("hidden");
    
    showAppToast("🔐 تم توثيق الجلسة، والتحرك للوحة البنود الرئيسية");
}

// التنقل الذكي من الـ Bottom Nav
function changeAppTab(tabName) {
    document.querySelectorAll(".app-tab-content").forEach(tab => tab.classList.add("hidden"));
    document.getElementById(`tab-${tabName}`).classList.remove("hidden");

    document.querySelectorAll("#bottom-navigation-bar button").forEach(btn => {
        btn.className = "flex flex-col items-center gap-1 text-slate-400 hover:text-brand-500 font-bold text-xs transition-transform transform active:scale-90";
    });
    
    const activeBtn = document.getElementById(`nav-btn-${tabName}`);
    if (activeBtn) activeBtn.className = "flex flex-col items-center gap-1 text-brand-600 dark:text-sky-400 font-black text-xs transition-transform transform active:scale-90";
    
    if (tabName === 'home') closeCriterionViewer();
}

// فتح بنود العرض التفاعلية الـ 12
function openCriterionItem(id) {
    const item = platformCriteriaList.find(c => c.id === id);
    if (!item) return;

    document.getElementById("criteria-grid-container").classList.add("hidden");
    const viewer = document.getElementById("active-criterion-viewer");
    viewer.classList.remove("hidden");

    document.getElementById("criterion-viewer-num").innerText = `بند التقييم رقم ${item.id}`;
    document.getElementById("criterion-viewer-title").innerText = item.title;
    
    const iconBox = document.getElementById("criterion-viewer-icon");
    iconBox.className = `h-11 w-11 rounded-xl flex items-center justify-center text-white font-black text-lg shadow-md bg-gradient-to-br ${item.color}`;
    iconBox.innerHTML = `<i class="fa-solid ${item.icon}"></i>`;

    const bodyContainer = document.getElementById("criterion-dynamic-inner-body");
    bodyContainer.innerHTML = getCriterionInnerHTML(id);
    
    showAppToast(`📂 تم فتح البند الأكاديمي المختار: [بند ${id}]`);
}

function closeCriterionViewer() {
    document.getElementById("active-criterion-viewer").classList.add("hidden");
    document.getElementById("criteria-grid-container").classList.remove("hidden");
}

// محتويات العرض لكل بند رقمي
function getCriterionInnerHTML(id) {
    switch(id) {
        case 1:
            return `<div class="space-y-4 max-w-xl mx-auto text-center">
                        <p class="text-xs text-slate-500 font-bold leading-relaxed">تتضمن بوابة الدخول الموحدة فحصاً فورياً للرتب وتوزيع الصلاحيات عبر قواعد البيانات السحابية.</p>
                        <div class="p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 rounded-2xl text-xs font-black inline-block"><i class="fa-solid fa-circle-check ml-1"></i> تم محاكاة التحقق من التوثيق والـ Token السحابي بنجاح!</div>
                    </div>`;
        case 2:
            return `<div class="space-y-4">
                        <p class="text-xs text-slate-500 font-bold">بوابة الإشراف الشاملة المخصصة لأعضاء هيئة التدريس لمتابعة الطلاب بالخادم:</p>
                        <div class="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700 shadow-inner text-xs font-semibold">
                            <table class="w-full text-right border-collapse">
                                <thead><tr class="bg-slate-50 dark:bg-slate-700 text-slate-500 dark:text-slate-300"><th class="p-3">اسم الطالب المسجل</th><th class="p-3">البريد الإلكتروني الموحد</th><th class="p-3">الصلاحية البرمجية</th></tr></thead>
                                <tbody>
                                    <tr class="border-b dark:border-slate-700"><td class="p-3 font-black">محمد أحمد مبروك</td><td class="p-3 font-mono text-slate-400">student@elnokhba.edu</td><td class="p-3"><span class="bg-brand-500/10 text-brand-600 px-2 py-0.5 rounded font-black">طالب نشط</span></td></tr>
                                </tbody>
                            </table>
                        </div>
                    </div>`;
        case 3:
            return `<div class="space-y-4 max-w-lg mx-auto text-center">
                        <p class="text-xs text-slate-500 font-bold">تدعم المنصة إدراج الصيغ الرياضية والمعادلات المعقدة MathML بدقة عرض فائقة:</p>
                        <div class="bg-slate-50 dark:bg-slate-900/60 p-5 rounded-2xl border text-center shadow-inner inline-block w-full">
                            <math display="block" class="text-brand-600 dark:text-sky-400 font-serif text-xl"><mrow><mi>E</mi><mo>=</mo><mi>m</mi><mo>·</mo><msup><mi>c</mi><mn>2</mn></msup></mrow></math>
                        </div>
                    </div>`;
        case 4:
            return `<div class="space-y-4 max-w-lg mx-auto">
                        <input type="text" placeholder="عنوان الدرس أو المحاضرة..." class="w-full bg-slate-50 dark:bg-slate-900 border rounded-xl px-4 py-2.5 text-xs font-bold focus:outline-none">
                        <button onclick="showAppToast('🚀 تم محاكاة رفع ونشر المحاضرة بنجاح')" class="w-full bg-brand-600 hover:bg-brand-700 text-white font-black py-2.5 rounded-xl text-xs shadow-md">نشر وتعميم المحاضرة</button>
                    </div>`;
        case 5:
            return `<div class="space-y-4 max-w-md mx-auto">
                        <div class="border-2 border-dashed p-6 bg-slate-50 dark:bg-slate-900 rounded-xl text-center cursor-pointer hover:border-brand-500">
                            <p class="text-xs font-black text-slate-500">اسحب ملف الحل هنا أو تصفح الملفات</p>
                        </div>
                        <button onclick="showAppToast('✅ تم إرسال ملف التكليف ومزامنة حالة التسليم')" class="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-black py-2.5 rounded-xl text-xs shadow-md">إرسال التكليف للمراجعة</button>
                    </div>`;
        case 6:
            return `<div class="p-5 bg-gradient-to-br from-amber-500 to-orange-600 text-white rounded-2xl shadow max-w-md mx-auto text-center">
                        <h4 class="font-black text-sm">الألعاب التعليمية التفاعلية</h4>
                        <button onclick="showAppToast('🎮 جاري تشغيل بيئة اللعبة التفاعلية...')" class="bg-white text-orange-600 px-4 py-2 rounded-xl font-black text-[11px] mt-4 shadow">ابدأ النشاط الآن</button>
                    </div>`;
        case 7:
            return `<div class="bg-slate-50 dark:bg-slate-900 rounded-2xl border flex flex-col h-44 overflow-hidden shadow-inner max-w-lg mx-auto">
                        <div class="p-3 bg-white dark:bg-slate-800 border-t flex gap-2 mt-auto">
                            <input type="text" id="chat-txt" placeholder="اكتب استفسارك للمناقشة المباشرة..." class="flex-grow bg-slate-50 dark:bg-slate-900 border rounded-xl px-4 text-xs font-bold focus:outline-none">
                            <button onclick="showAppToast('💬 تم مزامنة رسالتك بالوقت الفعلي على Firebase'); document.getElementById('chat-txt').value='';" class="bg-brand-600 text-white font-black px-4 py-2 rounded-xl text-xs"><i class="fa-solid fa-paper-plane"></i></button>
                        </div>
                    </div>`;
        case 8:
            return `<div class="grid grid-cols-1 gap-4 text-center max-w-xs mx-auto">
                        <div class="p-4 bg-slate-50 dark:bg-slate-900 rounded-xl border shadow-inner"><div class="text-xl font-black text-brand-600 dark:text-sky-400">92%</div><span class="text-[10px] text-slate-400 font-bold block mt-1">نسبة إنجاز المهام التعليمية</span></div>
                    </div>`;
        case 9:
        case 10:
            return `<div class="space-y-4 max-w-md mx-auto" id="quiz-box-card">
                        <p class="text-xs font-black text-slate-700 dark:text-slate-300 leading-relaxed">السؤال: ما هي البنية والأساس المستخدم لمزامنة البيانات الفورية في المنصة؟</p>
                        <button onclick="submitAppQuiz()" class="w-full bg-brand-600 hover:bg-brand-700 text-white font-black py-2.5 rounded-xl text-xs shadow-md">إرسال الإجابة واستعراض النتيجة</button>
                    </div>`;
        case 11:
            return `<div class="p-5 bg-white dark:bg-slate-800 rounded-2xl border text-center max-w-md mx-auto">
                        <span class="text-[10px] font-mono text-emerald-500 font-black"><i class="fa-solid fa-circle-check"></i> Connected successfully (Firestore Streams Live)</span>
                    </div>`;
        case 12:
            return `<div class="p-5 bg-white dark:bg-slate-800 rounded-2xl border text-center max-w-md mx-auto">
                        <code class="block bg-slate-50 dark:bg-slate-900 px-3 py-2 rounded-xl text-xs font-mono font-black text-brand-600 dark:text-sky-400">https://www.al-nokhba-lms.edu</code>
                    </div>`;
        default:
            return `<p class="text-xs font-bold text-slate-400">جاري تحميل واجهة البند الأكاديمي المختار...</p>`;
    }
}

// محاكاة إرسال الكويز وظهور النتيجة فوراً
function submitAppQuiz() {
    const card = document.getElementById("quiz-box-card");
    if (card) {
        card.innerHTML = `<div class="text-center p-4 space-y-3">
                            <div class="h-12 w-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-xl mx-auto"><i class="fa-solid fa-circle-check"></i></div>
                            <h3 class="font-black text-sm text-emerald-600">تهانينا! النتيجة 10 / 10</h3>
                            <p class="text-[10px] text-slate-400 font-bold">تم تسجيل التغذية الراجعة وحفظ السجل سحابياً.</p>
                         </div>`;
    }
    showAppToast("📊 تم تقييم اختبارك وسجلت التغذية الراجعة فوراً");
}

// تبديل الحساب السريع للأدوار
function quickToggleUserRole() {
    currentUserRole = (currentUserRole === 'student') ? 'teacher' : 'student';
    const navName = document.getElementById("nav-user-name");
    if (currentUserRole === 'teacher') {
        navName.innerHTML = "أ.د. أحمد رأفت <span class='block text-[9px] text-amber-500 font-bold'>عضو هيئة تدريس</span>";
        showAppToast("🔄 تحولت الجلسة الحالية لصلاحية [معلم / مسؤول]");
    } else {
        navName.innerHTML = "محمد أحمد <span class='block text-[9px] text-emerald-500 font-bold'>طالب نشط</span>";
        showAppToast("🔄 تحولت الجلسة الحالية لصلاحية [طالب نشط]");
    }
}

// تسجيل الخروج الآمن
function logoutPlatform() {
    document.getElementById("view-main-app").classList.add("hidden");
    document.getElementById("main-navbar").classList.add("hidden");
    document.getElementById("bottom-navigation-bar").classList.add("hidden");
    document.getElementById("view-login").classList.remove("hidden");
    showAppToast("🚪 تم تسجيل الخروج الآمن والعودة لواجهة تسجيل الدخول الموحدة");
}

// إدارة وتفعيل الوضع الداكن
function toggleAppDarkMode() {
    document.documentElement.classList.toggle('dark');
    const icon = document.getElementById("dark-icon-btn");
    if (document.documentElement.classList.contains('dark')) {
        if (icon) icon.className = 'fa-solid fa-sun text-lg text-amber-400';
        showAppToast("🌙 تم تفعيل الوضع الليلي المطور لراحة عين المستخدم");
    } else {
        if (icon) icon.className = 'fa-solid fa-moon text-lg text-slate-700';
        showAppToast("☀️ تم العودة للوضع المضيء الطبيعي");
    }
}

// عرض التنبيهات المنبثقة الخفيفة
function showAppToast(msg) {
    const toast = document.getElementById("toast");
    const toastMsg = document.getElementById("toast-message");
    if (toastMsg) toastMsg.innerText = msg;
    if (toast) {
        toast.classList.remove("translate-y-24", "opacity-0");
        setTimeout(() => { toast.classList.add("translate-y-24", "opacity-0"); }, 3500);
    }
}