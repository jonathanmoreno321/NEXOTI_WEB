
// =====================================
// NEXOTI | SOPORTE TI
// FUNCIONES DE LA PÁGINA
// =====================================


// 1. MENÚ PARA CELULARES

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", function () {

        navMenu.classList.toggle("active");

        const isOpen = navMenu.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.textContent = isOpen ? "✕" : "☰";

    });

}


// 2. CERRAR EL MENÚ AL SELECCIONAR UNA OPCIÓN

const menuLinks = document.querySelectorAll(".nav-menu a");

menuLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        if (navMenu && menuToggle) {

            navMenu.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.textContent = "☰";

        }

    });

});


// 3. AÑO AUTOMÁTICO DEL FOOTER

const yearElement = document.getElementById("year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}


// 4. MENSAJE EN CONSOLA PARA COMPROBAR CARGA

console.log("NEXOTI | Soporte TI cargado correctamente.");


const faqForm = document.getElementById("faq-form");

if (faqForm) {
    faqForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const question = document.getElementById("faq-question").value.trim();

        if (!question) return;

        const message = "Hola NEXOTI, tengo una pregunta:\n\n" + question;

        const whatsappURL =
            "https://wa.me/573189947593?text=" +
            encodeURIComponent(message);

        window.open(whatsappURL, "_blank");

        faqForm.reset();
    });
}
