const menu = document.querySelector('#menu');
const toggle = document.querySelector('.menu-toggle');
function setMenu(open) {
  menu.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Menüyü kapat' : 'Menüyü aç');
}
toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
document.querySelector('#year').textContent = new Date().getFullYear();

// Herkese açık GitHub API: anahtar veya sunucu gerekmez.
const username = 'Rebour37';
const container = document.querySelector('#repositories');
function element(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined) el.textContent = text;
  return el;
}
function fallback(message) {
  const card = element('div', 'repo-card');
  card.append(element('p', '', message));
  const link = element('a', 'text-link', 'GitHub depolarına git ↗');
  link.href = `https://github.com/${username}?tab=repositories`;
  link.target = '_blank'; link.rel = 'noopener noreferrer';
  card.append(link); container.replaceChildren(card);
}
async function loadRepos() {
  try {
    const response = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&direction=desc&per_page=100`);
    if (!response.ok) throw new Error('GitHub API error');
    const repos = (await response.json()).filter(r => !r.fork && !r.archived).slice(0, 6);
    if (!repos.length) return fallback('Şu anda listelenecek herkese açık proje bulunamadı.');
    container.replaceChildren();
    repos.forEach(repo => {
      const card = element('a', 'repo-card');
      card.href = `https://github.com/${username}/${encodeURIComponent(repo.name)}`;
      card.target = '_blank'; card.rel = 'noopener noreferrer';
      const name = element('div', 'repo-name');
      name.append(element('span', '', repo.name), element('span', '', '↗'));
      const description = element('p', '', repo.description || 'Projenin kaynak kodlarını GitHub üzerinde inceleyebilirsin.');
      const meta = element('div', 'repo-meta');
      meta.append(element('span', '', repo.language || 'Proje'), element('span', '', `★ ${repo.stargazers_count}`));
      card.append(name, description, meta); container.append(card);
    });
  } catch (error) {
    fallback('Projeler şu anda otomatik yüklenemedi. Tüm depoları GitHub profilimden inceleyebilirsin.');
  }
}
loadRepos();
