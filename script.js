document.addEventListener("DOMContentLoaded", () => {
    const menuButton = document.querySelector(".menu-button");
    const menuOverlay = document.querySelector(".menu-overlay");
    const menuClose = document.querySelector(".menu-close");
    const menuLinks = document.querySelectorAll(".menu-nav a");

    const projects = [
        {
            image: "./assets/images/wib.png",
            title: "Academy",
            description: "A simple website for russian speaking academy.",
            link: "https://wisdom-is-building.vercel.app/",
            external: true
        },
        {
            image: "./assets/images/inv_crm.png",
            title: "INV CRM",
            description: "A simple system for managing clients, sessions and payments.",
            link: "./projects/inv_crm_web_application.html",
            external: false
        },
        {
            image: "./assets/images/jack_alexander_valden.png",
            title: "INV Landing",
            description: "Simple landing for independent author",
            link: "./projects/jack_alexander_valden_official_site.html",
            external: false
        }
    ];

    // Меню
    function openMenu() {
        if (!menuOverlay) return;
        menuOverlay.classList.add("active");
        document.body.style.overflow = "hidden";
    }

    function closeMenu() {
        if (!menuOverlay) return;
        menuOverlay.classList.remove("active");
        document.body.style.overflow = "";
    }

    if (menuButton) {
        menuButton.addEventListener("click", openMenu);
    }

    if (menuClose) {
        menuClose.addEventListener("click", closeMenu);
    }

    menuLinks.forEach((link) => {
        link.addEventListener("click", closeMenu);
    });

    // Слайдер проектов (работает только там, где есть элементы слайдера)
    let currentProject = 0;

    const workImage = document.querySelector("#work-image");
    const workTitle = document.querySelector("#work-title");
    const workDescription = document.querySelector("#work-description");
    const workCounter = document.querySelector("#work-counter");
    const workLink = document.querySelector("#work-link");
    const workPrev = document.querySelector("#work-prev");
    const workNext = document.querySelector("#work-next");

    function showProject(index) {
        if (!workImage || !projects[index]) return;
        const project = projects[index];

        workImage.src = project.image;
        workImage.alt = project.title;

        if (workTitle) workTitle.textContent = project.title;
        if (workDescription) workDescription.textContent = project.description;

        if (workCounter) {
            workCounter.textContent =
                `${String(index + 1).padStart(2, "0")} / ${String(projects.length).padStart(2, "0")}`;
        }

        if (workLink) {
            workLink.href = project.link;
            if (project.external) {
                workLink.target = "_blank";
                workLink.rel = "noopener";
            } else {
                workLink.removeAttribute("target");
                workLink.removeAttribute("rel");
            }
        }
    }

    if (workNext && projects.length > 0) {
        workNext.addEventListener("click", () => {
            currentProject = (currentProject + 1) % projects.length;
            showProject(currentProject);
        });
    }

    if (workPrev && projects.length > 0) {
        workPrev.addEventListener("click", () => {
            currentProject = (currentProject - 1 + projects.length) % projects.length;
            showProject(currentProject);
        });
    }

    if (workImage && projects.length > 0) {
        showProject(currentProject);
    }

    // Анимация появления секций при скролле
    const animatedElements = document.querySelectorAll(
        "#philosophy, #work, #systems, #inv, #contact, .page-top"
    );

    if (animatedElements.length > 0 && "IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.15
            }
        );

        animatedElements.forEach((element) => {
            element.classList.add("animate-section");
            observer.observe(element);
        });
    }
});