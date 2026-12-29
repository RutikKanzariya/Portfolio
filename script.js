
const navLinks = document.querySelectorAll(".navbar a");

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        console.log("Navigating to:", link.getAttribute("href"));
    });
});
