import { readFileSync, writeFileSync } from "node:fs";

const html = readFileSync("home.html", "utf8");
const css = html.match(/<style>([\s\S]*?)<\/style>/)[1];
const camel = (s) => s.replace(/-(\w)/g, (_, c) => c.toUpperCase());

const styleObject = (_, text) => {
  const pairs = text.split(";").filter((p) => p.trim()).map((p) => {
    const [key, ...rest] = p.split(":");
    const name = key.trim().startsWith("--") ? key.trim() : camel(key.trim());
    return `"${name}": "${rest.join(":").trim()}"`;
  });
  return `style={{ ${pairs.join(", ")} }}`;
};

const body = html
  .slice(html.indexOf("<header"), html.lastIndexOf("</footer>") + 9)
  .replace(/<!--[\s\S]*?-->/g, "")
  .replace(/(\s)class=/g, "$1className=")
  .replace(/(\s)((?!aria-|data-)[a-z]+(?:-[a-z]+)+)=/g, (_, s, a) => `${s}${camel(a)}=`)
  .replace(/style="([^"]*)"/g, styleObject)
  .replace(/<a\b([^>]*?)href="(\/[^"]*)"([\s\S]*?)<\/a>/g, "<Link$1to=\"$2\"$3</Link>");

const page = `import { useEffect } from "react";
import { Link } from "react-router";
import "./Landing.css";

export default function Landing() {
  useEffect(() => {
    const $ = (id) => document.getElementById(id);
    const menu = $("mobileMenu");
    const button = $("mobileMenuBtn");
    const setOpen = (open) => {
      menu.classList.toggle("hidden", !open);
      $("menuOpenIcon").classList.toggle("hidden", open);
      $("menuCloseIcon").classList.toggle("hidden", !open);
      button.setAttribute("aria-expanded", String(open));
    };
    button.onclick = () => setOpen(menu.classList.contains("hidden"));
    menu.onclick = (e) => e.target.closest("a") && setOpen(false);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const countUp = (el) => {
      const target = Number(el.dataset.target);
      const start = performance.now();
      const step = (now) => {
        const p = Math.min(Math.max((now - start) / 1100, 0), 1);
        el.textContent = Math.round(target * (1 - (1 - p) ** 3)).toLocaleString();
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach(({ target }) => {
        target.classList.add("is-visible");
        if (target.id === "dashboardPreview") {
          target.classList.add("preview-animated");
          if (!reduced) target.querySelectorAll("[data-target]").forEach(countUp);
        }
        observer.unobserve(target);
      });
    }, { threshold: 0.14 });
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div id="top" className="min-h-screen overflow-x-clip">
${body}
    </div>
  );
}
`;

writeFileSync("src/pages/Landing.jsx", page);
writeFileSync("src/pages/Landing.css", "html { scroll-behavior: smooth; }\n" + css);
console.log("Created src/pages/Landing.jsx and Landing.css");
