const body = document.body;
const openButton = document.querySelector("[data-sidebar-open]");
const closeButtons = document.querySelectorAll("[data-sidebar-close]");

function setSidebarOpen(isOpen) {
  body.classList.toggle("sidebar-open", isOpen);
  openButton?.setAttribute("aria-expanded", String(isOpen));
}

openButton?.addEventListener("click", () => setSidebarOpen(true));

closeButtons.forEach((button) => {
  button.addEventListener("click", () => setSidebarOpen(false));
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    setSidebarOpen(false);
  }
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 768) {
    setSidebarOpen(false);
  }
});

document.querySelectorAll("[data-accordion] .accordion-header").forEach((header) => {
  header.addEventListener("click", () => {
    const panel = header.closest("[data-accordion]");
    const isCollapsed = panel.classList.toggle("is-collapsed");
    header.setAttribute("aria-expanded", String(!isCollapsed));
  });
});
