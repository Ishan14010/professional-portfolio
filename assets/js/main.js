document.addEventListener('DOMContentLoaded', function() {
    
    // --- 1. Smooth Scroll for Navigation ---
    document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // --- 2. Typing Effect Implementation ---
    const typingElement = document.getElementById('typing-text');
    const words = [
        "Full-Stack Software Developer.",
        "Python & C# Enthusiast.",
        "Database Optimization Specialist.",
        "Building Innovative Solutions."
    ];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    
    function typeWriter() {
        const currentWord = words[wordIndex];
        let displayText = currentWord.substring(0, charIndex);

        typingElement.textContent = displayText;
        
        let typingSpeed = 150; 

        if (isDeleting) {
            typingSpeed /= 2; 
        }

        if (!isDeleting && charIndex === currentWord.length) {
            typingSpeed = 1500;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typingSpeed = 500;
        }
        
        if (isDeleting) {
            charIndex--;
        } else {
            charIndex++;
        }

        if (typingElement) {
            setTimeout(typeWriter, typingSpeed);
        }
    }
    
    if (typingElement) {
        typeWriter();
    }

    // --- 3. Graphical Skill Bar Animation Logic (Scroll-based) ---
    const skillsSection = document.getElementById('skills');
    let skillsAnimated = false;

    function animateSkillBars() {
        const skillBars = document.querySelectorAll('.skill-bar');
        
        skillBars.forEach(bar => {
            const level = bar.getAttribute('data-level'); // e.g., "90"
            const progressElement = bar.querySelector('.bar-progress');
            
            // This is the FIX: Directly setting the width style on the element
            // triggers the CSS 'transition: width 1.5s ease-out;'
            if (progressElement) {
                progressElement.style.width = level + '%';
            }
        });
    }

    // Intersection Observer to trigger animation when section is visible
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && entry.target.id === 'skills' && !skillsAnimated) {
                animateSkillBars();
                skillsAnimated = true; // Prevents re-animation
                observer.unobserve(entry.target);
            }
        });
    }, {
        root: null,
        threshold: 0.5 // Trigger when 50% of the section is visible
    });

    if (skillsSection) {
        observer.observe(skillsSection);
    }

    // --- 4. Contact Form Submission Logic (Unchanged) ---
    const contactForm = document.getElementById('contact-form');
    const statusMessage = document.getElementById('contact-status');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            statusMessage.textContent = 'Sending message...';
            statusMessage.style.color = '#00bcd4';

            setTimeout(() => {
                statusMessage.textContent = 'Message sent successfully! I will be in touch shortly.';
                statusMessage.style.color = 'var(--primary-color)';
                contactForm.reset();
            }, 1500); 
        });
    }

    // --- 5. Particle Background Initialization (Requires the external script) ---
    // Make sure the script tag for particles.min.js is in your HTML <head> or before this script.
    if (typeof particlesJS !== 'undefined') {
        particlesJS('particles-js', {
            "particles": {
                "number": {
                    "value": 80,
                    "density": {
                        "enable": true,
                        "value_area": 800
                    }
                },
                "color": {
                    "value": "#00bcd4" // Matches primary color
                },
                "shape": {
                    "type": "circle",
                    "stroke": {
                        "width": 0,
                        "color": "#000000"
                    }
                },
                "opacity": {
                    "value": 0.5,
                    "random": false,
                    "anim": {
                        "enable": false
                    }
                },
                "size": {
                    "value": 3,
                    "random": true,
                    "anim": {
                        "enable": false
                    }
                },
                "line_linked": {
                    "enable": true,
                    "distance": 150,
                    "color": "#00bcd4", 
                    "opacity": 0.4,
                    "width": 1
                },
                "move": {
                    "enable": true,
                    "speed": 2,
                    "direction": "none",
                    "random": false,
                    "straight": false,
                    "out_mode": "out",
                    "bounce": false,
                    "attract": {
                        "enable": false,
                        "rotateX": 600,
                        "rotateY": 1200
                    }
                }
            },
            "interactivity": {
                "detect_on": "canvas",
                "events": {
                    "onhover": {
                        "enable": true,
                        "mode": "repulse"
                    },
                    "onclick": {
                        "enable": true,
                        "mode": "push"
                    },
                    "resize": true
                }
            },
            "retina_detect": true
        });
    }
});