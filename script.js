// ============================================
// MAIN PORTFOLIO SCRIPT
// ============================================

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initLoader();
    initTypingAnimation();
    initFloatingSkills();
    initDynamicBackground();
    initNavigation();
    initProjects();
    initOrbitalSkills(); // NEW: Replaces initSkills()
    initEducationTimeline();
    initContactForm();
    initModal();
    initBackToTop();
    initCurrentYear();
    
    // Initialize scroll animations
    initScrollAnimations();
});

// ============================================
// UPDATED LOADING SCREEN
// ============================================
function initLoader() {
    const loadingScreen = document.getElementById('loading-screen');
    
    // Create loader particles dynamically
    const particlesContainer = document.querySelector('.loader-orb-particles');
    
    // Create 8 particles for the loader
    for (let i = 0; i < 8; i++) {
        const particle = document.createElement('div');
        particle.className = 'loader-particle';
        particlesContainer.appendChild(particle);
    }
    
    // Simulate loading for demonstration
    setTimeout(() => {
        loadingScreen.style.opacity = '0';
        loadingScreen.style.visibility = 'hidden';
        
        // Remove from DOM after fade out
        setTimeout(() => {
            loadingScreen.remove();
        }, 800);
    }, 2000);
}

// ============================================
// TYPING ANIMATION
// ============================================
function initTypingAnimation() {
    const dynamicText = document.getElementById('dynamic-text');
    const roles = ['Frontend Developer', 'UI/UX Designer', 'Web Designer', 'JavaScript Expert'];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;
    
    function typeEffect() {
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            // Deleting text
            dynamicText.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50;
        } else {
            // Typing text
            dynamicText.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100;
        }
        
        // Check if word is complete
        if (!isDeleting && charIndex === currentRole.length) {
            // Pause at end of word
            isDeleting = true;
            typingSpeed = 1500;
        } else if (isDeleting && charIndex === 0) {
            // Move to next word
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typingSpeed = 500;
        }
        
        setTimeout(typeEffect, typingSpeed);
    }
    
    // Start typing animation after a brief delay
    setTimeout(typeEffect, 1000);
}

// ============================================
// FLOATING SKILLS AROUND PROFILE
// ============================================
function initFloatingSkills() {
    const floatingSkills = document.querySelectorAll('.floating-skill');
    
    // Add hover effect to floating skills
    floatingSkills.forEach(skill => {
        skill.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.2)';
            this.style.boxShadow = '0 10px 25px rgba(108, 99, 255, 0.4)';
            this.style.zIndex = '20';
        });
        
        skill.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
            this.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
            this.style.zIndex = '10';
        });
        
        // Add click effect
        skill.addEventListener('click', function() {
            const skillName = this.getAttribute('data-skill');
            alert(`You clicked on ${skillName}!`);
        });
    });
}

// ============================================
// ENHANCED DYNAMIC CRYSTAL BACKGROUND
// ============================================
function initDynamicBackground() {
    const crystals = document.querySelectorAll('.crystal');
    
    // Randomize animation duration for each crystal
    crystals.forEach(crystal => {
        const randomDuration = 20 + Math.random() * 20;
        crystal.style.animationDuration = `${randomDuration}s`;
        
        // Add dynamic color changes
        setInterval(() => {
            const hue = Math.floor(Math.random() * 60) + 230; // Purple/blue range
            const saturation = Math.floor(Math.random() * 20) + 10;
            const lightness = Math.floor(Math.random() * 10) + 5;
            crystal.style.backgroundColor = `hsla(${hue}, ${saturation}%, ${lightness}%, 0.1)`;
            
            // Randomly change size
            const randomScale = 0.8 + Math.random() * 0.4;
            crystal.style.transform = `scale(${randomScale})`;
        }, 8000);
    });
}

// ============================================
// NAVIGATION
// ============================================
function initNavigation() {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    // Toggle mobile navigation
    navToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        
        // Animate hamburger to X
        const spans = this.querySelectorAll('span');
        if (navMenu.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });
    
    // Close mobile menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            const spans = navToggle.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        });
    });
    
    // Change navbar style on scroll
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.style.backgroundColor = 'rgba(15, 15, 30, 0.9)';
            navbar.style.backdropFilter = 'blur(10px)';
            navbar.style.padding = '15px 0';
        } else {
            navbar.style.backgroundColor = 'transparent';
            navbar.style.backdropFilter = 'blur(0)';
            navbar.style.padding = '20px 0';
        }
    });
}

