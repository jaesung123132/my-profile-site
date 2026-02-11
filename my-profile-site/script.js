// 유틸리티: Debounce 함수
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Dark Mode Toggle
const themeToggle = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;

// Initialize theme from localStorage
function initializeTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        htmlElement.classList.add('dark');
    } else if (savedTheme === 'light') {
        htmlElement.classList.remove('dark');
    } else {
        // Check system preference
        if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
            htmlElement.classList.add('dark');
        }
    }
}

// Toggle dark mode
themeToggle.addEventListener('click', () => {
    htmlElement.classList.toggle('dark');
    const isDark = htmlElement.classList.contains('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

// Initialize theme on page load
initializeTheme();

// Typing Animation
function typeWriter(element, text, speed = 100) {
    let index = 0;
    element.textContent = '';

    function type() {
        if (index < text.length) {
            element.textContent += text.charAt(index);
            index++;
            setTimeout(type, speed);
        } else {
            // Add blinking cursor effect
            element.style.borderRight = '3px solid currentColor';
            element.style.paddingRight = '2px';
            setInterval(() => {
                element.style.opacity = element.style.opacity === '0.7' ? '1' : '0.7';
            }, 500);
        }
    }

    type();
}

// Smooth Scroll for Navigation Links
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

// Active Navigation Link on Scroll (debounce 적용)
const updateActiveNav = debounce(() => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('text-red-600', 'dark:text-red-400');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('text-red-600', 'dark:text-red-400');
        }
    });
}, 100);

window.addEventListener('scroll', updateActiveNav);

// Project Card Hover Effect
const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach(card => {
    card.addEventListener('mouseenter', function () {
        this.style.transform = 'translateY(-8px)';
    });

    card.addEventListener('mouseleave', function () {
        this.style.transform = 'translateY(0)';
    });
});

// Contact Form Handling
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get form data
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;

        // Validate form
        if (!name || !email || !message) {
            alert('Please fill in all fields');
            return;
        }

        // Validate email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Please enter a valid email address');
            return;
        }

        // Show success message
        alert(`Thank you, ${name}! I'll get back to you soon at ${email}`);

        // Reset form
        contactForm.reset();

        // In a real application, you would send this data to a server
        console.log('Form Data:', { name, email, message });
    });
}

// Intersection Observer for Animations (강화)
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const section = entry.target;
            const sectionId = section.getAttribute('id');

            // 섹션별 다른 애니메이션 적용
            switch(sectionId) {
                case 'about':
                    section.classList.add('slide-in-left');
                    break;
                case 'skills':
                    section.classList.add('slide-in-right');
                    break;
                case 'projects':
                    section.classList.add('scale-in');
                    break;
                case 'contact':
                    section.classList.add('slide-in-left');
                    break;
                default:
                    section.classList.add('animate-fade-in');
            }

            // 자식 요소들에 stagger 효과
            const children = section.querySelectorAll('.glass-card, .project-card, .skill-badge');
            children.forEach((child, index) => {
                setTimeout(() => {
                    child.style.opacity = '0';
                    child.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        child.style.transition = 'all 0.6s ease';
                        child.style.opacity = '1';
                        child.style.transform = 'translateY(0)';
                    }, 50);
                }, index * 100);
            });
        }
    });
}, observerOptions);

// Observe sections for animation
document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});

// Smooth scroll animation for progress bars (강화)
const progressBars = document.querySelectorAll('[style*="width"]');
const progressObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('progress-animated')) {
            const targetWidth = entry.target.style.width;
            entry.target.style.width = '0';
            entry.target.classList.add('progress-bar', 'progress-animated');

            // 애니메이션 시작
            setTimeout(() => {
                entry.target.style.width = targetWidth;
            }, 100);
        }
    });
}, observerOptions);

progressBars.forEach(bar => {
    progressObserver.observe(bar);
});

