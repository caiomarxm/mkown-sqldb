// Small helpers for lecture pages: copy buttons on code blocks, and highlighting
// the current section in the sidebar while scrolling.

document.querySelectorAll(".code").forEach((block) => {
  const pre = block.querySelector("pre");
  if (!pre) return;
  const btn = document.createElement("button");
  btn.className = "copy-btn";
  btn.type = "button";
  btn.textContent = "Copy";
  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(pre.innerText);
      btn.textContent = "Copied";
    } catch {
      btn.textContent = "Select + copy";
    }
    setTimeout(() => (btn.textContent = "Copy"), 1500);
  });
  block.appendChild(btn);
});

const tocLinks = [...document.querySelectorAll(".toc a[href^='#']")];
const targets = tocLinks
  .map((a) => document.getElementById(a.getAttribute("href").slice(1)))
  .filter(Boolean);

if (targets.length) {
  const setActive = () => {
    let current = targets[0];
    for (const t of targets) {
      if (t.getBoundingClientRect().top <= 120) current = t;
    }
    tocLinks.forEach((a) =>
      a.classList.toggle("active", a.getAttribute("href") === "#" + current.id)
    );
  };
  document.addEventListener("scroll", setActive, { passive: true });
  setActive();
}
