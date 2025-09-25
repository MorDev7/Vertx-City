document.addEventListener('DOMContentLoaded', () => {
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');
    const interactiveElements = document.querySelectorAll('a, button, .rule-card');

    let mouseX = 0;
    let mouseY = 0;
    let isHovering = false;

    // 1. تحديث إحداثيات الماوس عند الحركة
    window.addEventListener('mousemove', e => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    // 2. حلقة تحديث الحركة باستخدام requestAnimationFrame لتحسين الأداء
    const animateCursor = () => {
        // تحريك كلا العنصرين باستخدام transform للحصول على أداء أفضل
        cursorDot.style.transform = `translate(${mouseX}px, ${mouseY}px) scale(${isHovering ? 0 : 1})`;
        cursorOutline.style.transform = `translate(calc(${mouseX}px - 50%), calc(${mouseY}px - 50%))`;
        
        // استدعاء الحلقة مرة أخرى في الإطار التالي
        requestAnimationFrame(animateCursor);
    };
    
    // بدء حلقة التحريك
    animateCursor();

    // 3. إضافة تأثير عند المرور فوق العناصر التفاعلية
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            isHovering = true;
            // تكبير الدائرة الخارجية وتغيير لونها
            cursorOutline.style.width = '45px';
            cursorOutline.style.height = '45px';
            cursorOutline.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
        });

        el.addEventListener('mouseleave', () => {
            isHovering = false;
            // إعادة الدائرة الخارجية لحجمها الطبيعي
            cursorOutline.style.width = '30px';
            cursorOutline.style.height = '30px';
            cursorOutline.style.backgroundColor = 'rgba(81, 80, 150, 0.1)';
        });
    });

    // 4. منع النقر بزر الماوس الأيمن
    document.addEventListener('contextmenu', event => {
        event.preventDefault();
    });
});
