const paperList = document.querySelector('#paper-list');
const paperCount = document.querySelector('#paper-count');
const searchInput = document.querySelector('#paper-search');
const subjectFilter = document.querySelector('#subject-filter');
const typeFilter = document.querySelector('#type-filter');

let papers = [];

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
}

function render() {
  const query = searchInput.value.trim().toLowerCase();
  const subject = subjectFilter.value;
  const type = typeFilter.value;

  const filtered = papers.filter(paper => {
    const searchable = [paper.title, paper.subject, paper.year, paper.type].join(' ').toLowerCase();
    return (!query || searchable.includes(query))
      && (!subject || paper.subject === subject)
      && (!type || paper.type === type);
  });

  paperCount.textContent = `${filtered.length} ${filtered.length === 1 ? 'file' : 'files'} mili`;
  if (!filtered.length) {
    paperList.innerHTML = '<div class="empty-state">Abhi koi file nahi mili.<br>Search ya filter change karke dobara dekhein.</div>';
    return;
  }

  paperList.innerHTML = filtered.map(paper => {
    const safeFile = encodeURI(paper.file);
    return `
      <article class="paper">
        <div>
          <h3>${escapeHtml(paper.title)}</h3>
          <div class="paper-meta">
            ${paper.subject ? `<span class="tag">${escapeHtml(paper.subject)}</span>` : ''}
            ${paper.year ? `<span class="tag">${escapeHtml(paper.year)}</span>` : ''}
            ${paper.type ? `<span class="tag tag-primary">${escapeHtml(paper.type)}</span>` : ''}
          </div>
        </div>
        <a class="button button-primary paper-download" href="${safeFile}" download target="_blank" rel="noopener">Download</a>
      </article>`;
  }).join('');
}

async function loadPapers() {
  try {
    const response = await fetch('papers/papers.json', { cache: 'no-store' });
    if (!response.ok) throw new Error('Library could not be loaded');
    papers = await response.json();
  } catch (error) {
    papers = [];
  }

  const subjects = [...new Set(papers.map(paper => paper.subject).filter(Boolean))].sort();
  subjectFilter.innerHTML = '<option value="">Sab subjects</option>' +
    subjects.map(subject => `<option value="${escapeHtml(subject)}">${escapeHtml(subject)}</option>`).join('');

  render();
}

searchInput.addEventListener('input', render);
subjectFilter.addEventListener('change', render);
typeFilter.addEventListener('change', render);

const menuButton = document.querySelector('.menu-button');
const mainNav = document.querySelector('#main-nav');
menuButton.addEventListener('click', () => {
  const open = mainNav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});
mainNav.addEventListener('click', event => {
  if (event.target.matches('a')) {
    mainNav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  }
});

document.querySelector('#year').textContent = new Date().getFullYear();
loadPapers();
