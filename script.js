document.addEventListener("DOMContentLoaded", function () {
    const themeToggle = document.getElementById("theme-toggle");
    const hamburger = document.getElementById("hamburger");
    const sidebarContainer = document.getElementById("sidebarContainer");
    const navLinks = document.getElementById("navLinks");

    // 1. Dark / Light Mode Feature
    themeToggle.addEventListener("click", function () {
        const currentTheme = document.body.getAttribute("data-theme");
        if (currentTheme === "dark") {
            document.body.removeAttribute("data-theme");
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        } else {
            document.body.setAttribute("data-theme", "dark");
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        }
    });

    // 2. Responsive Mobile Menu (Hamburger Trigger)
    hamburger.addEventListener("click", function () {
        sidebarContainer.classList.toggle("active-mobile-sidebar");
    });

    // 3. Dynamic Tabs Logic (Changement de section)
    const tabs = document.querySelectorAll('.nav-tab');
    const sections = document.querySelectorAll('section');

    // Nkhallou section 'about' dima active par défaut au début
    document.getElementById('about').classList.add('active');

    tabs.forEach(tab => {
        tab.addEventListener('click', function (e) {
            e.preventDefault();
            
            // Na7ttou class active m-l-links l-kol w n7ottoha f li clikina 3liha
            tabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // Nkhbou l-sections l-kol
            sections.forEach(s => s.classList.remove('active'));
            
            // Ndhhrou l-section li 3malna 3liha click
            const targetId = this.getAttribute('data-target');
            document.getElementById(targetId).classList.add('active');

            // Itha f l-portable, nsa9rou l-sidebar drawer baad l-click
            sidebarContainer.classList.remove("active-mobile-sidebar");
        });
    });

    // Button "Get In Touch" redirect to Contact Tab automatic
    const heroContactBtn = document.getElementById('hero-contact-btn');
    if(heroContactBtn) {
        heroContactBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const contactTab = document.querySelector('.nav-tab[data-target="contact"]');
            if(contactTab) contactTab.click();
        });
    }
});