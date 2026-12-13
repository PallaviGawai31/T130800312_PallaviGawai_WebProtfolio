// ===================================
// TYPING ANIMATION
// ===================================

const roles = [
    "Java Backend Developer",
    "Software Developer",
    "Spring Boot Developer",
    "AI Enthusiast"
];

const typingElement = document.getElementById("typing");

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

let roleIndex = 0;
let characterIndex = 0;
let isDeleting = false;

function typeEffect() {

    const currentRole = roles[roleIndex];

    if (!isDeleting) {

        characterIndex++;

        typingElement.textContent =
            currentRole.substring(0, characterIndex);

        if (characterIndex === currentRole.length) {

            isDeleting = true;

            setTimeout(typeEffect, 2000);

            return;
        }

    } else {

        characterIndex--;

        typingElement.textContent =
            currentRole.substring(0, characterIndex);

        if (characterIndex === 0) {

            isDeleting = false;

            roleIndex = (roleIndex + 1) % roles.length;
        }
    }

    setTimeout(typeEffect, isDeleting ? 45 : 85);
}

if (!reducedMotion) {

    typingElement.textContent = "";

    typeEffect();
}


// ===================================
// MOBILE NAVIGATION
// ===================================

const menuBtn = document.getElementById("menuBtn");

const navLinks = document.getElementById("navLinks");

const menuIcon = menuBtn.querySelector("i");

function closeMenu() {

    navLinks.classList.remove("open");

    menuIcon.classList.remove("fa-xmark");

    menuIcon.classList.add("fa-bars");

    menuBtn.setAttribute("aria-expanded", "false");
}

menuBtn.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("open");

    menuIcon.classList.toggle("fa-bars", !isOpen);

    menuIcon.classList.toggle("fa-xmark", isOpen);

    menuBtn.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closeMenu();
    }
});


// ===================================
// ACTIVE NAVIGATION
// ===================================

const navigationLinks =
    document.querySelectorAll(".nav-links a");

const sections = Array.from(navigationLinks).map(link => {

    return document.querySelector(link.getAttribute("href"));
});

function updateNavigation() {

    let currentSection = "home";

    sections.forEach(section => {

        if (window.scrollY >= section.offsetTop - 160) {

            currentSection = section.id;
        }
    });

    if (
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 5
    ) {
        currentSection = "contact";
    }

    navigationLinks.forEach(link => {

        link.classList.toggle(
            "active",
            link.getAttribute("href") === "#" + currentSection
        );
    });
}

window.addEventListener("scroll", updateNavigation);

window.addEventListener("resize", updateNavigation);

updateNavigation();


// ===================================
// SCROLL REVEAL ANIMATION
// ===================================

if ("IntersectionObserver" in window && !reducedMotion) {

    document.body.classList.add("js-enabled");

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);
            }
        });

    }, {
        threshold: 0.05
    });

    document.querySelectorAll(".reveal").forEach(section => {

        observer.observe(section);
    });
}


// ===================================
// PROJECT FILTER
// ===================================

const filterButtons =
    document.querySelectorAll(".filter");

const projectCards =
    document.querySelectorAll(".project-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(item => {

            item.classList.remove("active-filter");

            item.setAttribute("aria-pressed", "false");
        });

        button.classList.add("active-filter");

        button.setAttribute("aria-pressed", "true");

        const selectedCategory = button.dataset.filter;

        projectCards.forEach(card => {

            const categories =
                card.dataset.category.split(" ");

            const shouldShow =
                selectedCategory === "all" ||
                categories.includes(selectedCategory);

            card.hidden = !shouldShow;

            if (shouldShow && !reducedMotion) {

                card.animate(

                    [
                        {
                            opacity: 0,
                            transform: "translateY(20px)"
                        },
                        {
                            opacity: 1,
                            transform: "translateY(0)"
                        }
                    ],

                    {
                        duration: 400,
                        easing: "ease-out"
                    }
                );
            }
        });
    });
});


// ===================================
// PROJECT DETAILS DATA
// ===================================

const projectDetails = {

    airline: {

        title: "Airline AirShopping API",

        description:
            "A Java Spring Boot project simulating an airline " +
            "shopping workflow using separate client and mock " +
            "services. The application handles JSON and XML " +
            "data transformations.",

        features: [

            "REST API development using Spring Boot.",

            "JSON serialization using Jackson.",

            "XML request and response mapping using JAXB.",

            "Mock airline response generation.",

            "Communication between two backend services.",

            "API testing using Postman."
        ]
    },

    sportivax: {

        title: "SportivaX — In Development",

        description:
            "A full-stack sports e-commerce platform for " +
            "footwear, fitness accessories and sports equipment. " +
            "Development currently focuses on catalogue management " +
            "and backend architecture.",

        features: [

            "Layered Spring Boot architecture.",

            "REST API development in progress.",

            "Hierarchical category management.",

            "SEO-friendly category slugs.",

            "PostgreSQL database integration.",

            "Spring Data JPA and Hibernate."
        ]
    },

    underwater: {

        title: "AI-Based Underwater Monitoring",

        description:
            "A final-year engineering team project that combines " +
            "computer vision and deep learning to improve " +
            "underwater image visibility, detect objects and " +
            "estimate relative depth.",

        features: [

            "Image enhancement using OpenCV.",

            "Contrast enhancement using CLAHE.",

            "Underwater object detection using YOLOv8.",

            "Relative depth estimation using MiDaS.",

            "Interactive Streamlit dashboard.",

            "Visualization of enhanced images and depth maps."
        ]
    }
};


// ===================================
// PROJECT DETAILS POPUP
// ===================================

const projectModal =
    document.getElementById("projectModal");

const modalTitle =
    document.getElementById("modalTitle");

const modalDescription =
    document.getElementById("modalDescription");

const modalFeatures =
    document.getElementById("modalFeatures");

const closeModal =
    document.getElementById("closeModal");

document.querySelectorAll("[data-project]").forEach(button => {

    button.addEventListener("click", () => {

        const projectId = button.dataset.project;

        const project = projectDetails[projectId];

        if (!project) return;

        modalTitle.textContent = project.title;

        modalDescription.textContent =
            project.description;

        modalFeatures.replaceChildren();

        project.features.forEach(feature => {

            const listItem =
                document.createElement("li");

            listItem.textContent = feature;

            modalFeatures.appendChild(listItem);
        });

        projectModal.showModal();
    });
});

closeModal.addEventListener("click", () => {

    projectModal.close();
});

projectModal.addEventListener("click", event => {

    if (event.target !== projectModal) return;

    const rect = projectModal.getBoundingClientRect();

    const outside =
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom;

    if (outside) {

        projectModal.close();
    }
});


// ===================================
// BACK TO TOP BUTTON
// ===================================

const backToTop =
    document.getElementById("backToTop");

window.addEventListener("scroll", () => {

    backToTop.classList.toggle(
        "show",
        window.scrollY > 500
    );
});


// ===================================
// AUTOMATIC FOOTER YEAR
// ===================================

document.getElementById("year").textContent =
    new Date().getFullYear();