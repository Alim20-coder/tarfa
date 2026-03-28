const translations = {
    ar: {
        lang_btn: "English",
        home: "الرئيسية", about: "تعريف بنا", maintenance: "الصيانة",
        categories: "أقسام المنتجات", reviews: "اراء العملاء", sources: "مصادر محركاتنا",
        
        doors_sec_title: "قسم الأبواب",
        doors_sec_desc: "حلول مخصصة للمنشآت التجارية والصناعية والسكنية",
        p1_title: "أبواب الرول", p1_en: "Roll Up Doors",
        p2_title: "أبواب الشتر والشبك", p2_en: "Shutter & Grill Doors",
        p3_title: "الأبواب المقطعية (الأمريكي)", p3_en: "Sectional Doors",
        p4_title: "الأبواب السريعة", p4_en: "Fast Action Doors",

        systems_sec_title: "قسم الأجهزة والأنظمة",
        systems_sec_desc: "أنظمة التحكم والوصول الذكية والأمنية",
        s1_title: "السحابات الأوتوماتيكية", s1_en: "Sliding Gate Motors",
        s2_title: "الأذرعة الأوتوماتيكية", s2_en: "Swing Gate Motors",
        s3_title: "حواجز البارير", s3_en: "Barrier Gates",
        s4_title: "المصدات الأمنية", s4_en: "Road Blockers",
        s5_title: "الشوكيات الأرضية", s5_en: "Tire Crushers",
        s6_title: "النوافذ الأوتوماتيكية", s6_en: "Window Shutters",
        s7_title: "حواجز المواقف الكهربائية", s7_en: "Unipark Systems",
        s8_title: "المظلات الأوتوماتيكية", s8_en: "Automatic Awnings",

        inquiry_btn: "استفسر الآن",
        footer_contact_text: "تواصل معنا للاستفسار عن أي منتج:",
        copy_rights: "جميع الحقوق محفوظة لعام 2026 | شركة طرفة للأنظمة الأتوماتيكية"
    },
    en: {
        lang_btn: "عربي",
        home: "Home", about: "About Us", maintenance: "Maintenance",
        categories: "Products", reviews: "Reviews", sources: "Sources",

        doors_sec_title: "Doors Department",
        doors_sec_desc: "Professional solutions for commercial and residential use",
        p1_title: "Roll Up Doors", p1_en: "Industrial & Residential",
        p2_title: "Shutter Doors", p2_en: "Grills & Security",
        p3_title: "Sectional Doors", p3_en: "American Design",
        p4_title: "Fast Action Doors", p4_en: "High Speed",

        systems_sec_title: "Systems & Devices",
        systems_sec_desc: "Smart security and access control systems",
        s1_title: "Sliding Motors", s1_en: "Automatic Gates",
        s2_title: "Swing Motors", s2_en: "Gate Arms",
        s3_title: "Barrier Gates", s3_en: "Parking Barriers",
        s4_title: "Road Blockers", s4_en: "Anti-Ram Systems",
        s5_title: "Tire Crushers", s5_en: "Security Spikes",
        s6_title: "Window Shutters", s6_en: "Motorized Windows",
        s7_title: "Unipark Systems", s7_en: "Private Parking",
        s8_title: "Automatic Awnings", s8_en: "Electric Shades",

        inquiry_btn: "Inquire Now",
        footer_contact_text: "Contact us for inquiries:",
        copy_rights: "All Rights Reserved 2026 | Tarfa Systems"
    }
};

function updateContent(lang) {
    document.querySelectorAll('[data-key]').forEach(element => {
        const key = element.getAttribute('data-key');
        if (translations[lang][key]) {
            if (element.tagName === 'IMG') {
                element.setAttribute('alt', translations[lang][key]);
            } else {
                element.textContent = translations[lang][key];
            }
        }
    });

    document.documentElement.lang = lang;
    document.documentElement.dir = (lang === 'ar') ? 'rtl' : 'ltr';
    localStorage.setItem('selectedLang', lang);

    const bootstrapCSS = document.getElementById('bootstrap-link');
    if (bootstrapCSS) {
        bootstrapCSS.href = (lang === 'ar') 
            ? "https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.rtl.min.css"
            : "https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css";
    }
}

function toggleLanguage() {
    const currentLang = localStorage.getItem('selectedLang') || 'ar';
    updateContent(currentLang === 'ar' ? 'en' : 'ar');
}

document.addEventListener('DOMContentLoaded', () => {
    updateContent(localStorage.getItem('selectedLang') || 'ar');
});