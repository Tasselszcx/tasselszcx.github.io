const newsList = document.getElementById('news-list');
const newsToggle = document.querySelector('.news-toggle');
const recentCount = 6;
const earlierUpdates = [...newsList.children].slice(recentCount);
if (earlierUpdates.length) {
  function setNewsExpanded(expanded) {
    earlierUpdates.forEach(row => { row.hidden = !expanded; });
    newsList.children[recentCount - 1].classList.toggle('latest-end', !expanded);
    newsToggle.setAttribute('aria-expanded', String(expanded));
    newsToggle.querySelector('span').textContent = expanded
      ? 'Show recent only'
      : 'View all ' + newsList.children.length + ' updates';
  }
  newsToggle.hidden = false;
  setNewsExpanded(false);
  newsToggle.addEventListener('click', () => {
    setNewsExpanded(newsToggle.getAttribute('aria-expanded') !== 'true');
  });
}

// Publication metadata is kept in author order. Asterisks indicate equal contribution.
const papers = [
  {
    id:'2612.17933', month:'Dec 2026', key:'li2026mincpsd',
    title:'MinCPSD: Distillation of a Black-Box Model into a Thinking Model with Minimal Contrastive On-Policy Self-Distillation',
    authors:['Jiahui Li*','Chenxu Zhang*','Jin Lu','Fei Dou'],
    image:'mincpsd-overview.svg', dimensions:[3579,1038],
    alt:'A teacher diagnoses a failed attempt. The student compares guidance against a control note during self-distillation.',
    description:'A black-box teacher identifies where a student’s reasoning went wrong. The student uses a short hint to learn from its own attempts without seeing the teacher’s full solution.',
    code:'https://github.com/jimmylihui/MinCPSD'
  },
  {
    id:'2611.38690', month:'Nov 2026', key:'he2026teachrsi2',
    title:'TeachRSI²: Learning Structured Visual Relations for Multimodal Agent Self-Improvement',
    authors:['Ke He*','Yonghan Peng*','Chenxu Zhang*','Xiang Zhang','ZePing Tian','Yuejia Li','Zihan Tan','Qishun Yang','Bin Yang'],
    image:'teachrsi2-overview.png', dimensions:[1423,772],
    alt:'TeachRSI² alternates between improving the agent harness and training the model on verified visual examples.',
    description:'Teacher feedback helps an agent revise its instructions and programs. Training on different views of each task then teaches the model which answers should change and which should stay the same.'
  },
  {id:'2610.35215', title:'SkillLifeBench: Benchmarking Security Across the Lifecycle of Agent Skills', authors:['Chenxu Zhang','Zhou Liu','Wu Xin','Wentao Zhang'], month:'Oct 2026', image:'life.png', dimensions:[2032,1368], alt:'SkillLifeBench overview: paired runtime and lifecycle evaluation', description:'A web agent can choose a patched skill and still run an older version. SkillLifeBench checks what actually ran and whether the agent completed the task safely.', code:'https://github.com/Tasselszcx/SkillLifeBench', key:'zhang2026skilllifebench'},
  {id:'2610.13755', title:'Matched-Context Group Policy Optimization for LLM Agent Training', authors:['Chenxu Zhang','Yaorui Shi','Wenlong Zhang','Jianchao Tan','Zihan Wang','Yiming Cheng'], month:'Oct 2026', image:'mcgpo.png', dimensions:[2047,974], alt:'MCGPO framework for context matching, verification, and policy optimization', description:'MCGPO compares actions taken in similar states at similar stages of a task. It uses outcomes from other rollouts to learn which action to prefer.', key:'zhang2026mcgpo'},
  {id:'2608.10775', title:'SkillLens: Visual Skill Cards for Retrieval-Augmented GUI Action Prediction and On-Policy Distillation', authors:['Zhou Liu*','Chenxu Zhang*','Ligang Huang','Zeli Su','Zewei Pan','Changhang Tian','Zhaoyang Han','Xing Chen','Yuanfeng Song','Wentao Zhang'], month:'Aug 2026', image:'skilllens-overview.png', dimensions:[2030,1156], alt:'Original SkillLens overview: visual skill card construction, runtime retrieval, and CardDistill on-policy distillation', description:'Visual skill cards pair instructions with screenshots. A teacher uses the cards during training so the student can act without retrieving them at inference time.', key:'liu2026skilllens'},
  {id:'2605.30058', title:'HEART-Bench: Do LLMs Make Persona-Consistent Decisions?', authors:['Weihan Peng*','Chenxu Zhang*','Qianao Wang','Yuling Shi','Heng Lian','Qihong Mao','Jiahao Pang','Chunliang Feng','Bowen Li','Xiaodong Gu'], month:'May 2026', image:'heart-overview.png', dimensions:[2020,969], alt:'Original HEART-Bench overview: character and scenario construction, expert validation, and evaluation instance generation', description:'Can an agent use a character’s memories to predict what they would do next? HEART-Bench tests 11 characters across 64 scenarios while keeping their personality profiles hidden.', code:'https://github.com/peng-weihan/HEART-BENCH', key:'peng2026heartbench'},
];

