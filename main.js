// AcademicExchange - Main JavaScript File
// Handles all interactive functionality and animations

// Project data for demonstration
const projectsData = [
    {
        id: 1,
        title: "Machine Learning Sentiment Analysis Tool",
        category: "cs",
        price: 149,
        rating: 4.8,
        reviews: 23,
        image: "https://kimi-web-img.moonshot.cn/img/edrawcloudpublicus.s3.amazonaws.com/13266ffc7af292463b76631998979cd168efe48f.png",
        description: "Complete sentiment analysis system with natural language processing",
        author: "Dr. Sarah Chen",
        verified: true
    },
    {
        id: 2,
        title: "IoT Smart Home Automation System",
        category: "ee",
        price: 199,
        rating: 4.9,
        reviews: 31,
        image: "https://kimi-web-img.moonshot.cn/img/i2.wp.com/83784d916552afcdb2e69ac542e3733a349da752.png",
        description: "Complete IoT ecosystem for home automation",
        author: "Marcus Johnson",
        verified: true
    },
    {
        id: 3,
        title: "3D Printed Prosthetic Limb Design",
        category: "me",
        price: 249,
        rating: 4.7,
        reviews: 18,
        image: "https://kimi-web-img.moonshot.cn/img/cdn.cadcrowd.com/d3cda930482075a0e2631227c98744dd9bfa5f8f.jpg",
        description: "Advanced prosthetic design with CAD models and simulations",
        author: "Engineering Team Alpha",
        verified: true
    },
    {
        id: 4,
        title: "Market Analysis & Strategy Framework",
        category: "ba",
        price: 179,
        rating: 4.6,
        reviews: 15,
        image: "https://kimi-web-img.moonshot.cn/img/img.freepik.com/b603393df727aad7dbaabeae0cfa76f80702c882.jpg",
        description: "Comprehensive market research and strategic planning toolkit",
        author: "Business Analytics Pro",
        verified: true
    },
    {
        id: 5,
        title: "Blockchain Voting Application",
        category: "cs",
        price: 189,
        rating: 4.5,
        reviews: 27,
        image: "https://kimi-web-img.moonshot.cn/img/cms.boardmix.com/3f16b135e9c8d8c520e6b87fc0381b7285fa48b6.png",
        description: "Secure voting system using blockchain technology",
        author: "Crypto Developers",
        verified: true
    },
    {
        id: 6,
        title: "Autonomous Drone Navigation",
        category: "ee",
        price: 299,
        rating: 4.9,
        reviews: 12,
        image: "https://kimi-web-img.moonshot.cn/img/img.freepik.com/c883e21997042c69efc2831e8a27e278fc89439c.jpg",
        description: "AI-powered autonomous drone with obstacle avoidance",
        author: "Aerospace Innovations",
        verified: true
    },
    {
        id: 7,
        title: "Solar Panel Tracking System",
        category: "me",
        price: 169,
        rating: 4.4,
        reviews: 22,
        image: "https://kimi-web-img.moonshot.cn/img/sitecore.vargroup.com/48e4e9b3f616070fa0742ae7ef6ffbe66e868e86.png",
        description: "Dual-axis solar tracking system with efficiency optimization",
        author: "Green Energy Solutions",
        verified: true
    },
    {
        id: 8,
        title: "Financial Risk Assessment Model",
        category: "ba",
        price: 199,
        rating: 4.8,
        reviews: 19,
        image: "https://kimi-web-img.moonshot.cn/img/images.edrawmax.com/b457ad74cd8cee52412be4eecf7dcb2ad6e5e23c.jpg",
        description: "Quantitative risk analysis framework for investment portfolios",
        author: "Finance Analytics Corp",
        verified: true
    },
    {
        id: 9,
        title: "Computer Vision Object Detection",
        category: "cs",
        price: 219,
        rating: 4.7,
        reviews: 25,
        image: "https://kimi-web-img.moonshot.cn/img/cms.boardmix.com/491d8d783a76473e34670d3f6e5d53505f7226a8.png",
        description: "Real-time object detection using YOLO and TensorFlow",
        author: "AI Vision Labs",
        verified: true
    },
    {
        id: 10,
        title: "Wireless Sensor Network Agriculture",
        category: "ee",
        price: 159,
        rating: 4.3,
        reviews: 17,
        image: "https://kimi-web-img.moonshot.cn/img/i2.wp.com/a2de4193bc0caeaab67cc1c46ebc37fc89f920fd.png",
        description: "IoT-based precision agriculture monitoring system",
        author: "AgriTech Innovations",
        verified: true
    },
    {
        id: 11,
        title: "Automated Assembly Line Design",
        category: "me",
        price: 279,
        rating: 4.6,
        reviews: 14,
        image: "https://kimi-web-img.moonshot.cn/img/www.digitalengineering247.com/95b9d32e442f9455b4acebf5860d5f3ab39a8ee4.jpg",
        description: "Complete automated manufacturing system design",
        author: "Industrial Automation Co",
        verified: true
    },
    {
        id: 12,
        title: "Digital Marketing Analytics Dashboard",
        category: "ba",
        price: 139,
        rating: 4.5,
        reviews: 21,
        image: "https://kimi-web-img.moonshot.cn/img/images.clickittech.com/a262c750335823dd01bfa2f5764358e7018d7d3a.jpg",
        description: "Comprehensive marketing campaign analysis and optimization",
        author: "Marketing Tech Solutions",
        verified: true
    }
];

