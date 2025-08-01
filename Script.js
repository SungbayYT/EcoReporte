// Función para hacer scroll suave a las secciones
function scrollToSection(sectionId) {
    document.getElementById(sectionId).scrollIntoView({
        behavior: 'smooth'
    });
}

// Cargar noticias ambientales
async function cargarNoticias() {
    try {
        const response = await fetch('data/noticias.json');
        const noticias = await response.json();
        
        const container = document.getElementById('noticias-container');
        container.innerHTML = '';
        
        noticias.forEach(noticia => {
            const noticiaDiv = document.createElement('div');
            noticiaDiv.className = 'news-card';
            
            noticiaDiv.innerHTML = `
                <div class="news-date">
                    <i class="fas fa-calendar-alt"></i> ${formatearFecha(noticia.fecha)}
                </div>
                <h3>${noticia.titulo}</h3>
                <p>${noticia.resumen}</p>
                <a href="${noticia.enlace}" target="_blank" class="news-link">
                    Leer artículo completo <i class="fas fa-external-link-alt"></i>
                </a>
            `;
            
            container.appendChild(noticiaDiv);
        });
    } catch (error) {
        console.error('Error al cargar noticias:', error);
        document.getElementById('noticias-container').innerHTML = 
            '<div class="loading"><i class="fas fa-exclamation-triangle"></i><p>Error al cargar las noticias. Intenta más tarde.</p></div>';
    }
}

// Formatear fecha
function formatearFecha(fechaString) {
    const fecha = new Date(fechaString);
    const opciones = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    return fecha.toLocaleDateString('es-ES', opciones);
}

// Navegación suave
document.addEventListener('DOMContentLoaded', function() {
    // Cargar noticias al iniciar
    cargarNoticias();
    
    // Configurar navegación suave
    document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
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
    
    // Botón de refresh para noticias
    document.getElementById('refresh-news').addEventListener('click', function() {
        this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Actualizando...';
        setTimeout(() => {
            cargarNoticias();
            this.innerHTML = '<i class="fas fa-sync-alt"></i> Actualizar Noticias';
        }, 1000);
    });
    
    // Botón de scroll to top
    const scrollTopBtn = document.getElementById('scroll-top');
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollTopBtn.style.display = 'block';
        } else {
            scrollTopBtn.style.display = 'none';
        }
    });
    
    scrollTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Botón compartir
    document.getElementById('share-page').addEventListener('click', function() {
        if (navigator.share) {
            navigator.share({
                title: 'Reporte: Cuidado del Medio Ambiente',
                text: 'Información importante sobre el cuidado del medio ambiente',
                url: window.location.href
            });
        } else {
            // Fallback para navegadores que no soportan Web Share API
            const url = window.location.href;
            navigator.clipboard.writeText(url).then(function() {
                alert('Enlace copiado al portapapeles');
            });
        }
    });
    
    // Actualizar fecha de última actualización
    document.getElementById('last-update').textContent = new Date().toLocaleDateString('es-ES');
    
    // Animaciones de entrada para las tarjetas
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
    
    // Observar todas las tarjetas para animaciones
    document.querySelectorAll('.tip-card, .news-card, .stat-card, .action-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
    
    // Efectos hover para botones de acción
    document.querySelectorAll('.action-button').forEach(button => {
        button.addEventListener('click', function() {
            // Simular acción
            const originalText = this.textContent;
            this.innerHTML = '<i class="fas fa-check"></i> ¡Hecho!';
            setTimeout(() => {
                this.textContent = originalText;
            }, 2000);
        });
    });
    
    // Contador animado para estadísticas
    function animateCounters() {
        const counters = document.querySelectorAll('.stat-number');
        
        counters.forEach(counter => {
            const target = counter.textContent;
            const numericTarget = parseInt(target.replace(/[^\d]/g, ''));
            
            if (numericTarget && numericTarget > 0) {
                let current = 0;
                const increment = numericTarget / 50;
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= numericTarget) {
                        counter.textContent = target;
                        clearInterval(timer);
                    } else {
                        const currentDisplay = Math.floor(current);
                        if (target.includes('M')) {
                            counter.textContent = currentDisplay + 'M';
                        } else if (target.includes('°C')) {
                            counter.textContent = '+' + (current/10).toFixed(1) + '°C';
                        } else if (target.includes('%')) {
                            counter.textContent = currentDisplay + '%';
                        } else {
                            counter.textContent = currentDisplay.toLocaleString();
                        }
                    }
                }, 50);
            }
        });
    }
    
    // Iniciar animación de contadores cuando se vean
    const statsSection = document.getElementById('estadisticas');
    const statsObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    if (statsSection) {
        statsObserver.observe(statsSection);
    }
});

// Función para manejar errores de imágenes
function handleImageError(img) {
    img.src = 'https://via.placeholder.com/400x300/4a7c59/white?text=Imagen+No+Disponible';
    img.alt = 'Imagen no disponible';
}

// Aplicar manejo de errores a todas las imágenes
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('img').forEach(img => {
        img.addEventListener('error', function() {
            handleImageError(this);
        });
    });
});

// Función para mostrar/ocultar menú en móviles (si se implementa)
function toggleMobileMenu() {
    const nav = document.querySelector('nav ul');
    nav.classList.toggle('mobile-active');
}

console.log('🌱 Página de Medio Ambiente cargada correctamente');