// Left drawer menu for the top bar defined in observablehq.config.js.
// Wide screens: the drawer pushes the page to the right. Narrow screens: it slides over the page with a scrim.
// While open, Tab stays inside the drawer; Escape, the close button, a click outside, or choosing a page closes it,
// and focus returns to the menu button.
const button = document.querySelector(".site-menu-button");
const drawer = document.getElementById("site-menu");

if (button && drawer) {
  const html = document.documentElement;
  // Move the drawer out of the fixed header so it can span the full viewport height.
  document.body.append(drawer);
  const scrim = document.createElement("div");
  scrim.className = "site-scrim";
  document.body.append(scrim);

  const here = location.pathname.replace(/\.html$/, "").replace(/\/index$/, "/") || "/";
  for (const a of drawer.querySelectorAll("a")) {
    const target = new URL(a.href, location.href);
    if (!target.hash && target.pathname.replace(/\.html$/, "") === here) a.setAttribute("aria-current", "page");
  }

  const focusables = () => [...drawer.querySelectorAll("a[href], button")];
  const isOpen = () => html.classList.contains("site-menu-open");

  const setOpen = (open, {returnFocus = true} = {}) => {
    html.classList.toggle("site-menu-open", open);
    button.setAttribute("aria-expanded", String(open));
    if (open) {
      drawer.removeAttribute("inert");
      // Wait for the drawer to become visible before moving focus into it.
      requestAnimationFrame(() => (drawer.querySelector("[aria-current]") ?? drawer.querySelector(".drawer-close")).focus());
    } else {
      drawer.setAttribute("inert", "");
      if (returnFocus) button.focus();
    }
  };
  drawer.setAttribute("inert", "");

  button.addEventListener("click", () => setOpen(!isOpen()));
  drawer.querySelector(".drawer-close")?.addEventListener("click", () => setOpen(false));
  scrim.addEventListener("click", () => setOpen(false));
  drawer.addEventListener("click", (event) => {
    if (event.target.closest("a")) setOpen(false, {returnFocus: false});
  });
  document.addEventListener("click", (event) => {
    if (isOpen() && !drawer.contains(event.target) && !button.contains(event.target)) setOpen(false, {returnFocus: false});
  });
  document.addEventListener("keydown", (event) => {
    if (!isOpen()) return;
    if (event.key === "Escape") {
      event.preventDefault();
      setOpen(false);
    } else if (event.key === "Tab") {
      const items = focusables();
      const first = items[0], last = items[items.length - 1];
      if (event.shiftKey && (document.activeElement === first || !drawer.contains(document.activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !drawer.contains(document.activeElement))) {
        event.preventDefault();
        first.focus();
      }
    }
  });
}