// Global variables
let currentProjects = [...projectsData];
let comparisonList = [];
let currentCategory = 'all';

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Initialize scroll animations
    initializeScrollAnimations();
    
    // Initialize particle system
    initializeParticles();
    
    // Initialize testimonials slider
    initializeTestimonialsSlider();
    
    // Initialize project grid
    renderProjects(currentProjects);
    
    // Initialize event listeners
    initializeEventListeners();
    
    // Initialize counter animations
    initializeCounters();
    
    // Initialize search functionality
    initializeSearch();
    
    console.log('AcademicExchange initialized successfully');
}

// Scroll animations
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Observe all fade-in elements
    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });
}

// Particle system using p5.js
function initializeParticles() {
    const container = document.getElementById('particles-container');
    if (!container) return;
    
    // Create canvas for particles
    const canvas = document.createElement('canvas');
    canvas.width = container.offsetWidth;
    canvas.height = container.offsetHeight;
    canvas.style.position = 'absolute';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.pointerEvents = 'none';
    container.appendChild(canvas);
    
    const ctx = canvas.getContext('2d');
    const particles = [];
    
    // Create particles
    for (let i = 0; i < 50; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 0.5,
            vy: (Math.random() - 0.5) * 0.5,
            size: Math.random() * 3 + 1,
            opacity: Math.random() * 0.3 + 0.1
        });
    }
    
    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(particle => {
            particle.x += particle.vx;
            particle.y += particle.vy;
            
            // Wrap around edges
            if (particle.x < 0) particle.x = canvas.width;
            if (particle.x > canvas.width) particle.x = 0;
            if (particle.y < 0) particle.y = canvas.height;
            if (particle.y > canvas.height) particle.y = 0;
            
            // Draw particle
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(125, 132, 113, ${particle.opacity})`;
            ctx.fill();
        });
        
        requestAnimationFrame(animateParticles);
    }
    
    animateParticles();
}

// Testimonials slider
function initializeTestimonialsSlider() {
    const slider = document.getElementById('testimonials-slider');
    if (!slider) return;
    
    new Splide(slider, {
        type: 'loop',
        perPage: 1,
        perMove: 1,
        autoplay: true,
        interval: 5000,
        pauseOnHover: true,
        arrows: false,
        pagination: true,
        breakpoints: {
            768: {
                perPage: 1
            }
        }
    }).mount();
}

// Counter animations
function initializeCounters() {
    const counters = document.querySelectorAll('.stats-counter');
    
    const animateCounter = (counter) => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.floor(current).toLocaleString();
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target.toLocaleString();
            }
        };
        
        updateCounter();
    };
    
    // Animate counters when they come into view
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
}

// Event listeners
function initializeEventListeners() {
    // Filter chips
    document.querySelectorAll('.filter-chip').forEach(chip => {
        chip.addEventListener('click', function() {
            // Remove active class from all chips
            document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
            // Add active class to clicked chip
            this.classList.add('active');
            
            // Filter projects
            const category = this.getAttribute('data-category');
            filterProjects(category);
        });
    });
    
    // Search input
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const query = this.value.toLowerCase();
            searchProjects(query);
        });
    }
    
    // Smooth scrolling for navigation links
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
}

// Search functionality
function initializeSearch() {
    const searchInput = document.getElementById('search-input');
    if (!searchInput) return;
    
    let searchTimeout;
    
    searchInput.addEventListener('input', function() {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            const query = this.value.toLowerCase().trim();
            if (query) {
                searchProjects(query);
            } else {
                renderProjects(currentProjects);
            }
        }, 300);
    });
}

function performSearch() {
    const searchInput = document.getElementById('search-input');
    const query = searchInput.value.toLowerCase().trim();
    if (query) {
        searchProjects(query);
    }
}

function searchProjects(query) {
    const filteredProjects = projectsData.filter(project => 
        project.title.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.category.toLowerCase().includes(query) ||
        project.author.toLowerCase().includes(query)
    );
    
    renderProjects(filteredProjects);
}

// Project filtering
function filterProjects(category) {
    currentCategory = category;
    
    if (category === 'all') {
        currentProjects = [...projectsData];
    } else {
        currentProjects = projectsData.filter(project => project.category === category);
    }
    
    renderProjects(currentProjects);
}

// Render projects grid
function renderProjects(projects) {
    const grid = document.getElementById('projects-grid');
    if (!grid) return;
    
    grid.innerHTML = '';
    
    projects.forEach((project, index) => {
        const card = createProjectCard(project, index);
        grid.appendChild(card);
    });
    
    // Animate cards entrance
    anime({
        targets: '.project-card',
        opacity: [0, 1],
        translateY: [20, 0],
        delay: anime.stagger(100),
        duration: 600,
        easing: 'easeOutQuart'
    });
}

// Create project card
function createProjectCard(project, index) {
    const card = document.createElement('div');
    card.className = `project-card fade-in stagger-delay-${(index % 4) + 1}`;
    card.style.opacity = '0';
    
    const badgeClass = `${project.category}-badge`;
    const categoryName = getCategoryName(project.category);
    
    card.innerHTML = `
        <div class="relative overflow-hidden">
            <img src="${project.image}" alt="${project.title}" class="w-full h-48 object-cover">
            <div class="absolute top-4 left-4">
                <span class="discipline-badge ${badgeClass}">${categoryName}</span>
            </div>
            <div class="absolute top-4 right-4">
                <button class="bg-white/80 backdrop-blur-sm p-2 rounded-full hover:bg-white transition-colors" onclick="toggleFavorite(${project.id})">
                    <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                    </svg>
                </button>
            </div>
        </div>
        <div class="p-6">
            <h3 class="text-lg font-semibold mb-2 line-clamp-2" style="color: var(--deep-charcoal);">${project.title}</h3>
            <p class="text-gray-600 text-sm mb-4 line-clamp-2">${project.description}</p>
            
            <div class="flex items-center justify-between mb-4">
                <div class="flex items-center space-x-2">
                    <div class="rating-stars text-sm">${generateStars(project.rating)}</div>
                    <span class="text-gray-500 text-sm">(${project.reviews})</span>
                </div>
                <div class="price-tag">$${project.price}</div>
            </div>
            
            <div class="flex items-center justify-between mb-4">
                <div class="flex items-center space-x-2">
                    <div class="w-6 h-6 bg-gray-300 rounded-full"></div>
                    <span class="text-sm text-gray-600">${project.author}</span>
                    ${project.verified ? '<svg class="w-4 h-4 text-blue-500" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path></svg>' : ''}
                </div>
            </div>
            
            <div class="flex space-x-2">
                <button class="btn-primary flex-1" onclick="viewProject(${project.id})">View Details</button>
                <button class="btn-secondary" onclick="addToComparison(${project.id})">Compare</button>
            </div>
        </div>
    `;
    
    return card;
}

// Helper functions
function getCategoryName(category) {
    const names = {
        'cs': 'Computer Science',
        'ee': 'Electronic Engineering',
        'me': 'Mechanical Engineering',
        'ba': 'Business'
    };
    return names[category] || 'Unknown';
}

function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let stars = '★'.repeat(fullStars);
    if (hasHalfStar) stars += '☆';
    return stars;
}

// Project actions
function viewProject(projectId) {
    // In a real application, this would navigate to the project detail page
    console.log(`Viewing project ${projectId}`);
    
    // Show loading animation
    const button = event.target;
    const originalText = button.textContent;
    button.textContent = 'Loading...';
    button.disabled = true;
    
    setTimeout(() => {
        button.textContent = originalText;
        button.disabled = false;
        
        // Simulate navigation
        alert(`Opening project details for project ${projectId}. In a real application, this would navigate to the project detail page.`);
    }, 1000);
}

function toggleFavorite(projectId) {
    console.log(`Toggling favorite for project ${projectId}`);
    
    // Animate heart icon
    const button = event.target.closest('button');
    const icon = button.querySelector('svg');
    
    anime({
        targets: icon,
        scale: [1, 1.3, 1],
        duration: 300,
        easing: 'easeOutElastic(1, .8)'
    });
    
    // Toggle favorite state (in real app, would update backend)
    button.classList.toggle('favorited');
    if (button.classList.contains('favorited')) {
        icon.setAttribute('fill', 'currentColor');
        icon.style.color = '#ef4444';
    } else {
        icon.setAttribute('fill', 'none');
        icon.style.color = '';
    }
}

function addToComparison(projectId) {
    const project = projectsData.find(p => p.id === projectId);
    if (!project) return;
    
    // Check if already in comparison
    if (comparisonList.find(p => p.id === projectId)) {
        alert('Project already in comparison list');
        return;
    }
    
    // Add to comparison (max 3 items)
    if (comparisonList.length >= 3) {
        alert('Maximum 3 projects can be compared at once');
        return;
    }
    
    comparisonList.push(project);
    updateComparisonPanel();
    
    // Show success animation
    const button = event.target;
    const originalText = button.textContent;
    button.textContent = 'Added!';
    button.style.background = '#10b981';
    
    setTimeout(() => {
        button.textContent = originalText;
        button.style.background = '';
    }, 1500);
}

function updateComparisonPanel() {
    const panel = document.getElementById('comparison-panel');
    const itemsContainer = document.getElementById('comparison-items');
    
    if (comparisonList.length === 0) {
        panel.classList.remove('visible');
        return;
    }
    
    panel.classList.add('visible');
    
    itemsContainer.innerHTML = comparisonList.map(project => `
        <div class="flex items-center justify-between py-2 border-b border-gray-200 last:border-b-0">
            <span class="text-sm font-medium">${project.title.substring(0, 20)}...</span>
            <button onclick="removeFromComparison(${project.id})" class="text-red-500 hover:text-red-700 text-sm">Remove</button>
        </div>
    `).join('');
}

function removeFromComparison(projectId) {
    comparisonList = comparisonList.filter(p => p.id !== projectId);
    updateComparisonPanel();
}

function clearComparison() {
    comparisonList = [];
    updateComparisonPanel();
}

function openComparison() {
    if (comparisonList.length < 2) {
        alert('Please add at least 2 projects to compare');
        return;
    }
    
    // In a real application, this would open a comparison modal/page
    console.log('Opening comparison for:', comparisonList);
    alert(`Opening comparison for ${comparisonList.length} projects. In a real application, this would show a detailed comparison view.`);
}

function loadMoreProjects() {
    // In a real application, this would load more projects from the server
    console.log('Loading more projects...');
    
    const button = event.target;
    const originalText = button.textContent;
    button.textContent = 'Loading...';
    button.disabled = true;
    
    setTimeout(() => {
        button.textContent = originalText;
        button.disabled = false;
        
        // Simulate loading more projects
        alert('More projects loaded! In a real application, this would fetch additional projects from the server.');
    }, 1500);
}

// Smooth scrolling and navigation
function smoothScrollTo(element) {
    element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

// Utility functions
function formatPrice(price) {
    return `$${price.toFixed(2)}`;
}

function formatRating(rating) {
    return rating.toFixed(1);
}

// Error handling
window.addEventListener('error', function(e) {
    console.error('JavaScript error:', e.error);
});

// Performance monitoring
window.addEventListener('load', function() {
    console.log('Page loaded in', performance.now(), 'ms');
});

// Export functions for global access
window.AcademicExchange = {
    viewProject,
    toggleFavorite,
    addToComparison,
    removeFromComparison,
    clearComparison,
    openComparison,
    loadMoreProjects,
    performSearch,
    filterProjects
};

console.log('AcademicExchange main.js loaded successfully');