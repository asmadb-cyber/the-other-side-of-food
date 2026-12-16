// 1. SHOW SECTIONS WHEN SCROLLING

const sections = document.querySelectorAll(
    ".introduction, .stage, .about, .sources"
);

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(function(entries) {

        entries.forEach(function(entry) {

            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                observer.unobserve(entry.target);
            }

        });

    }, { threshold: 0.15 });

    sections.forEach(function(section) {
        section.classList.add("hidden");
        observer.observe(section);
    });

}


// 2.NAVBAR SCROLL EFFECT

const navbar = document.querySelector(".navbar");

if (navbar) {

    window.addEventListener("scroll", function() {

        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }

    });

}


// 3. BACK TO TOP BUTTON

const topButton = document.createElement("button");

topButton.textContent = "↑";
topButton.classList.add("back-to-top");

document.body.appendChild(topButton);

window.addEventListener("scroll", function() {

    if (window.scrollY > 400) {
        topButton.classList.add("visible");
    } else {
        topButton.classList.remove("visible");
    }

});

topButton.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});
