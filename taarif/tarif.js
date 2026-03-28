const translations = {
    ar: {
        home: "الرئيسية",
        about: "تعريف بنا",
        maintenance: "الصيانة",
        categories: "أقسام المنتجات",
        reviews: "اراء العملاء",
        sources: "مصادر محركاتنا",
        lang_btn: "English",
        hero_title: "طرفة",
        hero_subtitle: "لأنظمة الأبواب الأوتوماتيكية",
        contact_btn: "تواصل معنا",
        quality_first: "الجودة أولاً",
        best_motors_title: "نعتمد أفضل المحركات العالمية",
        best_motors_desc: "في طرفة، نضمن لك الأداء والاعتمادية عبر تركيب محركات من كبرى الشركات العالمية الرائدة.",
        about_header_title: "تعريف بنا",
        about_main_title: "طرفة.. حيث تلتقي الفخامة بالتكنولوجيا",
        about_lead: "نحن لسنا مجرد شركة أبواب ونوافذ، نحن نرسم معالم المستقبل لبيتك ومنشأتك.",
        about_text: "في 'طرفة'، نؤمن أن المدخل ليس مجرد عبور، بل هو الانطباع الأول وأمانك الحقيقي. تأسست شركتنا برؤية واضحة: تقديم حلول أوتوماتيكية متكاملة تجمع بين الأمان والذكاء.",
        stat_years: "عاماً من الخبرة",
        stat_projects: "مشروع ناجح",
        why_trust_title: "لماذا يثق بنا العملاء؟",
        why_trust_subtitle: "نلتزم بالتميز في كل تفصيلة، من الفكرة وحتى التركيب والصيانة.",
        feat_tech_title: "تكنولوجيا ذكية",
        feat_tech_desc: "أنظمة أوتوماتيكية متطورة قابلة للدمج مع أنظمة المنازل الذكية.",
        feat_luxury_title: "جودة وفخامة",
        feat_luxury_desc: "نستخدم أفضل الخامات المقاومة للعوامل الجوية مع تصاميم إيطالية.",
        feat_support_title: "دعم فني متواصل",
        feat_support_desc: "فريق متخصص للتركيب الاحترافي وخدمات صيانة ما بعد البيع.",
        cta_about_title: "هل أنت جاهز لتحديث مدخلك؟",
        cta_about_desc: "اجعل حياتك أسهل وأكثر أماناً مع حلول 'طرفة'. تواصل معنا اليوم.",
        cta_about_btn: "طلب استشارة مجانية",
        footer_brand: "طرفة TARFA",
        copy_rights: "جميع الحقوق محفوظة لعام 2026 | شركة طرفة للأنظمة الأتوماتيكية",
        dev_by: "تم التصميم والتطوير بواسطة"
    },
    en: {
        home: "Home",
        about: "About Us",
        maintenance: "Maintenance",
        categories: "Products",
        reviews: "Reviews",
        sources: "Our Sources",
        lang_btn: "عربي",
        hero_title: "TARFA",
        hero_subtitle: "Automatic Door Systems",
        contact_btn: "Contact Us",
        quality_first: "Quality First",
        best_motors_title: "Top Global Motors",
        best_motors_desc: "At Tarfa, we guarantee performance by installing motors from leading global manufacturers.",
        about_header_title: "About Us",
        about_main_title: "Tarfa.. Where Luxury Meets Technology",
        about_lead: "We don't just provide doors; we shape the future of your property.",
        about_text: "At Tarfa, we believe an entrance is more than just a passage; it's the first impression and your true security. We offer integrated smart solutions.",
        stat_years: "Years of Experience",
        stat_projects: "Successful Projects",
        why_trust_title: "Why Customers Trust Us?",
        why_trust_subtitle: "We commit to excellence in every detail, from concept to installation.",
        feat_tech_title: "Smart Tech",
        feat_tech_desc: "Advanced automatic systems compatible with smart home technologies.",
        feat_luxury_title: "Luxury Quality",
        feat_luxury_desc: "We use the best weather-resistant materials with elegant Italian designs.",
        feat_support_title: "Continuous Support",
        feat_support_desc: "A specialized team for professional installation and reliable maintenance.",
        cta_about_title: "Ready to Upgrade Your Entrance?",
        cta_about_desc: "Make your life easier and safer with Tarfa solutions. Contact us for a free consultation.",
        cta_about_btn: "Request Free Consultation",
        footer_brand: "TARFA Systems",
        copy_rights: "All Rights Reserved 2026 | Tarfa Automatic Systems",
        dev_by: "Designed and Developed by"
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

    const bootstrapCSS = document.querySelector('link[href*="bootstrap"]');
    if (bootstrapCSS) {
        if (lang === 'ar') {
            bootstrapCSS.href = "https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.rtl.min.css";
        } else {
            bootstrapCSS.href = "https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css";
        }
    }

    localStorage.setItem('selectedLang', lang);
}

function toggleLanguage() {
    const currentLang = localStorage.getItem('selectedLang') || 'ar';
    const newLang = (currentLang === 'ar') ? 'en' : 'ar';
    updateContent(newLang);
}

document.addEventListener('DOMContentLoaded', () => {
    const savedLang = localStorage.getItem('selectedLang') || 'ar';
    updateContent(savedLang);
});