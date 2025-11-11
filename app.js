// Animated counter for statistics
function animateCounter(element, target, duration = 2000) {
  const start = 0;
  const increment = target / (duration / 16);
  let current = start;

  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      element.textContent = target + '+';
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(current) + '+';
    }
  }, 16);
}

// Intersection Observer for scroll animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      
      // Animate counters when stat cards become visible
      if (entry.target.classList.contains('stat-card')) {
        const numberElement = entry.target.querySelector('.stat-number');
        const target = parseInt(numberElement.getAttribute('data-target'));
        animateCounter(numberElement, target);
      }
      
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe all elements with animate-on-scroll class
document.addEventListener('DOMContentLoaded', () => {
  const animatedElements = document.querySelectorAll('.animate-on-scroll');
  animatedElements.forEach(el => observer.observe(el));
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    
    // Skip if it's a material link placeholder
    if (href.startsWith('#materials-')) {
      return;
    }
    
    e.preventDefault();
    const targetId = href.substring(1);
    const targetElement = document.getElementById(targetId);
    
    if (targetElement) {
      const navHeight = document.querySelector('.navbar').offsetHeight;
      const targetPosition = targetElement.offsetTop - navHeight;
      
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
      
      // Close mobile menu if open
      const navMenu = document.getElementById('navMenu');
      const hamburger = document.getElementById('hamburger');
      navMenu.classList.remove('active');
      hamburger.classList.remove('active');
    }
  });
});

// Logo click - scroll to top
const logoLink = document.getElementById('logoLink');
if (logoLink) {
  logoLink.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

// Scroll to Top Button
const scrollToTopBtn = document.getElementById('scrollToTop');

// Show/hide scroll to top button
function toggleScrollToTop() {
  if (window.pageYOffset > 200) {
    scrollToTopBtn.classList.add('visible');
  } else {
    scrollToTopBtn.classList.remove('visible');
  }
}

// Scroll to top on button click
if (scrollToTopBtn) {
  scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

// Navbar scroll effect
let lastScroll = 0;
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;
  
  // Navbar scroll effect
  if (currentScroll > 100) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  
  // Toggle scroll-to-top button visibility
  toggleScrollToTop();
  
  lastScroll = currentScroll;
});

// Mobile menu toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navMenu.classList.toggle('active');
});

// News modal functionality
const newsData = [
  {
    title: 'Открыта регистрация на ЛингваМост 2025-2026',
    date: '04 ноября 2025',
    content: 'Дорогие школьники! Рады сообщить, что регистрация на олимпиаду "ЛингваМост" 2025-2026 уже открыта! Это ваша возможность проверить свои знания английского языка и получить льготы при поступлении в один из ведущих вузов страны. Не упустите шанс стать частью престижной олимпиады!'
  },
  {
    title: 'Новые материалы для подготовки',
    date: '15 октября 2025',
    content: 'Ждали вы или нет, но мы подготовили для вас новые обучающие материалы! Видеолекции охватывают все основные темы, которые встречаются на олимпиаде. Также добавлены примеры заданий от экспертов ДВФУ с подробными разборами и рекомендациями.'
  },
  {
    title: 'Итоги ЛингваМост 2024-2025',
    date: '20 мая 2025',
    content: 'Спасибо всем участникам за активное участие! Этот год был рекордным по количеству участников. Более 4500 школьников из 15 регионов Дальневосточного федерального округа приняли участие в олимпиаде. Поздравляем всех победителей и призеров!'
  }
];

const modal = document.getElementById('newsModal');
const modalClose = document.getElementById('modalClose');
const modalTitle = document.getElementById('modalTitle');
const modalDate = document.getElementById('modalDate');
const modalBody = document.getElementById('modalBody');

document.querySelectorAll('.news-read-more').forEach(button => {
  button.addEventListener('click', () => {
    const newsIndex = parseInt(button.getAttribute('data-news'));
    const news = newsData[newsIndex];
    
    modalTitle.textContent = news.title;
    modalDate.textContent = news.date;
    modalBody.textContent = news.content;
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  });
});
// Обработчик для закрытия модалов при клике вне окна
window.addEventListener('click', function(event) {
    const newsModals = document.querySelectorAll('.news-modal');
    newsModals.forEach(modal => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
});

// Закрытие модала при нажатии Escape
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        const newsModals = document.querySelectorAll('.news-modal');
        newsModals.forEach(modal => {
            modal.style.display = 'none';
        });
    }
});

modalClose.addEventListener('click', () => {
  modal.classList.remove('active');
  document.body.style.overflow = '';
});

modal.addEventListener('click', (e) => {
  if (e.target === modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.classList.contains('active')) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
  const scrolled = window.pageYOffset;
  const heroBackground = document.querySelector('.hero-background');
  
  if (heroBackground && scrolled < window.innerHeight) {
    heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`;
  }
});

// Active nav link on scroll
window.addEventListener('scroll', () => {
  const sections = document.querySelectorAll('.section, .hero');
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
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
});