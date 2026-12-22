const burger = document.querySelector(".navbar-burger");
const menu = document.getElementById(burger.dataset.target);
function toggleMenu(open) {
  burger.classList.toggle("is-active", open);
  menu.classList.toggle("is-active", open);
  burger.setAttribute("aria-expanded", String(open));
}
burger.addEventListener("click", () => toggleMenu(!menu.classList.contains("is-active")));
document.querySelectorAll(".navbar a").forEach((link) => link.addEventListener("click", () => toggleMenu(false)));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.classList.contains("is-active")) {
    toggleMenu(false);
    burger.focus();
  }
});
const copyButton = document.querySelector("[data-copy-target]");
const label = copyButton.querySelector("span");
let timer;
copyButton.addEventListener("click", async () => {
  const code = document.getElementById(copyButton.dataset.copyTarget);
  try {
    await navigator.clipboard.writeText(code.textContent);
    label.textContent = "Copied";
  } catch {
    const range = document.createRange();
    range.selectNodeContents(code);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    label.textContent = "Text selected";
    if (document.execCommand("copy")) {
      label.textContent = "Copied";
      selection.removeAllRanges();
    }
  }
  clearTimeout(timer);
  timer = setTimeout(() => {
    label.textContent = "Copy";
  }, 2000);
});
const topButton = document.getElementById("scroll-top-button");
function toggleTop() {
  topButton.classList.toggle("is-visible", window.scrollY > 420);
}
window.addEventListener("scroll", toggleTop, { passive: true });
toggleTop();
topButton.addEventListener("click", () => {
  window.scrollTo({ top: 0 });
  document.querySelector(".brand-mark").focus({ preventScroll: true });
});
const viewer = document.getElementById("viewer");
const picture = viewer.querySelector("img");
if (viewer.showModal) {
  document.querySelectorAll(".figure-panel").forEach((link) => {
    link.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      picture.src = link.href;
      picture.alt = link.querySelector("img").alt;
      document.getElementById("original").href = link.href;
      viewer.showModal();
      picture.parentElement.scrollTo(0, 0);
    });
  });
  viewer.addEventListener("click", (event) => {
    if (event.target === viewer) viewer.close();
  });
}
