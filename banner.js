const banner = document.createElement("aside");
banner.className = "site-warning";
banner.setAttribute("aria-label", "Hinweis zum Projekt");
banner.innerHTML =
  '<span aria-hidden="true">⚠️</span> Fiktives Universitätsprojekt – keine echten Bestellungen.';

const skipLink = document.querySelector(".skip-link");
if (skipLink) {
  skipLink.after(banner); // skip link stays the first Tab stop
} else {
  document.body.prepend(banner);
}