
// Display a welcome message in the browser console
console.log("Welcome to Petronila Wavinya's Portfolio!");

// Highlight navigation links when clicked
const navigationLinks = document.querySelectorAll("nav a");

navigationLinks.forEach(link => {
    link.addEventListener("click", function() {
        navigationLinks.forEach(item => {
            item.style.color = "";
        });

        this.style.color = "#38bdf8";
    });
});

// Display current year automatically in the footer
const footer = document.querySelector("footer p");

if (footer) {
    footer.textContent =
        `© ${new Date().getFullYear()} Petronila Wavinya. All rights reserved.`;
}
