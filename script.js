// Menu Mobile Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    
    // Animação do hamburger
    const spans = hamburger.querySelectorAll('span');
    spans[0].style.transform = navLinks.classList.contains('active') 
        ? 'rotate(45deg) translate(5px, 5px)' 
        : 'rotate(0) translate(0, 0)';
    spans[1].style.opacity = navLinks.classList.contains('active') ? '0' : '1';
    spans[2].style.transform = navLinks.classList.contains('active') 
        ? 'rotate(-45deg) translate(7px, -6px)' 
        : 'rotate(0) translate(0, 0)';
});

// Fechar menu ao clicar em um link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const spans = hamburger.querySelectorAll('span');
        spans[0].style.transform = 'rotate(0) translate(0, 0)';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'rotate(0) translate(0, 0)';
    });
});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar transparente no scroll
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll <= 0) {
        navbar.style.background = 'rgba(0, 0, 0, 0.8)';
    } else {
        navbar.style.background = 'rgba(0, 0, 0, 0.95)';
    }
    
    lastScroll = currentScroll;
});

// Slider de Depoimentos
const depoimentos = document.querySelectorAll('.depoimento');
const prevBtn = document.querySelector('.prev-depoimento');
const nextBtn = document.querySelector('.next-depoimento');
let currentDepoimento = 0;

function showDepoimento(index) {
    depoimentos.forEach((depoimento, i) => {
        depoimento.classList.remove('active');
        if (i === index) {
            depoimento.classList.add('active');
        }
    });
}

nextBtn.addEventListener('click', () => {
    currentDepoimento = (currentDepoimento + 1) % depoimentos.length;
    showDepoimento(currentDepoimento);
});

prevBtn.addEventListener('click', () => {
    currentDepoimento = (currentDepoimento - 1 + depoimentos.length) % depoimentos.length;
    showDepoimento(currentDepoimento);
});

// Auto-play depoimentos (opcional)
setInterval(() => {
    currentDepoimento = (currentDepoimento + 1) % depoimentos.length;
    showDepoimento(currentDepoimento);
}, 5000); // Muda a cada 5 segundos

// FAQ Toggle
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    
    question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        
        // Fechar todos os outros
        faqItems.forEach(otherItem => {
            otherItem.classList.remove('active');
        });
        
        // Toggle do item clicado
        if (!isActive) {
            item.classList.add('active');
        }
    });
});

// Animação de elementos ao scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Aplicar animação a cards, portfolio items, steps, etc
const animatedElements = document.querySelectorAll(
    '.card, .portfolio-item, .step, .diferencial, .faq-item'
);

animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Formulário de Contato
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const nome = document.getElementById('nome').value;
    const telefone = document.getElementById('telefone').value;
    const mensagem = document.getElementById('mensagem').value;
    
    // Formatar mensagem para WhatsApp
    const whatsappNumber = '5585989090635';
    const whatsappMessage = encodeURIComponent(
        `Olá! Meu nome é ${nome}.\n\n${mensagem}\n\nMeu contato: ${telefone}`
    );
    
    // Redirecionar para WhatsApp
    window.open(
        `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${whatsappMessage}`,
        '_blank'
    );
    
    // Limpar formulário
    contactForm.reset();
    
    // Feedback visual
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = '✓ Redirecionando para WhatsApp...';
    submitBtn.style.background = '#25D366';
    
    setTimeout(() => {
        submitBtn.textContent = originalText;
        submitBtn.style.background = '';
    }, 3000);
});

// Máscara de telefone
const telefoneInput = document.getElementById('telefone');

telefoneInput.addEventListener('input', (e) => {
    let value = e.target.value.replace(/\D/g, '');
    
    if (value.length > 0) {
        if (value.length <= 2) {
            value = `(${value}`;
        } else if (value.length <= 7) {
            value = `(${value.slice(0, 2)}) ${value.slice(2)}`;
        } else if (value.length <= 11) {
            value = `(${value.slice(0, 2)}) ${value.slice(2, 7)}-${value.slice(7)}`;
        } else {
            value = `(${value.slice(0, 2)}) ${value.slice(2, 7)}-${value.slice(7, 11)}`;
        }
    }
    
    e.target.value = value;
});

// Portfolio hover effect adicional (parallax leve)
const portfolioItems = document.querySelectorAll('.portfolio-item');

portfolioItems.forEach(item => {
    item.addEventListener('mousemove', (e) => {
        const rect = item.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const percentX = (x - centerX) / centerX;
        const percentY = (y - centerY) / centerY;
        
        const img = item.querySelector('img');
        img.style.transform = `scale(1.1) translate(${percentX * 10}px, ${percentY * 10}px)`;
    });
    
    item.addEventListener('mouseleave', () => {
        const img = item.querySelector('img');
        img.style.transform = 'scale(1.1) translate(0, 0)';
    });
});

// Contador de scroll para hero (parallax)
const hero = document.querySelector('.hero');
const heroContent = document.querySelector('.hero-content');

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const rate = scrolled * 0.5;
    
    if (scrolled < window.innerHeight) {
        heroContent.style.transform = `translateY(${rate}px)`;
        heroContent.style.opacity = 1 - (scrolled / window.innerHeight);
    }
});

// Preload de imagens do portfolio
window.addEventListener('load', () => {
    const portfolioImages = document.querySelectorAll('.portfolio-item img');
    portfolioImages.forEach(img => {
        img.style.transition = 'transform 0.5s ease';
    });
});

// Log de eventos de conversão (pode ser integrado com Google Analytics)
function trackConversion(eventName) {
    console.log(`Conversão rastreada: ${eventName}`);
    // Integrar com GA4, Facebook Pixel, etc.
    // gtag('event', eventName, { ... });
}

// Rastrear cliques no WhatsApp
document.querySelectorAll('a[href*="whatsapp"]').forEach(link => {
    link.addEventListener('click', () => {
        trackConversion('whatsapp_click');
    });
});

// Rastrear submissão do formulário
contactForm.addEventListener('submit', () => {
    trackConversion('form_submit');
});

// Adicionar efeito de digitação no hero title (opcional)
const heroTitle = document.querySelector('.hero-title');
const titleText = heroTitle.innerHTML;
heroTitle.innerHTML = '';
let charIndex = 0;

function typeWriter() {
    if (charIndex < titleText.length) {
        heroTitle.innerHTML += titleText.charAt(charIndex);
        charIndex++;
        setTimeout(typeWriter, 50);
    }
}

// Iniciar animação de digitação após 500ms
setTimeout(() => {
    // typeWriter(); // Descomente para ativar o efeito de digitação
}, 500);

console.log('🎨 Will Tattoo Landing Page carregada com sucesso!');