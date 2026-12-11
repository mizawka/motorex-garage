
const menuToggle = document.querySelector("#menu-toggle");
const nav = document.querySelector("#nav");

// MOBILE MENU
menuToggle.addEventListener("click", () => {
    nav.classList.toggle("active");

    const isOpen = nav.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "✕" : "☰";
});

const navLinks = document.querySelectorAll(".nav a");

navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        nav.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
    });
});

// SCROLL ANIMATIONS
const revealElements = document.querySelectorAll(
    ".service-card, .about-image, .about-content, .contact-info, .contact-image, .booking-heading, .booking-form"
);

revealElements.forEach((element) => {
    element.classList.add("reveal");
});

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach((element) => {
    observer.observe(element);
});

// BOOKING FORM
const bookingForm = document.querySelector("#booking-form");
const formMessage = document.querySelector("#form-message");

bookingForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!bookingForm.checkValidity()) {
        bookingForm.reportValidity();
        return;
    }

    const submitButton = bookingForm.querySelector('button[type="submit"]');

    submitButton.disabled = true;

    formMessage.textContent = "Wysyłanie zgłoszenia...";
    formMessage.style.color = "#ffb078";

    try {
        const formData = Object.fromEntries(
            new FormData(bookingForm).entries()
        );

        formData._subject = "Nowe zgłoszenie — MOTOREX Garage";

        const response = await fetch(
            "https://formsubmit.co/ajax/37d2707ac438264a10a340dff50ef426",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify(formData)
            }
        );

        const result = await response.json();

        if (
            !response.ok ||
            result.success !== "true" && result.success !== true
        ) {
            throw new Error(
                result.message || "Nie udało się wysłać zgłoszenia."
            );
        }

        formMessage.textContent =
            "Dziękujemy! Twoje zgłoszenie zostało wysłane.";

        formMessage.style.color = "#70d99a";

        bookingForm.reset();

    } catch (error) {
        console.error("Form submission error:", error);

        formMessage.textContent =
            "Wystąpił błąd podczas wysyłania. Spróbuj ponownie.";

        formMessage.style.color = "#ff6b6b";

    } finally {
        submitButton.disabled = false;
    }
});
