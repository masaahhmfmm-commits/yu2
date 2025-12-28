document.addEventListener('DOMContentLoaded', () => {
    const panels = document.querySelectorAll('.tab-panel');
    const tabItems = document.querySelectorAll('.tab-item');

    // وظيفة التبديل الموحدة
    function switchPanel(targetId) {
        // إخفاء كافة الألواح
        panels.forEach(p => p.classList.remove('active'));
        // إظهار اللوح المختار
        const targetPanel = document.getElementById(targetId);
        if (targetPanel) targetPanel.classList.add('active');

        // تحديث حالة التبويبات العلوية
        tabItems.forEach(t => t.classList.remove('active'));
        const correspondingTab = document.querySelector(`.tab-item[data-target="${targetId}"]`);
        if (correspondingTab) correspondingTab.classList.add('active');

        // إغلاق السايدبار وإخفاء الهيدر الخاص بالتبويبات إذا كنا في صفحة الاستطلاع
        const tabsNav = document.getElementById('mainTabsNav');
        if (targetId === 'courses-survey') {
            tabsNav.style.display = 'none';
        } else {
            tabsNav.style.display = 'block';
        }

        // إغلاق الموبايل سايدبار
        if (window.innerWidth < 768) {
            document.getElementById('sidebar').classList.remove('open');
            document.getElementById('sidebarOverlay').style.display = 'none';
        }
    }

    // ربط عناصر السايدبار
    document.querySelectorAll('.sidebar-trigger').forEach(trigger => {
        trigger.onclick = function() {
            switchPanel(this.getAttribute('data-target'));
        };
    });

    // ربط التبويبات العلوية
    document.querySelectorAll('.tab-trigger').forEach(trigger => {
        trigger.onclick = function() {
            switchPanel(this.getAttribute('data-target'));
        };
    });

    // التحكم بالسايدبار والقوائم الفرعية
    const openBtn = document.getElementById('openSidebar');
    const closeBtn = document.getElementById('closeSidebar');
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebarOverlay');

    openBtn.onclick = () => { sidebar.classList.add('open'); overlay.style.display = 'block'; };
    closeBtn.onclick = () => { sidebar.classList.remove('open'); overlay.style.display = 'none'; };
    overlay.onclick = () => { sidebar.classList.remove('open'); overlay.style.display = 'none'; };

    document.querySelectorAll('.submenu-toggle').forEach(btn => {
        btn.onclick = () => btn.parentElement.classList.toggle('open');
    });
});