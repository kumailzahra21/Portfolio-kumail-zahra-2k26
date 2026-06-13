// Interactive UI Mechanics & State Handlers 
document.addEventListener('DOMContentLoaded', () => {

    // Dynamic Cursor Glow Tracking Core
    const cursorGlow = document.querySelector('.cursor-glow');
    document.addEventListener('mousemove', (e) => {
        cursorGlow.style.left = `${e.clientX}px`;
        cursorGlow.style.top = `${e.clientY}px`;
    });

    // Mobile Navbar Structural Toggle Links
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.querySelector('.nav-links');

    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
            if (navLinks.style.display === 'flex') {
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '80px';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.background = 'rgba(9, 5, 20, 0.95)';
                navLinks.style.padding = '20px';
                navLinks.style.gap = '16px';
                navLinks.style.borderBottom = '1px solid rgba(168, 85, 247, 0.2)';
            }
        });
    }

    // Scroll Spying Navigation Matrix State Control
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - 120)) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href').includes(current)) {
                item.classList.add('active');
            }
        });
    });
});

// Secure Form Dispatch Simulation
function handleFormSubmit() {
    const nameNode = document.getElementById('name').value;
    alert(`System Notification: Communication uplink initialized successfully! Thank you ${nameNode}. Kumail Zahra will access your tech message via secure terminal shortly.`);
    document.getElementById('portfolioForm').reset();
}