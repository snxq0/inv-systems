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

    if (menuButton) menuButton.addEventListener("click", openMenu);
    if (menuClose) menuClose.addEventListener("click", closeMenu);
    menuLinks.forEach((link) => link.addEventListener("click", closeMenu));

    // Слайдер проектов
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

    // Отправка формы на API
    const contactForm = document.querySelector("#contactForm");
    const formStatus = document.querySelector("#formStatus");

    if (contactForm) {
        contactForm.addEventListener("submit", async (e) => {
            e.preventDefault();

            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.textContent;

            // Собираем данные по атрибутам name
            const formData = new FormData(contactForm);
            const payload = {
                name: formData.get("name")?.trim(),
                email: formData.get("email")?.trim(),
                company: formData.get("company")?.trim() || "",
                service: formData.get("service"),
                message: formData.get("message")?.trim()
            };

            // Блокируем кнопку на время отправки
            submitBtn.disabled = true;
            submitBtn.textContent = "Sending...";
            if (formStatus) {
                formStatus.textContent = "";
                formStatus.className = "form-status";
            }

            try {
                // ЗАМЕНИ '/api/booking' НА СВОЙ ПУТЬ К ФАЙЛУ В ПАПКЕ /api/, ЕСЛИ ОН НАЗЫВАЕТСЯ ИНАЧЕ
                const response = await fetch("/api/booking", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(payload)
                });

                const result = await response.json();

                if (response.ok && result.success) {
                    contactForm.reset();
                    if (formStatus) {
                        formStatus.textContent = "Request sent. We will get back to you within 24 hours.";
                        formStatus.classList.add("success");
                    }
                } else {
                    throw new Error(result.message || "Failed to send request");
                }
            } catch (error) {
                console.error("Form submission error:", error);
                if (formStatus) {
                    formStatus.textContent = "Something went wrong. Please try again later.";
                    formStatus.classList.add("error");
                }
            } finally {
                submitBtn.disabled = false;
                submitBtn.textContent = originalBtnText;
            }
        });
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
            { threshold: 0.15 }
        );

        animatedElements.forEach((element) => {
            element.classList.add("animate-section");
            observer.observe(element);
        });
    }
});