function toggleMenu() {
    document.getElementById("nav").classList.toggle("active");
}

/* PRODUCT FILTER */
function filterProducts(type) {
    let items = document.querySelectorAll(".card");

    items.forEach(item => {
        if (type === "all") {
            item.style.display = "block";
        } else {
            item.style.display = item.classList.contains(type) ? "block" : "none";
        }
    });
}

/* COUNTERS */
let counters = document.querySelectorAll(".counter");

counters.forEach(counter => {
    function update() {
        let target = +counter.getAttribute("data-target");
        let current = +counter.innerText;

        let increment = target / 100;

        if (current < target) {
            counter.innerText = Math.ceil(current + increment);
            setTimeout(update, 30);
        } else {
            counter.innerText = target;
        }
    }

    update();
});

/* CONTACT FORM */
document.addEventListener("DOMContentLoaded", () => {
    let form = document.getElementById("contactForm");

    if (form) {
        form.addEventListener("submit", e => {
            e.preventDefault();
            alert("Message sent successfully!");
            form.reset();
        });
    }
});