// ============================================
// PROJECTS SECTION
// ============================================
function initProjects() {
    const projectsGrid = document.querySelector('.projects-grid');
    
    // Sample project data
    const projects = [
        {
            title: "E-Commerce Dashboard",
            description: "A modern admin dashboard for e-commerce analytics with interactive charts and data visualization.",
            tech: ["HTML", "CSS", "JavaScript", "Chart.js"],
            icon: "fas fa-shopping-cart",
            liveLink: "#",
            githubLink: "#"
        },
        {
            title: "Travel Blog Platform",
            description: "A responsive travel blog with image galleries, user authentication, and comment system.",
            tech: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
            icon: "fas fa-globe-americas",
            liveLink: "#",
            githubLink: "#"
        },
        {
            title: "Fitness Tracker App",
            description: "A progressive web app for tracking workouts, nutrition, and fitness goals.",
            tech: ["HTML", "CSS", "JavaScript", "PWA", "LocalStorage"],
            icon: "fas fa-dumbbell",
            liveLink: "#",
            githubLink: "#"
        },
        {
            title: "Real Estate Website",
            description: "A modern real estate listing website with property filters, map integration, and contact forms.",
            tech: ["HTML", "CSS", "JavaScript", "Google Maps API"],
            icon: "fas fa-home",
            liveLink: "#",
            githubLink: "#"
        },
        {
            title: "Music Streaming UI",
            description: "A sleek user interface for a music streaming service with playlist management and audio controls.",
            tech: ["HTML", "CSS", "JavaScript", "Web Audio API"],
            icon: "fas fa-music",
            liveLink: "#",
            githubLink: "#"
        },
        {
            title: "Task Management System",
            description: "A kanban-style task management system with drag-and-drop functionality and team collaboration.",
            tech: ["HTML", "CSS", "JavaScript", "Drag & Drop API"],
            icon: "fas fa-tasks",
            liveLink: "#",
            githubLink: "#"
        }
    ];
    
    // Generate project cards
    projects.forEach(project => {
        const projectCard = document.createElement('div');
        projectCard.className = 'glass-card project-card';
        
        projectCard.innerHTML = `
            <div class="project-image">
                <i class="${project.icon}"></i>
            </div>
            <div class="project-content">
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <div class="project-tech">
                    ${project.tech.map(tech => `<span>${tech}</span>`).join('')}
                </div>
                <div class="project-buttons">
                    <a href="${project.liveLink}" target="_blank" class="btn btn-primary">View Project</a>
                    <a href="${project.githubLink}" target="_blank" class="btn btn-secondary">Details</a>
                </div>
            </div>
        `;
        
        projectsGrid.appendChild(projectCard);
    });
}

