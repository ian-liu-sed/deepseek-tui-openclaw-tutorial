(() => {
  const navLinks = document.querySelectorAll(".main-nav a");
  const current = window.location.pathname.replace(/\\/g, "/");

  navLinks.forEach((link) => {
    const href = link.getAttribute("href");
    if (!href) return;
    const normalized = href.startsWith("./") ? href.slice(1) : href;
    if (current.endsWith(normalized) || (normalized === "index.html" && /\/$/.test(current))) {
      link.classList.add("active");
    }
  });
})();
