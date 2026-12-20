
// Automatically update copyright year

const year = new Date().getFullYear();

const footerText = document.querySelector(".footer p");

if (footerText) {
    footerText.innerHTML =
        `© ${year} Rokon Ahmed. All Rights Reserved.`;
}