// Mobile Menu Toggle (if needed in future)
function initMobileMenu() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            // Close mobile menu if open (can be extended)
        });
    });
}

initMobileMenu();

// 배경 파티클 애니메이션
function initParticles() {
    // prefers-reduced-motion 확인
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
    }

    const canvas = document.createElement('canvas');
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '1';
    canvas.style.opacity = '0.3';
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const particleCount = 50;
    const maxDistance = 150;

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.vx = (Math.random() - 0.5) * 0.5;
            this.vy = (Math.random() - 0.5) * 0.5;
            this.radius = Math.random() * 2 + 1;
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;

            if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
            if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
        }

        draw() {
            ctx.fillStyle = '#dc2626';
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    // 파티클 생성
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // 파티클 업데이트 및 그리기
        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });

        // 파티클 간 연결선 그리기
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < maxDistance) {
                    ctx.strokeStyle = `rgba(220, 38, 38, ${1 - distance / maxDistance})`;
                    ctx.lineWidth = 0.5;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }

        requestAnimationFrame(animate);
    }

    animate();

    // 리사이즈 처리
    const handleResize = debounce(() => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }, 250);

    window.addEventListener('resize', handleResize);
}

// 커스텀 커서 효과
function initCustomCursor() {
    // prefers-reduced-motion 확인
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
    }

    // 모바일에서는 커스텀 커서 비활성화
    if ('ontouchstart' in window) {
        return;
    }

    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    document.body.appendChild(cursor);

    const cursorGlow = document.createElement('div');
    cursorGlow.className = 'cursor-glow';
    document.body.appendChild(cursorGlow);

    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;
    let glowX = 0;
    let glowY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function animateCursor() {
        cursorX += (mouseX - cursorX) * 0.3;
        cursorY += (mouseY - cursorY) * 0.3;
        glowX += (mouseX - glowX) * 0.15;
        glowY += (mouseY - glowY) * 0.15;

        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';
        cursorGlow.style.left = glowX + 'px';
        cursorGlow.style.top = glowY + 'px';

        requestAnimationFrame(animateCursor);
    }

    animateCursor();

    // 인터랙티브 요소에 hover 효과
    const interactiveElements = document.querySelectorAll('a, button, input, textarea');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('hover-active');
        });
        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('hover-active');
        });
    });
}

// 프로젝트 카드 3D Tilt 효과
function init3DTilt() {
    const cards = document.querySelectorAll('.project-card');

    cards.forEach(card => {
        const emoji = card.querySelector('.project-emoji');

        card.addEventListener('mouseenter', () => {
            card.classList.add('tilt-active');
        });

        card.addEventListener('mousemove', (e) => {
            if (!card.classList.contains('tilt-active')) return;

            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;

            // 이모지 Parallax 효과 (반대 방향)
            if (emoji) {
                emoji.style.transform = `translate(${-rotateY * 0.5}px, ${-rotateX * 0.5}px)`;
            }
        });

        card.addEventListener('mouseleave', () => {
            card.classList.remove('tilt-active');
            card.style.transform = '';
            if (emoji) {
                emoji.style.transform = '';
            }
        });
    });
}

// Prevent form submission if running locally (no backend)
document.addEventListener('DOMContentLoaded', () => {
    console.log('Profile website loaded successfully!');
    console.log('Theme:', localStorage.getItem('theme') || 'system default');

    // Start typing animation
    const typingElement = document.getElementById('typing-text');
    if (typingElement) {
        const originalText = typingElement.textContent || '백엔드 개발자 & 학생';
        typeWriter(typingElement, originalText, 80);
    }

    // 파티클 시스템 초기화
    initParticles();

    // 커스텀 커서 초기화
    initCustomCursor();

    // 3D Tilt 초기화
    init3DTilt();
});

// Add print styles
window.addEventListener('beforeprint', () => {
    htmlElement.classList.remove('dark');
});

window.addEventListener('afterprint', () => {
    initializeTheme();
});
