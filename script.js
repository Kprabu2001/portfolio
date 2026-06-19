// Hamburger menu toggle
function toggleMenu() {
    const menu = document.querySelector(".menu-links");
    const icon = document.querySelector(".hamburger-icon");
    const overlay = document.querySelector(".menu-overlay");
    menu.classList.toggle("open");
    icon.classList.toggle("open");
    overlay.classList.toggle("open");
    document.body.style.overflow = menu.classList.contains("open") ? "hidden" : "";
}

// Close menu on escape key
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        const menu = document.querySelector(".menu-links");
        if (menu.classList.contains("open")) toggleMenu();
    }
});

// Scroll spy - active nav link
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-links a");

function updateActiveLink() {
    let current = "";
    sections.forEach((section) => {
        const top = section.offsetTop - 150;
        if (window.scrollY >= top) {
            current = section.getAttribute("id");
        }
    });
    navLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
}

// Navbar shrink on scroll
function handleNavScroll() {
    const navs = document.querySelectorAll("#desktop-nav, #hamburger-nav");
    navs.forEach((nav) => {
        if (window.scrollY > 50) {
            nav.classList.add("scrolled");
        } else {
            nav.classList.remove("scrolled");
        }
    });
}

// Combined scroll handler
window.addEventListener("scroll", () => {
    updateActiveLink();
    handleNavScroll();
});

// Fade-in on scroll
const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }
        });
    },
    { threshold: 0.1 }
);

document.querySelectorAll(".fade-in").forEach((el) => observer.observe(el));