const escapeHTML = value => value.replace(/[&<>"']/g, ch => ({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
})[ch]);

function citation(paper) {
  const title = paper.title.replace('TeachRSI²', 'TeachRSI{$^2$}');
  return [
    '@article{' + paper.key + ',',
    '  title={{' + title + '}},',
    '  author={' + paper.authors.map(a => a.replace('*', '')).join(' and ') + '},',
    '  journal={arXiv preprint arXiv:' + paper.id + '},',
    '  year={2026},',
    '  url={https://arxiv.org/abs/' + paper.id + '}',
    '}'
  ].join('\n');
}

function authorName(author) {
  const name = escapeHTML(author.replace('*', ''));
  const mark = author.endsWith('*') ? '<sup>*</sup>' : '';
  return name === 'Chenxu Zhang' ? '<strong>' + name + mark + '</strong>' : name + mark;
}

const paperList = document.querySelector('#papers');
const icon = {
  paper: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3h10l4 4v14H5zM14 3v5h5M9 12h6M9 16h6"/></svg>',
  pdf: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></svg>',
  code: '<img src="assets/logos/github.svg" alt="" width="15" height="15">',
  cite: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3H7c-1 0-2 1-2 3v3q0 3-3 3 3 0 3 3v3c0 2 1 3 2 3h2M15 3h2c1 0 2 1 2 3v3q0 3 3 3-3 0-3 3v3c0 2-1 3-2 3h-2"/></svg>',
  expand: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6m0-6-7 7m-3 9H4v-6m0 6 7-7"/></svg>',
  copy: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/></svg>'
};

paperList.innerHTML = papers.map(p => {
  const title = escapeHTML(p.title);
  const paperUrl = 'https://arxiv.org/abs/' + p.id;
  return `<article class="paper" id="${p.key}">
    <div class="paper-image">
      <button class="overview-button" type="button" data-overview="${p.id}" aria-label="Enlarge overview: ${title}">
        <img src="assets/${p.image}" alt="${escapeHTML(p.alt)}" loading="lazy" width="${p.dimensions[0]}" height="${p.dimensions[1]}">
        <span class="zoom" aria-hidden="true">${icon.expand}</span>
      </button>
    </div>
    <div class="paper-content">
      <h3 class="paper-title"><a href="${paperUrl}">${title}</a></h3>
      <p class="authors">${p.authors.map(authorName).join(', ')}</p>
      <p class="paper-date"><em>arXiv preprint</em> <span aria-hidden="true">·</span> ${p.month}</p>
      <div class="paper-links">
        <a href="${paperUrl}">${icon.paper}Paper</a>
        <a href="https://arxiv.org/pdf/${p.id}">${icon.pdf}PDF</a>
        ${p.code ? `<a href="${p.code}">${icon.code}Code</a>` : ''}
        <button class="citation-toggle" type="button" aria-expanded="false" aria-controls="cite-${p.key}">${icon.cite}BibTeX</button>
      </div>
      <p class="paper-desc">${escapeHTML(p.description)}</p>
    </div>
    <div class="citation" id="cite-${p.key}" hidden>
      <div class="citation-top"><span>Bibliographic citation</span><button type="button" class="copy">${icon.copy} Copy BibTeX</button></div>
      <pre tabindex="0">${escapeHTML(citation(p))}</pre>
      <span class="copy-status" role="status"></span>
    </div>
  </article>`;
}).join('');

