/*====================================================
                CURSOR GLOW
====================================================*/

const cursorGlow = document.querySelector(".cursor-glow");

document.addEventListener("mousemove", (e) => {

    if (!cursorGlow) return;

    cursorGlow.style.left = e.clientX + "px";
    cursorGlow.style.top = e.clientY + "px";

});

/*====================================================
                SCROLL REVEAL
====================================================*/

const revealElements = document.querySelectorAll(
    ".about-card, .info-card, .timeline-item, .skill-card, .project-card, .service-card, .certificate-card, .github-card, .stat-card, .profile-card, .contact-info, .contact-form"
);

const revealOnScroll = () => {

    const triggerBottom = window.innerHeight * 0.85;

    revealElements.forEach((element) => {

        const elementTop = element.getBoundingClientRect().top;

        if (elementTop < triggerBottom) {

            element.classList.add("active");

        }

    });

};

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

/*====================================================
                FLOATING BLOBS
====================================================*/

const blobs = document.querySelectorAll(".blob");

blobs.forEach((blob, index) => {

    blob.style.animationDuration = `${8 + index * 2}s`;

});

/*====================================================
                TYPING EFFECT
====================================================*/

const typingElement = document.querySelector(".typing-text");

const typingTexts = [

    "Frontend Developer",
    "Computer Science Student",
    "Problem Solver",
    "Aspiring Software Engineer"

];

let textIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    if (!typingElement) return;

    const currentText = typingTexts[textIndex];

    if (!deleting) {

        typingElement.textContent =
            currentText.substring(0, charIndex);

        charIndex++;

        if (charIndex > currentText.length) {

            deleting = true;

            setTimeout(typeEffect, 1500);

            return;

        }

    } else {

        typingElement.textContent =
            currentText.substring(0, charIndex);

        charIndex--;

        if (charIndex < 0) {

            deleting = false;

            textIndex++;

            if (textIndex >= typingTexts.length) {

                textIndex = 0;

            }

        }

    }

    setTimeout(typeEffect, deleting ? 40 : 90);

}

window.addEventListener("load", typeEffect);

/*====================================================
                HEADER SHADOW
====================================================*/

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if (!header) return;

    if (window.scrollY > 80) {

        header.style.boxShadow =
            "0 8px 30px rgba(0,0,0,.35)";

    } else {

        header.style.boxShadow = "none";

    }

});

/*====================================================
            PARALLAX HERO IMAGE
====================================================*/

const heroImage = document.querySelector(".image-box");

window.addEventListener("mousemove", (e) => {

    if (!heroImage) return;

    const x = (window.innerWidth / 2 - e.clientX) / 35;
    const y = (window.innerHeight / 2 - e.clientY) / 35;

    heroImage.style.transform =
        `rotateY(${x}deg) rotateX(${-y}deg)`;

});

window.addEventListener("mouseleave", () => {

    if (!heroImage) return;

    heroImage.style.transform =
        "rotateY(0deg) rotateX(0deg)";

});

/*====================================================
            PROJECT CARD HOVER
====================================================*/

const projectCards = document.querySelectorAll(".project-card");

projectCards.forEach((card) => {

    card.addEventListener("mousemove", (e) => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const rotateY = (x / rect.width - 0.5) * 12;
        const rotateX = -(y / rect.height - 0.5) * 12;

        card.style.transform =
            `perspective(1000px)
             rotateX(${rotateX}deg)
             rotateY(${rotateY}deg)
             translateY(-10px)`;

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform =
            "perspective(1000px) rotateX(0) rotateY(0)";

    });

});

/*====================================================
                PRELOADER FADE
====================================================*/

window.addEventListener("load", () => {

    document.body.style.opacity = "1";

});