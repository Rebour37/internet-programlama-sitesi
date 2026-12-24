// Tema seçimini yerel olarak sakla; GitHub projelerini herkese açık API'den getir.
const root = document.documentElement;
const toggle = document.getElementById("theme-toggle");
let theme = "dark";
try { theme = localStorage.getItem("rebour-theme") === "light" ? "light" : "dark"; } catch {}
function applyTheme() {
  root.dataset.theme = theme;
  if (toggle) {
    toggle.textContent = theme === "dark" ? "☀" : "☾";
    toggle.setAttribute("aria-label", theme === "dark" ? "Açık temaya geç" : "Koyu temaya geç");
  }
}
applyTheme();
toggle?.addEventListener("click", () => {
  theme = theme === "dark" ? "light" : "dark";
  applyTheme();
  try { localStorage.setItem("rebour-theme", theme); } catch {}
});
const container = document.getElementById("repositories");
const projectNames = {
  "internet-programlama-sitesi": "İnternet Programlama Sitesi",
  "InternProject1": "InternProject1"
};
function createProject(repo) {
  const card = document.createElement("a");
  card.className = "card project";
  card.href = repo.html_url;
  card.target = "_blank";
  card.rel = "noopener";
  const arrow = document.createElement("span");
  arrow.className = "project-arrow"; arrow.textContent = "↗"; arrow.setAttribute("aria-hidden","true");
  const kicker = document.createElement("div");
  kicker.className = "project-kicker"; kicker.textContent = repo.language || "GITHUB";
  const name = document.createElement("h3");
  name.textContent = projectNames[repo.name] || repo.name;
  const description = document.createElement("p");
  description.textContent = repo.description || (repo.name === "internet-programlama-sitesi" ? "Bu sitenin kaynak kodu ve ders çalışması." : "Projenin kaynak kodlarını GitHub üzerinde inceleyebilirsin.");
  card.append(arrow, kicker, name, description);
  return card;
}
async function loadProjects() {
  if (!container) return;
  try {
    const response = await fetch("https://api.github.com/users/Rebour37/repos?sort=updated&per_page=12");
    if (!response.ok) throw new Error("GitHub erişilemiyor");
    const repos = await response.json();
    if (!Array.isArray(repos)) return;
    const list = repos.filter(repo => !repo.fork && !repo.archived).slice(0, 6);
    if (!list.length) return;
    const fragment = document.createDocumentFragment();
    list.forEach(repo => fragment.appendChild(createProject(repo)));
    container.replaceChildren(fragment);
  } catch { /* Bağlantı yoksa varsayılan proje kartları görünür kalır. */ }
}
loadProjects();
