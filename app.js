// ==========================================
// 1. DADOS SIMULADOS (JSON)
// ==========================================
const siteData = {
    services: [
        { id: 1, title: "Corte Tradicional", desc: "Corte à tesoura ou máquina, lavagem com shampoo premium e finalização.", price: "R$ 60" },
        { id: 2, title: "Barba com Toalha Quente", desc: "Ritual clássico com espuma aquecida, navalha e massagem facial.", price: "R$ 50" },
        { id: 3, title: "Combo Cavalheiro", desc: "A experiência completa: Corte moderno e Barba com toalha quente.", price: "R$ 95" },
        { id: 4, title: "Camuflagem de Fios", desc: "Pigmentação sutil para disfarçar fios brancos com naturalidade.", price: "R$ 70" }
    ],
    gallery: [
        "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=600&q=80",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXalglU6p09nBgwq0JVum_Kfyg29n043hBgHAJ6jeWK1rOBmsRhbc3G2cE&s=10" 
    ]
};

// ==========================================
// 2. RENDERIZAÇÃO DINÂMICA
// ==========================================
const renderServices = () => {
    const container = document.getElementById('services-container');
    siteData.services.forEach(service => {
        const card = document.createElement('article');
        card.classList.add('service-card');
        card.innerHTML = `
            <h3>${service.title}</h3>
            <p>${service.desc}</p>
            <span class="price">${service.price}</span>
        `;
        container.appendChild(card);
    });
};

const renderGallery = () => {
    const container = document.getElementById('gallery-container');
    siteData.gallery.forEach(imgUrl => {
        const item = document.createElement('div');
        item.classList.add('gallery__item');
        item.innerHTML = `<img src="${imgUrl}" alt="Corte de cabelo premium">`;
        
        // Evento para abrir o Lightbox
        item.addEventListener('click', () => openLightbox(imgUrl));
        container.appendChild(item);
    });
};

// ==========================================
// 3. LIGHTBOX DA GALERIA
// ==========================================
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxClose = document.getElementById('lightbox-close');

const openLightbox = (url) => {
    lightboxImg.src = url;
    lightbox.classList.add('active');
};

lightboxClose.addEventListener('click', () => {
    lightbox.classList.remove('active');
});
lightbox.addEventListener('click', (e) => {
    if(e.target === lightbox) lightbox.classList.remove('active');
});

// ==========================================
// 4. VALIDAÇÃO DE FORMULÁRIO (Client-Side)
// ==========================================
const form = document.getElementById('booking-form');
const formSuccess = document.getElementById('form-success');

const validateInput = (input, regex) => {
    if (regex.test(input.value.trim())) {
        input.parentElement.classList.remove('invalid');
        return true;
    } else {
        input.parentElement.classList.add('invalid');
        return false;
    }
};

form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const nameInput = document.getElementById('name');
    const phoneInput = document.getElementById('phone');
    
    // Regex básicas
    const nameValid = validateInput(nameInput, /^[a-zA-ZÀ-ÿ\s]{3,}$/);
    const phoneValid = validateInput(phoneInput, /^\d{10,11}$/); // Apenas números, 10 ou 11 dígitos

    if (nameValid && phoneValid) {
        // Simula envio para API
        const btn = form.querySelector('button[type="submit"]');
        const originalText = btn.textContent;
        btn.textContent = 'Enviando...';
        btn.disabled = true;

        setTimeout(() => {
            btn.textContent = originalText;
            btn.disabled = false;
            form.reset();
            formSuccess.classList.remove('hidden');
            setTimeout(() => formSuccess.classList.add('hidden'), 4000);
        }, 1500);
    }
});

// ==========================================
// 5. TEMA CLARO / ESCURO (LocalStorage)
// ==========================================
const themeToggle = document.getElementById('theme-toggle');
const htmlEl = document.documentElement;

// Verifica preferência salva
const savedTheme = localStorage.getItem('barberTheme');
if (savedTheme) htmlEl.setAttribute('data-theme', savedTheme);

themeToggle.addEventListener('click', () => {
    const currentTheme = htmlEl.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    htmlEl.setAttribute('data-theme', newTheme);
    localStorage.setItem('barberTheme', newTheme);
});

// ==========================================
// 6. SCROLL REVEAL E BOTÃO VOLTAR AO TOPO
// ==========================================
const scrollUp = document.getElementById('scroll-up');
const reveals = document.querySelectorAll('.reveal');

const handleScroll = () => {
    // Voltar ao topo
    if (window.scrollY >= 500) scrollUp.classList.add('show-scroll');
    else scrollUp.classList.remove('show-scroll');

    // Reveal Elements
    const windowHeight = window.innerHeight;
    const elementVisible = 100;

    reveals.forEach(reveal => {
        const elementTop = reveal.getBoundingClientRect().top;
        if (elementTop < windowHeight - elementVisible) {
            reveal.classList.add('active');
        }
    });
};

window.addEventListener('scroll', handleScroll);

// ==========================================
// 7. INICIALIZAÇÃO
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    renderServices();
    renderGallery();
    handleScroll(); // Dispara uma vez para animar itens que já estão na tela
});