const header = document.querySelector(".site-header");
const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");
const navLinks = [...document.querySelectorAll(".nav-link")];
const sections = [...document.querySelectorAll("main section[id]")];
const typingElement = document.querySelector(".typing");
const yearElement = document.querySelector("#year");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const words = ["web developer", "frontend developer", "creative problem solver"];

let wordIndex = 0;
let characterIndex = 0;
let deleting = false;

function closeMenu() {
    navMenu.classList.remove("open");
    navToggle.classList.remove("active");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open navigation");
    document.body.classList.remove("menu-open");
}

navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    navToggle.classList.toggle("active", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    document.body.classList.toggle("menu-open", isOpen);
});

navLinks.forEach(link => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMenu();
});

function updateNavigation() {
    header.classList.toggle("scrolled", window.scrollY > 24);
    const current = sections.reduce((active, section) => {
        return window.scrollY >= section.offsetTop - 180 ? section.id : active;
    }, "home");
    navLinks.forEach(link => link.classList.toggle("active", link.hash === `#${current}`));
}

window.addEventListener("scroll", updateNavigation, { passive: true });
updateNavigation();

const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: .12 });

document.querySelectorAll(".reveal").forEach(element => revealObserver.observe(element));

function type() {
    const word = words[wordIndex];
    characterIndex += deleting ? -1 : 1;
    typingElement.textContent = word.slice(0, characterIndex);

    let delay = deleting ? 45 : 85;
    if (!deleting && characterIndex === word.length) {
        deleting = true;
        delay = 1400;
    } else if (deleting && characterIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        delay = 350;
    }
    window.setTimeout(type, delay);
}

if (!reducedMotion.matches) {
    type();
} else {
    typingElement.textContent = words[0];
}

yearElement.textContent = new Date().getFullYear();
