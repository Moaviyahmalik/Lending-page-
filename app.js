// 1. Simple animation on load
window.addEventListener("load", () => {
    const hero = document.querySelector(".hero");
    if (hero) hero.style.opacity = 1;
});

// 2. Service Cards Hover Effect
document.querySelectorAll(".service-card").forEach(card => {
    card.addEventListener("mouseenter", () => {
        card.style.boxShadow = "0 20px 40px rgba(0,0,0,0.1)";
    });
    card.addEventListener("mouseleave", () => {
        card.style.boxShadow = "none";
    });
});

// 3. Accordion Logic (With Null Checks)
const items = document.querySelectorAll(".accordion-item");
items.forEach(item => {
    const header = item.querySelector(".accordion-header");
    if (header) {
        header.addEventListener("click", () => {
            items.forEach(i => {
                i.classList.remove("active");
                const icon = i.querySelector(".icon");
                if (icon) icon.textContent = "+";
            });

            item.classList.add("active");
            const activeIcon = item.querySelector(".icon");
            if (activeIcon) activeIcon.textContent = "−";
        });
    }
});

// 4. Working Process Logic
document.querySelectorAll('.process-header').forEach(header => {
    header.addEventListener('click', () => {
        const item = header.parentElement;
        const icon = header.querySelector('.icon');

        if (item) item.classList.toggle('active');

        if (icon) {
            icon.textContent = item.classList.contains('active') ? '−' : '+';
        }
    });
});

// 5. Team Button (Safe Check)
const seeAllBtn = document.querySelector(".see-all");
if (seeAllBtn) {
    seeAllBtn.addEventListener("click", () => {
        alert("See all team clicked!");
    });
}

// 6. Slider Buttons (Safe Check)
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
if (prevBtn) prevBtn.onclick = () => { console.log("Prev clicked"); };
if (nextBtn) nextBtn.onclick = () => { console.log("Next clicked"); };

// 7. Footer Subscribe (Safe Check)
const subscribeBtn = document.querySelector(".footer-subscribe button");
if (subscribeBtn) {
    subscribeBtn.addEventListener("click", (e) => {
        e.preventDefault(); // Form reload hone se rokne ke liye
        alert("Subscribed successfully!");
    });
}