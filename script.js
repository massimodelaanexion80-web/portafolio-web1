// =========================
// MODO OSCURO / CLARO
// =========================

const themeToggle = document.getElementById("theme-toggle");
const langToggle = document.getElementById("lang-toggle");

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") {
    document.body.classList.add("light-theme");
    themeToggle.textContent = "🌙";
} else {
    themeToggle.textContent = "☀";
}

themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("light-theme");

    const lightMode =
        document.body.classList.contains("light-theme");

    if (lightMode) {
        themeToggle.textContent = "🌙";
        localStorage.setItem("theme", "light");
    } else {
        themeToggle.textContent = "☀";
        localStorage.setItem("theme", "dark");
    }

});


// =========================
// TRADUCCIONES
// =========================

const translations = {

    es: {

        /* NAVEGACIÓN */

        "nav ul li:nth-child(1) a": "Inicio",
        "nav ul li:nth-child(2) a": "Sobre mí",
        "nav ul li:nth-child(3) a": "Habilidades",
        "nav ul li:nth-child(4) a": "Proyectos",
        "nav ul li:nth-child(5) a": "Contacto",


        /* HERO */

        ".hero-kicker": "Hola, soy",

        ".hero-subtitle":
            "Web Developer & Software Development Student",

        ".hero-description":
            "Me gusta crear soluciones digitales, aprender nuevas tecnologías y convertir ideas en proyectos reales.",

        ".hero-buttons .button-primary":
            "Ver proyectos",

        ".hero-buttons .button-secondary":
            "Contactarme",


        /* SOBRE MÍ */

        "#about .section-kicker":
            "Conóceme",

        "#about .section-heading h2":
            "Sobre mí",

        "#about .about-text p:nth-child(1)":
            "Soy estudiante de Desarrollo de Aplicaciones de Software y me interesa especialmente el desarrollo web y la tecnología.",

        "#about .about-text p:nth-child(2)":
            "Me gusta aprender creando proyectos reales, experimentar con nuevas herramientas y buscar soluciones a diferentes problemas mediante programación y diseño.",

        "#about .about-text p:nth-child(3)":
            "También desarrollé MDS Web & Apps como un proyecto personal enfocado en crear soluciones digitales para negocios y emprendedores.",

        ".about-info h3":
            "Áreas de interés",

        ".about-info li:nth-child(1)":
            "Desarrollo Web",

        ".about-info li:nth-child(2)":
            "Desarrollo de Software",

        ".about-info li:nth-child(3)":
            "Bases de Datos",

        ".about-info li:nth-child(4)":
            "Tecnología",


        /* HABILIDADES */

        "#skills .section-kicker":
            "Tecnologías",

        "#skills .section-heading h2":
            "Habilidades",

        ".skill-card:nth-child(1) p":
            "Estructura semántica y accesible para sitios web.",

        ".skill-card:nth-child(2) p":
            "Diseño visual, Flexbox y sitios responsivos.",

        ".skill-card:nth-child(3) p":
            "Fundamentos de programación y resolución de problemas.",

        ".skill-card:nth-child(4) p":
            "Consultas y manejo de bases de datos relacionales.",

        ".skill-card:nth-child(5) p":
            "Control de versiones para proyectos de desarrollo.",

        ".skill-card:nth-child(6) p":
            "Repositorios y publicación de proyectos.",

        ".skill-card:nth-child(7) h3":
            "Responsive Design",

        ".skill-card:nth-child(7) p":
            "Interfaces adaptables a móvil, tablet y escritorio.",

        ".skill-card:nth-child(8) h3":
            "Bases de Datos",

        ".skill-card:nth-child(8) p":
            "Diseño, organización y normalización de información.",


        /* PROYECTOS */

        "#projects .section-kicker":
            "Mi trabajo",

        "#projects .section-heading h2":
            "Proyectos",

        "#projects .project-card:nth-child(1) .project-content p":
            "Proyecto personal enfocado en el desarrollo de soluciones digitales, sitios web y aplicaciones para negocios y emprendedores.",

        "#projects .project-card:nth-child(1) .project-link":
            "Ver proyecto",

        "#projects .project-card:nth-child(2) .project-content p":
            "Proyecto académico enfocado en el diseño, organización y normalización de una base de datos para gestionar pedidos, productos, proveedores y otras entidades.",

        "#projects .project-card:nth-child(2) .project-technologies span:nth-child(2)":
            "Bases de Datos",

        "#projects .project-card:nth-child(2) .project-technologies span:nth-child(3)":
            "Normalización",

        "#projects .project-card:nth-child(2) .project-link":
            "Ver diagrama",

        "#projects .project-card:nth-child(3) .project-content h3":
            "Sitio web profesional",

        "#projects .project-card:nth-child(3) .project-content p":
            "Sitio web desarrollado para un médico especialista en urología, enfocado en presentar sus servicios, información profesional y facilitar el contacto con sus pacientes.",

        "#projects .project-card:nth-child(3) .project-link":
            "Ver proyecto",


        /* CONTACTO */

        "#contact .section-kicker":
            "Hablemos",

        "#contact .section-heading h2":
            "Contacto",

        ".contact-text h3":
            "¿Tenés una idea o proyecto?",

        ".contact-text p":
            "Podés enviarme un mensaje mediante este formulario. Me interesa seguir aprendiendo, trabajando en proyectos y creando nuevas soluciones digitales.",

        "label[for='name']":
            "Nombre",

        "label[for='email']":
            "Correo electrónico",

        "label[for='message']":
            "Mensaje",

        ".contact-form button":
            "Enviar mensaje",


        /* FOOTER */

        ".footer-links a:nth-child(1)":
            "Inicio",

        ".footer-links a:nth-child(2)":
            "Sobre mí",

        ".footer-links a:nth-child(3)":
            "Proyectos",

        ".footer-links a:nth-child(4)":
            "Contacto",

        ".footer-copyright":
            "© 2026 Massimo. Todos los derechos reservados."

    },


    en: {

        /* NAVIGATION */

        "nav ul li:nth-child(1) a":
            "Home",

        "nav ul li:nth-child(2) a":
            "About",

        "nav ul li:nth-child(3) a":
            "Skills",

        "nav ul li:nth-child(4) a":
            "Projects",

        "nav ul li:nth-child(5) a":
            "Contact",


        /* HERO */

        ".hero-kicker":
            "Hello, I'm",

        ".hero-subtitle":
            "Web Developer & Software Development Student",

        ".hero-description":
            "I enjoy creating digital solutions, learning new technologies and turning ideas into real projects.",

        ".hero-buttons .button-primary":
            "View projects",

        ".hero-buttons .button-secondary":
            "Contact me",


        /* ABOUT */

        "#about .section-kicker":
            "Get to know me",

        "#about .section-heading h2":
            "About me",

        "#about .about-text p:nth-child(1)":
            "I am a Software Application Development student with a strong interest in web development and technology.",

        "#about .about-text p:nth-child(2)":
            "I enjoy learning by creating real projects, experimenting with new tools and solving problems through programming and design.",

        "#about .about-text p:nth-child(3)":
            "I also created MDS Web & Apps as a personal project focused on developing digital solutions for businesses and entrepreneurs.",

        ".about-info h3":
            "Areas of interest",

        ".about-info li:nth-child(1)":
            "Web Development",

        ".about-info li:nth-child(2)":
            "Software Development",

        ".about-info li:nth-child(3)":
            "Databases",

        ".about-info li:nth-child(4)":
            "Technology",


        /* SKILLS */

        "#skills .section-kicker":
            "Technologies",

        "#skills .section-heading h2":
            "Skills",

        ".skill-card:nth-child(1) p":
            "Semantic and accessible structure for websites.",

        ".skill-card:nth-child(2) p":
            "Visual design, Flexbox and responsive websites.",

        ".skill-card:nth-child(3) p":
            "Programming fundamentals and problem solving.",

        ".skill-card:nth-child(4) p":
            "Queries and management of relational databases.",

        ".skill-card:nth-child(5) p":
            "Version control for development projects.",

        ".skill-card:nth-child(6) p":
            "Repositories and project publishing.",

        ".skill-card:nth-child(7) h3":
            "Responsive Design",

        ".skill-card:nth-child(7) p":
            "Interfaces adaptable to mobile, tablet and desktop devices.",

        ".skill-card:nth-child(8) h3":
            "Databases",

        ".skill-card:nth-child(8) p":
            "Design, organization and normalization of information.",


        /* PROJECTS */

        "#projects .section-kicker":
            "My work",

        "#projects .section-heading h2":
            "Projects",

        "#projects .project-card:nth-child(1) .project-content p":
            "Personal project focused on developing digital solutions, websites and applications for businesses and entrepreneurs.",

        "#projects .project-card:nth-child(1) .project-link":
            "View project",

        "#projects .project-card:nth-child(2) .project-content p":
            "Academic project focused on the design, organization and normalization of a database to manage orders, products, suppliers and other entities.",

        "#projects .project-card:nth-child(2) .project-technologies span:nth-child(2)":
            "Databases",

        "#projects .project-card:nth-child(2) .project-technologies span:nth-child(3)":
            "Normalization",

        "#projects .project-card:nth-child(2) .project-link":
            "View diagram",

        "#projects .project-card:nth-child(3) .project-content h3":
            "Professional website",

        "#projects .project-card:nth-child(3) .project-content p":
            "Website developed for a medical specialist in urology, focused on presenting his services, professional information and making it easier for patients to get in touch.",

        "#projects .project-card:nth-child(3) .project-link":
            "View project",


        /* CONTACT */

        "#contact .section-kicker":
            "Let's talk",

        "#contact .section-heading h2":
            "Contact",

        ".contact-text h3":
            "Do you have an idea or project?",

        ".contact-text p":
            "You can send me a message through this form. I am interested in continuing to learn, work on projects and create new digital solutions.",

        "label[for='name']":
            "Name",

        "label[for='email']":
            "Email",

        "label[for='message']":
            "Message",

        ".contact-form button":
            "Send message",


        /* FOOTER */

        ".footer-links a:nth-child(1)":
            "Home",

        ".footer-links a:nth-child(2)":
            "About",

        ".footer-links a:nth-child(3)":
            "Projects",

        ".footer-links a:nth-child(4)":
            "Contact",

        ".footer-copyright":
            "© 2026 Massimo. All rights reserved."

    }

};