// ============================================
// UPDATED SKILLS SECTION - ORBITING SKILLS
// ============================================
function initOrbitalSkills() {
    const orbitalContainer = document.getElementById('orbital-skills-container');
    const skillSearch = document.getElementById('skill-search');
    const animatedOrb = document.getElementById('animated-orb');
    
    // Sample skills data
    const skills = [
        { name: "HTML5", icon: "fab fa-html5", color: "#E34F26" },
        { name: "CSS3", icon: "fab fa-css3-alt", color: "#1572B6" },
        { name: "JavaScript", icon: "fab fa-js", color: "#F7DF1E" },
        { name: "React", icon: "fab fa-react", color: "#61DAFB" },
        { name: "PHP", icon: "fab fa-php", color: "#777BB4" },
        { name: "Python", icon: "fab fa-python", color: "#3776AB" },
        { name: "Java", icon: "fab fa-java", color: "#007396" },
        { name: "MySQL", icon: "fas fa-database", color: "#4479A1" },
        { name: "Git", icon: "fab fa-git-alt", color: "#F05032" },
        { name: "Node.js", icon: "fab fa-node-js", color: "#339933" },
        { name: "Sass", icon: "fab fa-sass", color: "#CC6699" },
        { name: "Figma", icon: "fab fa-figma", color: "#F24E1E" },
        { name: "WordPress", icon: "fab fa-wordpress", color: "#21759B" },
        { name: "Bootstrap", icon: "fab fa-bootstrap", color: "#7952B3" },
        { name: "TypeScript", icon: "fab fa-js-square", color: "#3178C6" }
    ];
    
    // Display all skills initially
    displayOrbitalSkills(skills);
    
    // Filter skills on search input
    skillSearch.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        const filteredSkills = skills.filter(skill => 
            skill.name.toLowerCase().includes(searchTerm)
        );
        displayOrbitalSkills(filteredSkills);
        
        // Animate orb when searching
        if (searchTerm.length > 0) {
            animatedOrb.style.animationDuration = '3s';
            animatedOrb.style.filter = 'brightness(1.2)';
            
            // Make orb pulse faster
            const orbGlow = document.querySelector('.orb-glow');
            orbGlow.style.animationDuration = '1s';
        } else {
            animatedOrb.style.animationDuration = '8s';
            animatedOrb.style.filter = 'brightness(1)';
            
            const orbGlow = document.querySelector('.orb-glow');
            orbGlow.style.animationDuration = '4s';
        }
    });
    
    // Animate orb color and shape
    let colorIndex = 0;
    const colors = [
        'linear-gradient(135deg, #6C63FF, #FF6584)',
        'linear-gradient(135deg, #36D1DC, #5D26C1)',
        'linear-gradient(135deg, #FF6584, #FFB347)',
        'linear-gradient(135deg, #6C63FF, #36D1DC)'
    ];
    
    setInterval(() => {
        animatedOrb.style.background = colors[colorIndex];
        colorIndex = (colorIndex + 1) % colors.length;
    }, 8000);
    
    function displayOrbitalSkills(skillsArray) {
        orbitalContainer.innerHTML = '';
        
        // Limit to 8 skills for orbital display
        const displaySkills = skillsArray.slice(0, 8);
        
        displaySkills.forEach((skill, index) => {
            const orbitalSkill = document.createElement('div');
            orbitalSkill.className = 'orbital-skill';
            orbitalSkill.style.color = skill.color;
            orbitalSkill.innerHTML = `
                <i class="${skill.icon}"></i>
                <div class="orbital-skill-label">${skill.name}</div>
            `;
            
            // Calculate orbital position
            const angle = (index / displaySkills.length) * 2 * Math.PI;
            const radius = 160;
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;
            
            // Set initial position
            orbitalSkill.style.left = `calc(50% + ${x}px)`;
            orbitalSkill.style.top = `calc(50% + ${y}px)`;
            orbitalSkill.style.transform = `translate(-50%, -50%)`;
            
            // Add click event
            orbitalSkill.addEventListener('click', function(e) {
                e.stopPropagation();
                alert(`Skill: ${skill.name}\n\nThis is one of my core competencies. I have extensive experience using ${skill.name} in various projects.`);
            });
            
            orbitalContainer.appendChild(orbitalSkill);
        });
        
        // Update animation delays based on number of skills
        const orbitalSkills = orbitalContainer.querySelectorAll('.orbital-skill');
        orbitalSkills.forEach((skill, index) => {
            skill.style.animationDelay = `${index * 0.2}s`;
        });
    }
}

// ============================================
// EDUCATION TIMELINE
// ============================================
function initEducationTimeline() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    // Add animation on scroll
    const observerOptions = {
        threshold: 0.3,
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
    
    timelineItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(item);
    });
}

