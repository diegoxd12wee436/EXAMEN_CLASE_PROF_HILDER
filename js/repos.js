/* ============================================================
   repos.js — carga los repositorios reales desde la API de GitHub
   ============================================================ */

const GITHUB_USER = 'diegoxd12wee436';
const LANG_COLORS = {
  'C#': '#10B981', HTML: '#E34C26', CSS: '#563D7C', JavaScript: '#F1E05A',
  TypeScript: '#3178C6', Kotlin: '#A97BFF', Python: '#3572A5', Java: '#B07219',
};

const list = document.getElementById('repo-list');
const searchInput = document.querySelector('[data-testid="repo-search-input"]');
const countEl = document.getElementById('repo-count');
let repos = [];

function skeletons() {
  list.innerHTML = Array.from({ length: 5 }, () => `
    <div class="skeleton-row">
      <div class="sk" style="width:32px"></div>
      <div class="sk" style="width:70%"></div>
      <div class="sk" style="width:90%"></div>
      <div class="sk" style="width:80px"></div>
    </div>`).join('');
}

function render(items) {
  countEl.textContent = `[ ${items.length} REPOSITORIO${items.length === 1 ? '' : 'S'} ]`;
  if (!items.length) {
    list.innerHTML = '<p class="repo-error">Sin resultados para ese filtro.</p>';
    return;
  }
  list.innerHTML = items.map((r, i) => {
    const lang = r.language
      ? `<span class="lang-badge"><i style="background:${LANG_COLORS[r.language] || '#71717A'}"></i>${r.language}</span>`
      : '';
    return `
      <article class="repo-card" data-testid="repo-card-item">
        <span class="repo-idx">${String(i + 1).padStart(2, '0')}</span>
        <div>
          <h2 class="repo-name">${r.name} ${lang}</h2>
          <div class="repo-meta" style="margin-top:.5rem">
            <span class="stat">★ <b>${r.stargazers_count}</b></span>
            <span class="stat">⑂ <b>${r.forks_count}</b></span>
            <span class="stat">ACT. ${new Date(r.updated_at).toLocaleDateString('es-CO')}</span>
          </div>
        </div>
        <p class="repo-desc">${r.description || 'Sin descripción — explora el código directamente en GitHub.'}</p>
        <a class="repo-open" data-testid="repo-github-link" href="${r.html_url}" target="_blank" rel="noopener">ABRIR →</a>
      </article>`;
  }).join('');
}

async function loadRepos() {
  skeletons();
  try {
    const res = await fetch(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=updated`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    repos = await res.json();
    render(repos);
  } catch (err) {
    list.innerHTML = `
      <p class="repo-error"><b>Error al cargar la API de GitHub</b> (${err.message}).<br>
      Posible límite de peticiones — visítalos directamente en
      <a href="https://github.com/${GITHUB_USER}?tab=repositories" target="_blank" rel="noopener" style="color:var(--accent)">github.com/${GITHUB_USER}</a>.</p>`;
  }
}

searchInput.addEventListener('input', () => {
  const q = searchInput.value.toLowerCase();
  render(repos.filter((r) =>
    r.name.toLowerCase().includes(q) ||
    (r.language || '').toLowerCase().includes(q) ||
    (r.description || '').toLowerCase().includes(q)
  ));
});

loadRepos();