// =========================
// FUNCIÓN PARA CAMBIAR IDIOMA
// =========================

function changeLanguage(language) {

    const selectedTranslation =
        translations[language];

    for (const selector in selectedTranslation) {

        const element =
            document.querySelector(selector);

        if (element) {
            element.textContent =
                selectedTranslation[selector];
        }

    }


    const nameInput =
        document.getElementById("name");

    const emailInput =
        document.getElementById("email");

    const messageInput =
        document.getElementById("message");


    if (language === "en") {

        nameInput.placeholder =
            "Your name";

        emailInput.placeholder =
            "email@example.com";

        messageInput.placeholder =
            "Write your message...";

        langToggle.textContent =
            "ES";

        themeToggle.setAttribute(
            "aria-label",
            "Change theme"
        );

    } else {

        nameInput.placeholder =
            "Tu nombre";

        emailInput.placeholder =
            "correo@ejemplo.com";

        messageInput.placeholder =
            "Escribí tu mensaje...";

        langToggle.textContent =
            "EN";

        themeToggle.setAttribute(
            "aria-label",
            "Cambiar tema"
        );

    }


    document.documentElement.lang =
        language;

    localStorage.setItem(
        "language",
        language
    );

}


// =========================
// IDIOMA GUARDADO
// =========================

let currentLanguage =
    localStorage.getItem("language") || "es";

changeLanguage(currentLanguage);


// =========================
// BOTÓN DE IDIOMA
// =========================

langToggle.addEventListener(
    "click",
    function () {

        currentLanguage =
            currentLanguage === "es"
                ? "en"
                : "es";

        changeLanguage(currentLanguage);

    }
);