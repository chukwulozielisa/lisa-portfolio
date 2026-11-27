// Update footer year automatically
const footer = document.querySelector("footer p");

if (footer) {
    footer.innerHTML = `&copy; ${new Date().getFullYear()} Lisa Chukwulozie. All rights reserved.`;
}

// Highlight the active navigation link
const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        navLinks.forEach(item => item.classList.remove("active"));
	link.classList.add("active");
    });

});