const viewButtons = document.querySelectorAll('.view-switch button');
function switchView(view) {
  paperList.classList.toggle('list-view', view === 'list');
  viewButtons.forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.view === view));
  });
}
viewButtons.forEach(button => {
  button.addEventListener('click', () => switchView(button.dataset.view));
});

paperList.querySelectorAll('.citation-toggle').forEach(button => {
  button.addEventListener('click', () => {
    const box = document.getElementById(button.getAttribute('aria-controls'));
    box.hidden = !box.hidden;
    button.setAttribute('aria-expanded', String(!box.hidden));
  });
});

paperList.querySelectorAll('.copy').forEach(button => {
  button.addEventListener('click', async () => {
    const box = button.closest('.citation');
    const status = box.querySelector('.copy-status');
    const pre = box.querySelector('pre');
    try {
      await navigator.clipboard.writeText(pre.textContent);
      status.textContent = 'Citation copied.';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(pre);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = 'Citation selected. Use your browser’s Copy command.';
    }
    setTimeout(() => { status.textContent = ''; }, 3000);
  });
});

const dialog = document.createElement('dialog');
dialog.className = 'overview-dialog';
dialog.setAttribute('aria-labelledby', 'overview-title');
dialog.innerHTML = '<div class="dialog-header"><h2 id="overview-title"></h2><button type="button" aria-label="Close overview">×</button></div><img alt=""><a class="open-original" target="_blank" rel="noopener">View full-size image</a>';
document.body.append(dialog);
paperList.querySelectorAll('.overview-button').forEach(button => {
  button.addEventListener('click', () => {
    const paper = papers.find(p => p.id === button.dataset.overview);
    dialog.querySelector('h2').textContent = paper.title;
    dialog.querySelector('img').src = 'assets/' + paper.image;
    dialog.querySelector('img').alt = paper.alt;
    dialog.querySelector('.open-original').href = 'assets/' + paper.image;
    dialog.showModal();
  });
});
dialog.querySelector('button').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', e => {
  if (e.target !== dialog) return;
  const r = dialog.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
});

const menu = document.querySelector('.menu');
const nav = document.querySelector('.nav');
const links = [...document.querySelectorAll('.nav-links a')];
const sections = links.map(a => document.getElementById(a.hash.slice(1)));
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('is-open', open);
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
document.addEventListener('click', e => {
  if (!nav.contains(e.target) || e.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('is-open')) {
    setMenu(false);
    menu.focus();
  }
});
function updateSection() {
  const end = Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight - 2;
  let current = sections.filter(s => s.getBoundingClientRect().top < 130).pop() || sections[0];
  if (end) {
    const target = sections.find(section => '#' + section.id === location.hash);
    const top = target?.getBoundingClientRect().top;
    current = target && top >= 0 && top < window.innerHeight ? target : sections.at(-1);
  }
  links.forEach(link => {
    const active = link.hash === '#' + current.id;
    if (active && !link.hasAttribute('aria-current')) link.setAttribute('aria-current', 'location');
    else if (!active) link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', updateSection, {passive:true});
window.addEventListener('hashchange', updateSection);
window.addEventListener('resize', updateSection);
window.addEventListener('load', updateSection);
updateSection();