// ============================================
// CONTACT FORM
// ============================================
function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Reset previous error states
        resetErrors();
        
        // Validate form
        let isValid = true;
        
        // Name validation
        if (nameInput.value.trim() === '') {
            showError('name-error', 'Please enter your name');
            nameInput.style.borderColor = '#FF6584';
            isValid = false;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailInput.value)) {
            showError('email-error', 'Please enter a valid email address');
            emailInput.style.borderColor = '#FF6584';
            isValid = false;
        }
        
        // Message validation
        if (messageInput.value.trim() === '') {
            showError('message-error', 'Please enter your message');
            messageInput.style.borderColor = '#FF6584';
            isValid = false;
        }
        
        if (isValid) {
            // Format WhatsApp message
            const phoneNumber = "1234567890"; // Replace with actual phone number
            const message = `Hello, my name is ${nameInput.value}. I would like to discuss a potential project. My email is ${emailInput.value}. Message: ${messageInput.value}`;
            const encodedMessage = encodeURIComponent(message);
            const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
            
            // Open WhatsApp in new tab
            window.open(whatsappURL, '_blank');
            
            // Show success message
            alert('Thank you! WhatsApp is opening with your pre-filled message. If it doesn\'t open automatically, please check your pop-up settings.');
            
            // Reset form
            contactForm.reset();
        }
    });
    
    // Remove error state on input
    [nameInput, emailInput, messageInput].forEach(input => {
        input.addEventListener('input', function() {
            this.style.borderColor = '';
            const errorId = this.id + '-error';
            document.getElementById(errorId).textContent = '';
        });
    });
    
    function showError(elementId, message) {
        const errorElement = document.getElementById(elementId);
        errorElement.textContent = message;
    }
    
    function resetErrors() {
        const errorMessages = document.querySelectorAll('.error-message');
        errorMessages.forEach(error => {
            error.textContent = '';
        });
        
        const formInputs = document.querySelectorAll('.form-group input, .form-group textarea');
        formInputs.forEach(input => {
            input.style.borderColor = '';
        });
    }
}

// ============================================
// MODAL FOR CERTIFICATES
// ============================================
function initModal() {
    const modal = document.getElementById('certificate-modal');
    const modalClose = document.getElementById('modal-close');
    const viewCertificateBtns = document.querySelectorAll('.view-certificate');
    const certificateTitle = document.getElementById('certificate-title');
    const downloadCertificateBtn = document.getElementById('download-certificate');
    
    // Certificate data
    const certificates = {
        'google-ux': {
            title: 'Google UX Design Professional Certificate',
            downloadLink: '#'
        },
        'frontend-dev': {
            title: 'Frontend Developer Certification',
            downloadLink: '#'
        },
        'js-algorithms': {
            title: 'JavaScript Algorithms & Data Structures',
            downloadLink: '#'
        },
        'responsive-design': {
            title: 'Responsive Web Design Certification',
            downloadLink: '#'
        }
    };
    
    // Open modal when clicking view certificate button
    viewCertificateBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const certificateId = this.getAttribute('data-certificate');
            const certificate = certificates[certificateId];
            
            if (certificate) {
                certificateTitle.textContent = certificate.title;
                downloadCertificateBtn.href = certificate.downloadLink;
                modal.classList.add('active');
                document.body.style.overflow = 'hidden'; // Prevent scrolling
            }
        });
    });
    
    // Close modal
    modalClose.addEventListener('click', function() {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
    
    // Close modal when clicking outside
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
}

// ============================================
// BACK TO TOP BUTTON
// ============================================
function initBackToTop() {
    const backToTopBtn = document.getElementById('back-to-top');
    
    // Show/hide button based on scroll position
    window.addEventListener('scroll', function() {
        if (window.scrollY > 500) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });
    
    // Scroll to top when clicked
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ============================================
// CURRENT YEAR IN FOOTER
// ============================================
function initCurrentYear() {
    const currentYearElement = document.getElementById('current-year');
    const currentYear = new Date().getFullYear();
    currentYearElement.textContent = currentYear;
}

// ============================================
// SCROLL ANIMATIONS
// ============================================
function initScrollAnimations() {
    // Animate elements when they come into view
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.glass-card, .section-title, .section-subtitle, .feature');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.2;
            
            if (elementPosition < screenPosition) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };
    
    // Set initial state for animatable elements
    const animatableElements = document.querySelectorAll('.glass-card, .section-title, .section-subtitle, .feature');
    animatableElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    // Run on load and scroll
    window.addEventListener('load', animateOnScroll);
    window.addEventListener('scroll', animateOnScroll);
}

// ============================================
// ADDITIONAL MICRO-INTERACTIONS
// ============================================
// Add ripple effect to buttons
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('btn') || e.target.closest('.btn')) {
        const btn = e.target.classList.contains('btn') ? e.target : e.target.closest('.btn');
        const ripple = document.createElement('span');
        const rect = btn.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        btn.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    }
});

// Add CSS for ripple effect
const style = document.createElement('style');
style.textContent = `
    .btn {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background-color: rgba(255, 255, 255, 0.7);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);