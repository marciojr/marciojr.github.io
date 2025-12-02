document.addEventListener('DOMContentLoaded', () => {
    // Detect browser language (PT-BR default, EN-US fallback)
    const browserLang = navigator.language || navigator.userLanguage;
    let currentLang = browserLang.startsWith('pt') ? 'pt' : 'en';
    
    const langBtn = document.getElementById('langBtn');
    langBtn.textContent = currentLang === 'pt' ? '🇺🇸' : '🇧🇷';
    
    // Apply initial language
    updateLanguage(currentLang);
    
    // Language toggle functionality
    langBtn.addEventListener('click', () => {
        currentLang = currentLang === 'pt' ? 'en' : 'pt';
        langBtn.textContent = currentLang === 'pt' ? '🇺🇸' : '🇧🇷';
        updateLanguage(currentLang);
    });
    
    function updateLanguage(lang) {
        const elements = document.querySelectorAll('[data-lang-pt][data-lang-en]');
        elements.forEach(el => {
            const text = lang === 'pt' ? el.getAttribute('data-lang-pt') : el.getAttribute('data-lang-en');
            el.innerHTML = text;
        });
        
        // Update HTML lang attribute
        document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en-US';
    }

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Header scroll effect
    const header = document.querySelector('.glass-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.background = 'rgba(26, 35, 50, 0.95)';
            header.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.background = 'rgba(26, 35, 50, 0.7)';
            header.style.boxShadow = 'none';
        }
    });
});
