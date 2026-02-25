
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. DYNAMIC NAVBAR SCROLL EFFECT
    // Adds a shadow and changes navbar height when user scrolls
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('shadow-lg', 'py-2');
            navbar.classList.remove('py-3');
        } else {
            navbar.classList.remove('shadow-lg', 'py-2');
            navbar.classList.add('py-3');
        }
    });

    // 2. STATS COUNTER ANIMATION
    // Counts up numbers (e.g., 15,000+ patients) when they become visible
    const statsSection = document.querySelector('#stats');
    const counters = document.querySelectorAll('.counter');
    let animated = false; // Prevents re-animating

    const animateStats = () => {
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const increment = target / 100; // Adjust speed here

            const updateCount = () => {
                const count = +counter.innerText;
                if (count < target) {
                    counter.innerText = Math.ceil(count + increment);
                    setTimeout(updateCount, 20);
                } else {
                    counter.innerText = target.toLocaleString() + "+";
                }
            };
            updateCount();
        });
    };

    // Intersection Observer to trigger counter when visible
    const statsObserver = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && !animated) {
            animateStats();
            animated = true;
        }
    }, { threshold: 0.5 });

    if (statsSection) statsObserver.observe(statsSection);


    // 3. APPOINTMENT FORM VALIDATION & LOGIC
    const appointmentForm = document.getElementById('appointmentForm');
    
    if (appointmentForm) {
        appointmentForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Get form values
            const name = this.querySelector('input[type="text"]').value;
            const email = this.querySelector('input[type="email"]').value;
            const dept = this.querySelector('select').value;
            const submitBtn = this.querySelector('button');

            // Basic Professional Validation
            if (dept === "Select Department") {
                alert("Please select a medical department.");
                return;
            }

            // Visual Feedback: Show Loading State
            const originalText = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = `<span class="spinner-border spinner-border-sm"></span> Processing...`;

            // Simulate Server Request (2 seconds)
            setTimeout(() => {
                submitBtn.innerHTML = `✓ Request Sent`;
                submitBtn.classList.replace('btn-primary', 'btn-success');

                // Success message
                alert(`Thank you, ${name}! Your request for ${dept} has been received. Our team will contact you at ${email} within 2 hours.`);
                
                // Reset form
                this.reset();
                setTimeout(() => {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalText;
                    submitBtn.classList.replace('btn-success', 'btn-primary');
                }, 3000);
            }, 2000);
        });
    }

    // 4. SMOOTH SCROLLING FOR NAV LINKS
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 70, // Offset for fixed navbar
                    behavior: 'smooth'
                });
            }
        });
    });

    // 5. CURRENT HOSPITAL STATUS (OPEN/EMERGENCY)
    // Checks the actual time and displays if the hospital is in regular hours
    const checkHospitalStatus = () => {
        const hour = new Date().getHours();
        const statusElement = document.createElement('div');
        statusElement.className = "text-center py-2 bg-light small fw-bold";
        
        if (hour >= 8 && hour < 20) {
            statusElement.innerHTML = `<span class="text-success">●</span> Hospital is currently Open for Appointments`;
        } else {
            statusElement.innerHTML = `<span class="text-danger">●</span> Emergency Services Only (After Hours)`;
        }
        
        const header = document.querySelector('nav');
        header.prepend(statusElement);
    };
    checkHospitalStatus();

});
const readMoreBtn = document.getElementById('readMoreBtn');
const extraText = document.getElementById('about-extra-text');

if (readMoreBtn && extraText) {
    extraText.addEventListener('show.bs.collapse', function () {
        readMoreBtn.innerHTML = 'Show Less <i class="fas fa-chevron-up ms-1"></i>';
    });

    extraText.addEventListener('hide.bs.collapse', function () {
        readMoreBtn.innerHTML = 'Read Our Full Story <i class="fas fa-chevron-down ms-1"></i>';
    });
}

// Optional: Scroll Reveal for the About Image
const observerOptions = {
    threshold: 0.2
};

const aboutObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate__animated', 'animate__fadeInLeft');
            aboutObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

const aboutImage = document.querySelector('#about img');
if (aboutImage) aboutObserver.observe(aboutImage);