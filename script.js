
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

/* INNER PAGE HEADINGS */

.page-heading {
    padding: 80px 10% 35px;
    background: linear-gradient(135deg, #111827, #172554);
    border-bottom: 1px solid #1e293b;
}

.page-heading > p:first-child {
    color: #38bdf8;
    letter-spacing: 3px;
    font-size: 13px;
}

.page-heading h1 {
    color: #ffffff;
    font-size: clamp(32px, 5vw, 48px);
    margin: 10px 0;
}

/* ABOUT PAGE */

.about-content {
    max-width: 1000px;
}

.about-content p {
    margin-bottom: 20px;
    color: #cbd5e1;
}

.about-content h2 {
    margin-top: 35px;
}

/* SKILLS AND PROJECTS LAYOUT */

.skills-container,
.projects-container {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 25px;
}

/* INFORMATION CARDS */

.info-card {
    background: #111827;
    border: 1px solid #263449;
    padding: 28px;
    border-radius: 10px;
    transition: transform 0.3s ease, border-color 0.3s ease;
}

.info-card:hover {
    transform: translateY(-5px);
    border-color: #38bdf8;
}

.info-card h2,
.info-card h3 {
    color: #38bdf8;
    margin-bottom: 15px;
}

.info-card p,
.info-card li {
    color: #cbd5e1;
}

.info-card ul {
    padding-left: 20px;
}

.info-card li {
    margin-bottom: 8px;
}

.info-card a {
    display: inline-block;
    margin-top: 15px;
    color: #38bdf8;
    text-decoration: none;
}

.info-card a:hover {
    text-decoration: underline;
}

/* MOBILE RESPONSIVENESS */

@media (max-width: 700px) {
    .skills-container,
    .projects-container {
        grid-template-columns: 1fr;
    }

    .page-heading {
        padding: 55px 7% 30px;
    }
}
