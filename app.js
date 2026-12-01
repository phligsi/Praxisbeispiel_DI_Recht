document.addEventListener("DOMContentLoaded", () => {
    // 1. Gemockte Paketauswahl
    const statusBanner = document.getElementById("cart-status");
    const packageButtons = document.querySelectorAll("[data-package]");
  
    packageButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const selected = button.getAttribute("data-package");
        statusBanner.textContent =
          `Ausgewählt: Anamio ${selected}. Hinweis: Dies ist ein gemockter Bestellprozess – es wird kein verbindlicher Vertrag abgeschlossen.`;
        statusBanner.hidden = false;
        statusBanner.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
    });
  
    // 2. Gemocktes Cookie-Banner
    const cookieBanner = document.getElementById("cookie-banner");
    const btnEssential = document.getElementById("cookie-essential");
    const btnAccept = document.getElementById("cookie-accept");
  
    if (localStorage.getItem("anamio_cookie_choice")) {
      cookieBanner.hidden = true;
    }
  
    const saveChoice = (choice) => {
      localStorage.setItem("anamio_cookie_choice", choice);
      cookieBanner.hidden = true;
    };
  
    btnEssential?.addEventListener("click", () => saveChoice("essential"));
    btnAccept?.addEventListener("click", () => saveChoice("all"));
  });