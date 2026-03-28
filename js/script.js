/* 
    Sharma & Associates, CA - Interactivity & Logic
    Author: WebNova Solutions
*/

document.addEventListener('DOMContentLoaded', function() {
    
    // 1. Sticky Navbar & AOS initialization
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerOffset = 100;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });

                // Close mobile menu if open
                const navbarCollapse = document.getElementById('navbarNav');
                if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                    const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
                    if (bsCollapse) {
                        bsCollapse.hide();
                    }
                }
            }
        });
    });

    // 3. Counter Animation Logic
    const counters = document.querySelectorAll('.counter');
    const speed = 200;

    const runCounters = () => {
        counters.forEach(counter => {
            const updateCount = () => {
                const target = +counter.getAttribute('data-target');
                const count = +counter.innerText;
                const inc = target / speed;

                if (count < target) {
                    counter.innerText = Math.ceil(count + inc);
                    setTimeout(updateCount, 1);
                } else {
                    counter.innerText = target;
                }
            }
            updateCount();
        });
    }

    // 4. Tax Calculator Logic (Simplified Indian Tax Slabs)
    window.calculateTax = function() {
        const income = parseFloat(document.getElementById('annualIncome').value) || 0;
        const deductions = parseFloat(document.getElementById('deductions').value) || 0;
        const taxableIncome = Math.max(0, income - deductions);
        
        let tax = 0;
        
        // Simplified Logic: 0-2.5L: 0%, 2.5-5L: 5%, 5-10L: 20%, >10L: 30%
        if (taxableIncome > 1000000) {
            tax = (taxableIncome - 1000000) * 0.3 + 112500;
        } else if (taxableIncome > 500000) {
            tax = (taxableIncome - 500000) * 0.2 + 12500;
        } else if (taxableIncome > 250000) {
            tax = (taxableIncome - 250000) * 0.05;
        }

        document.getElementById('taxResult').classList.remove('d-none');
        document.getElementById('taxableIncome').innerText = '₹' + taxableIncome.toLocaleString('en-IN');
        document.getElementById('estimatedTax').innerText = '₹' + Math.round(tax).toLocaleString('en-IN');
    };

    // 5. Calendar Interactivity (UI Only)
    const days = document.querySelectorAll('.calendar-day');
    days.forEach(day => {
        day.addEventListener('click', () => {
            days.forEach(d => d.classList.remove('active'));
            day.classList.add('active');
        });
    });

    const slots = document.querySelectorAll('.time-slot');
    slots.forEach(slot => {
        slot.addEventListener('click', () => {
            slots.forEach(s => s.classList.remove('active'));
            slot.classList.add('active');
        });
    });

    // 6. Intersection Observer for Reveal Animations & Counters
    const observerOptions = {
        threshold: 0.2
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                if (entry.target.classList.contains('stats-section')) {
                    runCounters();
                }
                entry.target.classList.add('aos-animate');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const animateElements = document.querySelectorAll('[data-aos], .stats-section');
    animateElements.forEach(el => observer.observe(el));

    // 7. Form Handling
    const contactForm = document.querySelector('form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const btn = this.querySelector('button[type="submit"]');
            const originalText = btn.innerText;
            btn.disabled = true;
            btn.innerText = 'Sending Request...';
            
            setTimeout(() => {
                alert('Success! Your consultation request has been sent. Our team will contact you shortly.');
                this.reset();
                btn.disabled = false;
                btn.innerText = originalText;
            }, 1000);
        });
    }
});
