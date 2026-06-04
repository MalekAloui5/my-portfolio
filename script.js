document.addEventListener("DOMContentLoaded", function () {
    const themeToggle = document.getElementById("theme-toggle");
    const hamburger = document.getElementById("hamburger");
    const sidebarContainer = document.getElementById("sidebarContainer");

    // Dark mode with localStorage
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
        document.body.setAttribute("data-theme", "dark");
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    } else {
        document.body.removeAttribute("data-theme");
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    }

    themeToggle.addEventListener("click", function () {
        const currentTheme = document.body.getAttribute("data-theme");
        if (currentTheme === "dark") {
            document.body.removeAttribute("data-theme");
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
            localStorage.setItem("theme", "light");
        } else {
            document.body.setAttribute("data-theme", "dark");
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
            localStorage.setItem("theme", "dark");
        }
    });

    // Hamburger menu
    hamburger.addEventListener("click", function () {
        sidebarContainer.classList.toggle("active-mobile-sidebar");
    });

    // Navigation tabs
    const tabs = document.querySelectorAll('.nav-tab');
    const sections = document.querySelectorAll('section');

    document.getElementById('about').classList.add('active');

    tabs.forEach(tab => {
        tab.addEventListener('click', function (e) {
            e.preventDefault();
            tabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            sections.forEach(s => s.classList.remove('active'));
            const targetId = this.getAttribute('data-target');
            document.getElementById(targetId).classList.add('active');
            sidebarContainer.classList.remove("active-mobile-sidebar");
        });
    });

    // Get In Touch button
    const heroContactBtn = document.getElementById('hero-contact-btn');
    if(heroContactBtn) {
        heroContactBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const contactTab = document.querySelector('.nav-tab[data-target="contact"]');
            if(contactTab) contactTab.click();
        });
    }

    // Load skills from API
    async function loadSkills() {
        try {
            const response = await fetch('http://localhost:8000/skills');
            const skills = await response.json();
            const skillsGrid = document.getElementById('skills-grid');
            if (skillsGrid) {
                skillsGrid.innerHTML = skills.map(skill => `
                    <div class="skill-card">
                        <i class="${skill.icon}"></i>
                        <h3>${skill.name}</h3>
                    </div>
                `).join('');
            }
        } catch (error) {
            console.error('Error loading skills:', error);
        }
    }
    loadSkills();

    // Contact form with API
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const name = this.querySelector('input[type="text"]').value;
            const email = this.querySelector('input[type="email"]').value;
            const message = this.querySelector('textarea').value;
            
            if (!name || !email || !message) {
                alert('❌ Please fill all fields');
                return;
            }
            
            try {
                const response = await fetch('http://localhost:8000/contact', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ name, email, message })
                });
                
                const result = await response.json();
                
                if (response.ok) {
                    alert('✅ ' + result.success);
                    this.reset();
                } else {
                    alert('❌ Error: ' + result.error);
                }
            } catch (error) {
                alert('❌ Cannot connect to server. Make sure backend is running on localhost:8000');
            }
        });
    }
});