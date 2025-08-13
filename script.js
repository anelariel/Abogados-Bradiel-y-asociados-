document.getElementById('lang-switch').addEventListener('click', function() {
    const currentLang = this.textContent === 'Español' ? 'en' : 'es';
    const newLang = currentLang === 'en' ? 'es' : 'en';
    this.textContent = newLang === 'es' ? 'Español' : 'English';
    
    document.querySelectorAll('[data-en]').forEach(el => {
        el.textContent = el.getAttribute(`data-${newLang}`);
    });
});
