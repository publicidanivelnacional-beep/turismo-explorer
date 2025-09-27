// Menú hamburguesa
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.querySelector(".navbar ul");

menuToggle.addEventListener("click", () => {
    menuToggle.classList.toggle("active");
    navMenu.classList.toggle("show");
});

// Cerrar menú al hacer clic en un enlace
document.querySelectorAll(".navbar ul li a").forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("show");
        menuToggle.classList.remove("active");
    });
});

// Animaciones al hacer scroll
const faders = document.querySelectorAll(".fade-in");
const options = { threshold: 0.2 };

const appearOnScroll = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, options);

faders.forEach(fader => {
    appearOnScroll.observe(fader);
});
