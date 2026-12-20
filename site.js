const chinese = () => document.documentElement.lang === 'zh-CN';
const newsList = document.getElementById('news-list');
const newsToggle = document.querySelector('.news-toggle');
const recentCount = 6;
const earlierUpdates = [...newsList.children].slice(recentCount);
function setNewsExpanded(expanded) {
  if (!earlierUpdates.length) return;
  earlierUpdates.forEach(row => { row.hidden = !expanded; });
  newsList.children[recentCount - 1].classList.toggle('latest-end', !expanded);
  newsToggle.setAttribute('aria-expanded', String(expanded));
  newsToggle.hidden = false;
  const count = newsList.children.length;
  newsToggle.querySelector('span').textContent = chinese()
    ? (expanded ? '收起' : `查看全部 ${count} 条动态`)
    : (expanded ? 'Show recent only' : `View all ${count} updates`);
}
newsToggle.addEventListener('click', () => {
  setNewsExpanded(newsToggle.getAttribute('aria-expanded') !== 'true');
});

// Publication metadata is kept in author order. Asterisks indicate equal contribution.
const iclr2027 = {
  short:'ICLR 2027', name:'International Conference on Learning Representations', year:2027
};
// Label, full name, Chinese label and Chinese full name. The summary uses only the short forms.
const institutions = {
  imperial:  ['Imperial', 'Imperial College London', '帝国理工', '帝国理工学院'],
  ustc:      ['USTC', 'University of Science and Technology of China', '中科大', '中国科学技术大学'],
  meituan:   ['Meituan LongCat', 'Meituan LongCat', '美团 LongCat', '美团 LongCat'],
  tsinghua:  ['Tsinghua', 'Tsinghua University', '清华', '清华大学'],
  pku:       ['PKU', 'Peking University', '北大', '北京大学'],
  zju:       ['ZJU', 'Zhejiang University', '浙大', '浙江大学'],
  ucl:       ['UCL', 'University College London', 'UCL', '伦敦大学学院'],
  ucas:      ['UCAS', 'University of the Chinese Academy of Sciences', '国科大', '中国科学院大学'],
  fudan:     ['Fudan', 'Fudan University', '复旦', '复旦大学'],
  ecnu:      ['ECNU', 'East China Normal University', '华东师大', '华东师范大学'],
  sjtu:      ['SJTU', 'Shanghai Jiao Tong University', '上海交大', '上海交通大学'],
  travelsky: ['TravelSky', 'TravelSky Technology Limited', '中国航信', '中国民航信息网络股份有限公司'],
  hhu:       ['Hohai', 'Hohai University', '河海大学', '河海大学'],
  smu:       ['SMU', 'Singapore Management University', '新加坡管理大学', '新加坡管理大学'],
  ucsd:      ['UC San Diego', 'University of California San Diego', 'UCSD', '加州大学圣迭戈分校'],
  sii:       ['SII', 'Shanghai Innovation Institute', '上海创智', '上海创智学院'],
  cqu:       ['CQU', 'Chongqing University', '重庆大学', '重庆大学'],
  uga:       ['UGA', 'University of Georgia', '佐治亚大学', '佐治亚大学'],
  whu:       ['Wuhan', 'Wuhan University', '武大', '武汉大学'],
  cuhksz:    ['CUHK-Shenzhen', 'The Chinese University of Hong Kong, Shenzhen', '港中大（深圳）', '香港中文大学（深圳）'],
  kaust:     ['KAUST', 'King Abdullah University of Science and Technology', 'KAUST', '阿卜杜拉国王科技大学'],
  berkeley:  ['UC Berkeley', 'University of California, Berkeley', 'UC Berkeley', '加州大学伯克利分校'],
  bytedance: ['ByteDance', 'ByteDance', '字节跳动', '字节跳动'],
  buaa:      ['Beihang', 'Beihang University', '北航', '北京航空航天大学'],
  quwan:     ['Quwan', 'Quwan Group', '趣丸', '趣丸集团'],
  uw:        ['UW', 'University of Washington', '华盛顿大学', '华盛顿大学'],
  northwestern:['Northwestern', 'Northwestern University', '美国西北大学', '美国西北大学'],
  scnu:      ['SCNU', 'South China Normal University', '华南师大', '华南师范大学']
};

// Feature these partners first. TravelSky retains its last position on EGAS.
const industryPartners = new Set(['meituan', 'bytedance', 'quwan']);
const institutionMarks = {imperial:'imperial.svg', meituan:'longcat.svg'};

// Affiliation values are 1-based positions in each paper’s author list.
const papers = [
  {
    id:'2610.13755', forum:'zAy99Hyyja', venue:iclr2027, citeKey:'zhang2027mcgpo',
    title:'Matched-Context Group Policy Optimization for LLM Agent Training',
    authors:['Chenxu Zhang','Yaorui Shi','Wenlong Zhang','Jianchao Tan','Zihan Wang','Yiming Cheng'],
    affiliations:{imperial:[1], sjtu:[2,3,4], meituan:[1,2,5], tsinghua:[5,6]},
    altZh:'MCGPO 的上下文匹配、验证与策略优化流程。',
    descriptionZh:'MCGPO 比较智能体在相近任务阶段、相似状态下采取的动作，并借助其他执行轨迹的结果，学习应优先选择哪种动作。',
    image:'mcgpo.png', dimensions:[2047,974],
    alt:'MCGPO framework for context matching, verification, and policy optimization',
    description:'MCGPO compares actions taken in similar states at similar stages of a task. It uses outcomes from other rollouts to learn which action to prefer.',
    key:'zhang2026mcgpo'
  },
  {
    key:'wang2027creativebench', forum:'l9Zt4H8wXT', venue:iclr2027,
    title:'CreativeBench2.0: Benchmarking Creative Method Discovery and Foresight Toward Recursive Self-Improvement',
    authors:['Zihan Wang*','Chenxu Zhang*','Linji Hao','Zhengzhou Cai','Jinyang Wu','Zhiyuan Yao','Zhengxi Lu','Chengcheng Han','Yueqing Sun','Huichi Zhou','Junlin Liu','Xierui SONG','Yujiu Yang'],
    affiliations:{tsinghua:[1,5,13], imperial:[2], pku:[3], ustc:[4], zju:[6,7], meituan:[9,12], ucl:[10], ucas:[11]},
    affiliationSource:'OpenReview',
    image:'creativebench2.png', dimensions:[2070,1464],
    alt:'CreativeBench2.0 builds tasks from research repositories and evaluates method discovery and foresight.',
    altZh:'CreativeBench2.0 从科研代码仓库构建任务，分别评估方法发现与效果预测能力。',
    description:'Across 50 tasks, research agents try to improve one algorithmic component and predict which methods will fail when the data distribution shifts.',
    descriptionZh:'我们用 50 个任务测试科研智能体能否通过实验改进单个算法组件，以及能否在运行代码前预判哪些方法会在数据分布变化时失效。'
  },
  {
    key:'guo2027egas', forum:'yyYMYQ71BC', venue:iclr2027,
    title:'Generate Multiple Actions, Execute One: Experience-Guided Action Selection for LLM Agent Reinforcement Learning',
    authors:['Jiaxin Guo*','Haosen Dong*','Chenxu Zhang*','Muyang Yan','Run Liu','Xielyu Ni','Xin Peng','Xiaoming Wu','Zhen Dong'],
    affiliations:{fudan:[1,7,9], ustc:[2,6], imperial:[3], ecnu:[4], sjtu:[5], travelsky:[8]},
    affiliationSource:'OpenReview',
    image:'egas.png', dimensions:[1950,806],
    alt:'EGAS compares several actions and executes one. The plot shows validation success against training trajectories on ALFWorld.',
    altZh:'EGAS 与线性、树状采样的对比，以及 ALFWorld 验证成功率随训练轨迹数的变化。',
    description:'EGAS uses past outcomes to compare candidate actions and executes just one. The agent also learns from the alternatives without running a separate trajectory for each one.',
    descriptionZh:'EGAS 根据以往的执行结果比较多个候选动作，只执行其中一个。智能体还能从未执行的候选动作中学习，无需为每个动作单独跑完一条轨迹。'
  },
  {
    key:'shi2026codeocr', id:'2602.01785', doi:'10.1145/3832167',
    venue:{short:'ISSTA 2026', year:2026, journal:'Proceedings of the ACM on Software Engineering',
      volume:'3', number:'ISSTA', pages:'1740--1764', article:'ISSTA076', month:'oct'},
    title:'Seeing Is Coding: On the Effectiveness of Vision Language Models in Code Understanding',
    authors:['Yuling Shi','Chaoxiang Xie','Zhensu Sun','Yeheng Chen','Chenxu Zhang','Longfei Yun','Chengcheng Wan','Hongyu Zhang','David Lo','Xiaodong Gu'],
    affiliations:{sjtu:[1,4,10], hhu:[2], smu:[3,9], imperial:[5], ucsd:[6], ecnu:[7], sii:[7], cqu:[8]},
    image:'codeocr.png', dimensions:[2028,1264],
    alt:'CodeOCR study design showing four code understanding tasks, visual compression, rendering choices and code recovery.',
    altZh:'CodeOCR 在代码摘要、补全、克隆检测和问答四项任务中比较文本与图像输入，并分析压缩对代码还原的影响。',
    description:'With CodeOCR, Gemini 3 Pro scored 79.5% on code QA with compressed images and 74.8% with plain text. The images used one eighth as many input tokens.',
    descriptionZh:'在代码问答任务中，Gemini 3 Pro 读取 CodeOCR 压缩后的代码图像只需原文本八分之一的输入词元，准确率从 74.8% 提升到 79.5%。',
    code:'https://github.com/YerbaPage/CodeOCR'
  },
  {
    id:'2612.17933', month:'Dec 2026', key:'li2026mincpsd',
    title:'MinCPSD: Distillation of a Black-Box Model into a Thinking Model with Minimal Contrastive On-Policy Self-Distillation',
    authors:['Jiahui Li*','Chenxu Zhang*','Jin Lu','Fei Dou'],
    affiliations:{uga:[1,3,4], imperial:[2]},
    altZh:'MinCPSD 从学生自己的推理轨迹出发，只修改出错的一步。蓝线和红线分别表示 OPSD 和 MinCPSD 的目标。',
    alt:'The red MinCPSD path corrects one step of the student’s own reasoning. The blue OPSD path targets a more distant solution.',
    descriptionZh:'黑盒教师指出学生推理出错的环节。学生只需一条简短提示，就能从自己的尝试中学习，无需查看教师的完整解答。',
    image:'mincpsd-trace.png', dimensions:[1043,682],
    method:{
      image:'mincpsd-overview.svg', wide:true,
      alt:'A teacher diagnoses a failed attempt. The student compares guidance against a control note during self-distillation.',
      altZh:'学生在自蒸馏中对比教师纠错提示与对照文本。'
    },
    description:'A black-box teacher identifies where a student’s reasoning went wrong. The student uses a short hint to learn from its own attempts without seeing the teacher’s full solution.',
    code:'https://github.com/jimmylihui/MinCPSD'
  },
  {
    id:'2611.38690', month:'Nov 2026', key:'he2026teachrsi2',
    title:'TeachRSI²: Learning Structured Visual Relations for Multimodal Agent Self-Improvement',
    authors:['Ke He*','Yonghan Peng*','Chenxu Zhang*','Xiang Zhang','ZePing Tian','Yuejia Li','Zihan Tan','Qishun Yang','Bin Yang'],
    affiliations:{whu:[1,2,4,7,9], imperial:[3], cuhksz:[5], kaust:[8], berkeley:[6]},
    altZh:'交替改进智能体框架，并用经过验证的视觉样本训练模型。',
    descriptionZh:'智能体根据教师反馈改进指令和程序。模型再通过同一任务的不同视图，学习哪些答案应随视图变化，哪些应保持不变。',
    image:'teachrsi2-overview.png', dimensions:[1423,772],
    alt:'TeachRSI² alternates between improving the agent harness and training the model on verified visual examples.',
    description:'Teacher feedback helps an agent revise its instructions and programs. Training on different views of each task then teaches the model which answers should change and which should stay the same.'
  },
  {
    id:'2610.35215',
    title:'SkillLifeBench: Benchmarking Security Across the Lifecycle of Agent Skills',
    authors:['Chenxu Zhang','Zhou Liu','Wu Xin','Wentao Zhang'], month:'Oct 2026',
    affiliations:{imperial:[1], pku:[2,3,4]},
    altZh:'技能运行时与全生命周期的配对评估流程。',
    descriptionZh:'网页智能体即使选中了修复后的技能，实际运行的仍可能是旧版。SkillLifeBench 核查实际执行的版本，并评估智能体能否安全完成任务。',
    image:'life.png', dimensions:[2032,1368],
    alt:'SkillLifeBench overview: paired runtime and lifecycle evaluation',
    description:'A web agent can choose a patched skill and still run an older version. SkillLifeBench checks what actually ran and whether the agent completed the task safely.',
    code:'https://github.com/Tasselszcx/SkillLifeBench',
    key:'zhang2026skilllifebench'
  },
  {
    id:'2608.10775',
    title:'SkillLens: Visual Skill Cards for Retrieval-Augmented GUI Action Prediction and On-Policy Distillation',
    authors:['Zhou Liu*','Chenxu Zhang*','Ligang Huang','Zeli Su','Zewei Pan','Changhang Tian','Zhaoyang Han','Xing Chen','Yuanfeng Song','Wentao Zhang'], month:'Aug 2026',
    affiliations:{pku:[1,3,4,7,10], bytedance:[1,8,9], sjtu:[5], imperial:[2], buaa:[6]},
    altZh:'视觉技能卡的构建、推理时检索与 CardDistill 同策略蒸馏流程。',
    descriptionZh:'视觉技能卡将操作指令与界面截图配对。教师在训练时借助卡片指导学生，使学生在推理时无需检索卡片也能执行操作。',
    image:'skilllens-overview.png', dimensions:[2030,1156],
    alt:'Original SkillLens overview: visual skill card construction, runtime retrieval, and CardDistill on-policy distillation',
    description:'Visual skill cards pair instructions with screenshots. A teacher uses the cards during training so the student can act without retrieving them at inference time.',
    key:'liu2026skilllens'
  },
  {
    id:'2605.30058',
    title:'HEART-Bench: Do LLMs Make Persona-Consistent Decisions?',
    authors:['Weihan Peng*','Chenxu Zhang*','Qianao Wang','Yuling Shi','Heng Lian','Qihong Mao','Jiahao Pang','Chunliang Feng','Bowen Li','Xiaodong Gu'], month:'May 2026',
    affiliations:{sjtu:[1,4,5,10], imperial:[2], quwan:[3,6,9], uw:[3], scnu:[7,8]},
    altZh:'角色与情境构建、专家验证及评测样例生成流程。',
    descriptionZh:'智能体能否根据角色的记忆预测其下一步行动？HEART-Bench 隐去角色的性格档案，在 64 个情境中对 11 个角色进行测试。',
    image:'heart-overview.png', dimensions:[2020,969],
    alt:'Original HEART-Bench overview: character and scenario construction, expert validation, and evaluation instance generation',
    description:'Can an agent use a character’s memories to predict what they would do next? HEART-Bench tests 11 characters across 64 scenarios while keeping their personality profiles hidden.',
    code:'https://github.com/peng-weihan/HEART-BENCH',
    key:'peng2026heartbench'
  },
];

// Projects have their own public pages. An optional arXiv ID enables the Paper link.
const projects = [
  {
    key:'rsi-kernel', project:'https://tasselszcx.github.io/RSI-Kernel/',
    blog:'https://tasselszcx.github.io/RSI-Kernel/blog/',
    title:'RSI-Kernel: Understanding the “Recursive” in Recursive Self-Improvement: Lessons from Automated Kernel Optimization',
    authors:['Chenxu Zhang','Jianchao Tan','Jiayu Qin','Pingwei Sun','Zixu Jiang','Yuxuan Sun','Haolin Chu','Jiacheng Li','Qunchao Lin','Tao Zhang','Shipeng Bai','Chao Zhang','Kefeng Zhang','Yuchen Xie','Xunliang Cai'],
    corresponding:[1,2],
    affiliations:{meituan:[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15], imperial:[1]},
    image:'rsi-kernel-overview.png', dimensions:[1600,1665],
    alt:'RSI-Kernel searches for faster kernels on hardware, learns rules from past runs and tests their transfer across ten operators.',
    altZh:'RSI-Kernel 双循环优化框架、五类十个算子，以及等预算评测、长程搜索和策略继承实验。',
    description:'Can an agent pass its optimization experience on to its successor? RSI-Kernel tests kernel changes on hardware, then turns successes and failures into rules for the next round of search.',
    descriptionZh:'下一代智能体能继承上一代的优化经验吗？RSI-Kernel 在真实硬件上验证算子改动，再从成功和失败的尝试中提炼规则，指导下一轮搜索。'
  },
  {
    key:'memdelta', project:'https://tasselszcx.github.io/MemDelta/',
    code:'https://github.com/Tasselszcx/MemDelta', models:'https://huggingface.co/Tassels-zcx/MemDelta',
    title:'MemDelta: Learning Long-Term Parametric Memory for LLM Agents through Selective Delta-Rule Updates',
    authors:['Chenxu Zhang','Weihan Peng','Pingwei Sun','Jianchao Tan','Han Luo','Xincheng Wei','Jiaxin Guo','Yiyan Peng','Kefeng Zhang','Yuchen Xie','Xunliang Cai'],
    corresponding:[1,4],
    affiliations:{meituan:[1,3,4,6,9,10,11], imperial:[1], sjtu:[2], uw:[5], fudan:[7], northwestern:[8]},
    image:'memdelta-overview.png', dimensions:[2277,1242],
    alt:'MemDelta combines a delta-rule writer and a selective write gate, then decodes the memory into a reusable LoRA adapter.',
    altZh:'MemDelta 的训练过程、Delta 规则写入器、选择性写入门和可复用的 LoRA 适配器。',
    description:'MemDelta separates what to revise from how strongly to write it. Across sessions, an agent can update a changed preference while preserving unrelated facts in a fixed 352 KiB memory.',
    descriptionZh:'用户改变一项偏好时，智能体怎样记住这次变化，又保留其他事实？MemDelta 分别学习要修改的内容和写入强度，跨会话记忆始终保持在 352 KiB。'
  }
];
const entriesByKey = new Map([...papers, ...projects].map(entry => [entry.key, entry]));

const escapeHTML = value => value.replace(/[&<>"']/g, ch => ({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
})[ch]);

function paperURL(paper) {
  if (paper.doi) return 'https://doi.org/' + paper.doi;
  return paper.forum ? 'https://openreview.net/forum?id=' + paper.forum : 'https://arxiv.org/abs/' + paper.id;
}

function citation(paper) {
  const title = paper.title.replace('TeachRSI²', 'TeachRSI{$^2$}');
  const venue = paper.venue;
  const publication = venue?.journal ? [
    '  journal={' + venue.journal + '},',
    '  volume={' + venue.volume + '},',
    '  number={' + venue.number + '},',
    '  articleno={' + venue.article + '},',
    '  pages={' + venue.pages + '},',
    '  month=' + venue.month + ',',
    '  doi={' + paper.doi + '},'
  ] : [venue ? '  booktitle={' + venue.name + '},' : '  journal={arXiv preprint arXiv:' + paper.id + '},'];
  return [
    '@' + (venue && !venue.journal ? 'inproceedings' : 'article') + '{' + (paper.citeKey || paper.key) + ',',
    '  title={{' + title + '}},',
    '  author={' + paper.authors.map(a => a.replace('*', '')).join(' and ') + '},',
    ...publication,
    '  year={' + (venue ? venue.year : '20' + paper.id.slice(0, 2)) + '},',
    '  url={' + paperURL(paper) + '}',
    '}'
  ].join('\n');
}

function authorName(author, corresponding) {
  const name = escapeHTML(author.replace('*', ''));
  const mark = (author.endsWith('*') ? '<sup>*</sup>' : '') + (corresponding ? '<sup>†</sup>' : '');
  const tag = name === 'Chenxu Zhang' ? 'strong' : 'span';
  return '<' + tag + '>' + name + mark + '</' + tag + '>';
}

// Each institution is included once, even when several authors share it.
function affiliationRow(paper) {
  if (!paper.affiliations) return '';
  const entries = Object.entries(paper.affiliations).sort(([a], [b]) =>
    Number(industryPartners.has(b)) - Number(industryPartners.has(a))
  );
  const mark = key => {
    const file = institutionMarks[key] || 'affiliations/' + key + '.png';
    return `<img src="assets/logos/${file}" alt="" width="18" height="18" loading="lazy">`;
  };
  const labels = entries.slice(0, 4).map(([key], i) => {
    const [name, , zh] = institutions[key];
    return `<span class="org-name" data-position="${i+1}">${mark(key)}<span data-zh="${escapeHTML(zh)}">${escapeHTML(name)}</span></span>`;
  }).join('');
  const rows = entries.map(([key, indices]) => {
    const [,name, ,zh] = institutions[key];
    const authors = indices.map(i => escapeHTML(paper.authors[i-1].replace('*',''))).join(', ');
    return `<li>${mark(key)}<div><span data-zh="${escapeHTML(zh)}">${escapeHTML(name)}</span>
      <span class="org-authors" lang="en">${authors}</span></div></li>`;
  }).join('');
  const source = paper.affiliationSource === 'OpenReview'
    ? `<a class="org-source" href="${paperURL(paper)}" data-zh="查看 OpenReview 所列作者单位 ↗">Affiliations listed on OpenReview ↗</a>`
    : '';
  const more = n => entries.length > n ? '+' + (entries.length - n) : '';
  return `<details class="paper-orgs">
    <summary>
      <span class="sr-only" data-zh="作者单位，${entries.length} 家">Author affiliations, ${entries.length} institutions</span>
      ${labels}
      <span class="org-more" aria-hidden="true">
        <span class="more-wide">${more(4)}</span><span class="more-narrow">${more(3)}</span><span class="more-small">${more(2)}</span>
        <svg viewBox="0 0 16 16" width="14" height="14"><path d="m3 6 5 5 5-5"/></svg>
      </span>
    </summary>
    <div class="org-panel"><ul>${rows}</ul>${source}</div>
  </details>`;
}

const paperList = document.querySelector('#papers');
const icon = {
  project: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.2" ry="9.5"/><path d="M2.5 12h19"/></svg>',
  blog: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5v15h15v-6M4 5h7M8 16l1-4 10-10 3 3-10 10zM17 4l3 3"/></svg>',
  models: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10"/></svg>',
  paper: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3h10l4 4v14H5zM14 3v5h5M9 12h6M9 16h6"/></svg>',
  arxiv: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 4 15 16M5 20 19 4M3 10l7 8"/></svg>',
  pdf: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></svg>',
  code: '<img src="assets/logos/github.svg" alt="" width="15" height="15">',
  cite: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3H7c-1 0-2 1-2 3v3q0 3-3 3 3 0 3 3v3c0 2 1 3 2 3h2M15 3h2c1 0 2 1 2 3v3q0 3 3 3-3 0-3 3v3c0 2-1 3-2 3h-2"/></svg>',
  expand: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6m0-6-7 7m-3 9H4v-6m0 6 7-7"/></svg>',
  copy: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/></svg>'
};

function renderResources(p) {
  if (p.project) {
    return `<div class="paper-links">
      <a href="${p.project}" data-zh="{0}项目主页">${icon.project}Project</a>
      ${p.id ? `<a href="${paperURL(p)}" data-zh="{0}论文">${icon.paper}Paper</a>` : ''}
      ${p.blog ? `<a href="${p.blog}" data-zh="{0}技术博客">${icon.blog}Blog</a>` : ''}
      ${p.code ? `<a href="${p.code}" data-zh="{0}代码">${icon.code}Code</a>` : ''}
      ${p.models ? `<a href="${p.models}" data-zh="{0}模型权重">${icon.models}Models</a>` : ''}
    </div>`;
  }
  const paperUrl = paperURL(p);
  const pdfUrl = p.forum ? 'https://openreview.net/pdf?id=' + p.forum : 'https://arxiv.org/pdf/' + p.id;
  const status = p.doi ? '<span data-zh="已发表">Published</span>' : '<span data-zh="已录用">Accepted</span>';
  const venueLine = p.venue
    ? `<strong class="venue">${escapeHTML(p.venue.short)}</strong> ${status}`
    : `<time datetime="20${p.id.slice(0, 2)}-${p.id.slice(2, 4)}">${p.month}</time>`;
  return `<p class="paper-date${p.venue ? ' peer-reviewed' : ''}">${venueLine}</p>
    <div class="paper-links">
      ${p.forum ? `<a href="${paperUrl}">${icon.paper}OpenReview</a>` : `<a href="${paperUrl}">${icon.paper}${p.doi ? 'ACM' : 'arXiv'}</a>`}
      <a href="${pdfUrl}">${icon.pdf}PDF</a>
      ${(p.forum || p.doi) && p.id ? `<a href="https://arxiv.org/abs/${p.id}">${icon.arxiv}arXiv</a>` : ''}
      ${p.code ? `<a href="${p.code}" data-zh="{0}代码">${icon.code}Code</a>` : ''}
      <button class="citation-toggle" type="button" aria-expanded="false" aria-controls="cite-${p.key}">${icon.cite}BibTeX</button>
    </div>`;
}

function renderPaper(p) {
  const title = escapeHTML(p.title);
  const url = p.project || paperURL(p);
  return `<article class="paper" id="${p.key}">
    <div class="paper-image">
      <button class="overview-button" type="button" data-overview="${p.key}" aria-label="Enlarge overview: ${title}" data-zh-label="放大论文概览图：${title}">
        ${p.venue ? `<span class="venue-ribbon" lang="en" aria-hidden="true">${escapeHTML(p.venue.short)}</span>` : ''}
        <span class="overview-frame">
          <img src="assets/${p.image}" alt="${escapeHTML(p.alt)}" data-zh-alt="${escapeHTML(p.altZh)}" loading="lazy" width="${p.dimensions[0]}" height="${p.dimensions[1]}">
        </span>
        <span class="zoom" aria-hidden="true">${icon.expand}</span>
      </button>
    </div>
    <div class="paper-content">
      <h3 class="paper-title" lang="en"><a href="${url}">${title}</a></h3>
      <p class="authors" lang="en">${p.authors.map((name,i) => authorName(name, p.corresponding?.includes(i+1))).join(', ')}</p>
      ${affiliationRow(p)}
      <p class="paper-desc" data-zh="${escapeHTML(p.descriptionZh)}">${escapeHTML(p.description)}</p>
      <div class="paper-footer">${renderResources(p)}</div>
    </div>
    ${p.project ? '' : `<div class="citation" id="cite-${p.key}" hidden>
      <div class="citation-top"><span data-zh="引用信息">Bibliographic citation</span><button type="button" class="copy" data-zh="{0} 复制 BibTeX">${icon.copy} Copy BibTeX</button></div>
      <pre tabindex="0">${escapeHTML(citation(p))}</pre>
      <span class="copy-status" role="status"></span>
    </div>`}
  </article>`;
}

// Stable grouping keeps new preprints below the peer-reviewed papers.
const published = papers.filter(paper => paper.venue);
const preprints = papers.filter(paper => !paper.venue);
function renderGroup(entries, name, zh) {
  if (!entries.length) return '';
  const note = entries.some(p => p.corresponding)
    ? '<span class="group-note" data-zh="† 通讯作者">† Corresponding author</span>' : '';
  return `<div class="publication-group" role="group" aria-label="${name}" data-zh-label="${zh}">
    <div class="group-label"><span data-zh="${zh}">${name}</span><span class="group-count">${entries.length}</span>${note}</div>
    ${entries.map(renderPaper).join('')}
  </div>`;
}
paperList.innerHTML = renderGroup(published, 'Accepted', '已录用与已发表') +
  renderGroup(projects, 'Research projects', '研究项目') +
  renderGroup(preprints, 'Preprints', '预印本');

const viewButtons = document.querySelectorAll('.paper-tools .view-switch button');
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
      status.textContent = chinese() ? '引用已复制。' : 'Citation copied.';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(pre);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = chinese() ? '已选中引用，请使用浏览器的复制功能。' : 'Citation selected. Use your browser’s Copy command.';
    }
    setTimeout(() => { status.textContent = ''; }, 3000);
  });
});

const dialog = document.createElement('dialog');
dialog.className = 'overview-dialog';
dialog.setAttribute('aria-labelledby', 'overview-title');
dialog.innerHTML = `
  <div class="dialog-header"><h2 id="overview-title" lang="en"></h2><button type="button" aria-label="Close overview" data-zh-label="关闭概览图">×</button></div>
  <div class="view-switch figure-switch" role="group" aria-label="Paper figures" data-zh-label="论文插图" hidden>
    <button type="button" data-figure="concept" data-zh="图 1 · 核心思路">Fig. 1 · Concept</button>
    <button type="button" data-figure="method" data-zh="图 3 · 训练流程">Fig. 3 · Method</button>
  </div>
  <div class="overview-viewport" aria-labelledby="overview-title"><img alt=""></div>
  <p class="pan-hint" data-zh="↔ 左右滑动查看完整示意图">↔ Scroll sideways to explore the diagram</p>
  <a class="open-original" data-zh="查看原图" target="_blank" rel="noopener">View full-size image</a>`;
document.body.append(dialog);
const viewport = dialog.querySelector('.overview-viewport');
function updateOverviewScroll() {
  const scrollable = viewport.scrollWidth > viewport.clientWidth;
  dialog.querySelector('.pan-hint').hidden = !scrollable;
  viewport.tabIndex = scrollable ? 0 : -1;
}
new ResizeObserver(updateOverviewScroll).observe(viewport);
const figureSwitch = dialog.querySelector('.figure-switch');
let activePaper;
function showFigure(name) {
  const figure = name === 'method' ? activePaper.method : activePaper;
  figureSwitch.querySelectorAll('button').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.figure === name));
  });
  viewport.classList.toggle('wide', Boolean(figure.wide));
  const image = viewport.querySelector('img');
  image.alt = chinese() ? figure.altZh : figure.alt;
  image.src = 'assets/' + figure.image;
  dialog.querySelector('.open-original').href = image.src;
  viewport.scrollLeft = 0;
  updateOverviewScroll();
}
figureSwitch.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (button) showFigure(button.dataset.figure);
});
paperList.querySelectorAll('.overview-button').forEach(button => {
  button.addEventListener('click', () => {
    activePaper = entriesByKey.get(button.dataset.overview);
    dialog.querySelector('h2').textContent = activePaper.title;
    figureSwitch.hidden = !activePaper.method;
    showFigure('concept');
    dialog.showModal();
    updateOverviewScroll();
  });
});
dialog.querySelector('.dialog-header button').addEventListener('click', () => dialog.close());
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

// Use the existing links, icons and emphasis in both languages. {0}, {1}, …
// refer to child elements in the English markup, in their original order.
const languageButton = document.querySelector('.language');
const languageKey = 'homepage-language';
const translations = [...document.querySelectorAll('[data-zh]')].map(element => {
  const en = [...element.childNodes];
  const children = [...element.children];
  const zh = element.dataset.zh.split(/\{(\d+)\}/).map((part, i) =>
    i % 2 ? children[Number(part)] : part
  );
  return {element, en, zh};
});
const attributes = [];
for (const [key, attr] of [['zhLabel', 'aria-label'], ['zhAlt', 'alt']]) {
  document.querySelectorAll('[' + attr + ']').forEach(element => {
    if (element.dataset[key]) {
      attributes.push({element, attr, en:element.getAttribute(attr), zh:element.dataset[key]});
    }
  });
}
const dates = [...document.querySelectorAll('time[datetime]')].map(element => {
  const [year, month, day] = element.dateTime.split('-').map(Number);
  return {element, en:element.textContent, zh:year + '年' + month + '月' + (day ? day + '日' : '')};
});

function preferredLanguage() {
  const requested = new URLSearchParams(location.search).get('lang');
  if (requested === 'zh' || requested === 'en') return requested;
  try {
    return localStorage.getItem(languageKey) === 'zh' ? 'zh' : 'en';
  } catch {
    return 'en';
  }
}

function applyLanguage(lang) {
  const zh = lang === 'zh';
  if (zh !== chinese()) {
    document.documentElement.lang = zh ? 'zh-CN' : 'en';
    document.title = zh ? '张宸旭 · Chenxu Zhang' : 'Chenxu Zhang · 张宸旭';
    for (const item of translations) item.element.replaceChildren(...item[lang]);
    for (const item of attributes) item.element.setAttribute(item.attr, item[lang]);
    for (const item of dates) item.element.textContent = item[lang];
    document.querySelectorAll('.copy-status').forEach(el => { el.textContent = ''; });
  }
  languageButton.lang = zh ? 'en' : 'zh-CN';
  languageButton.setAttribute('aria-label', zh ? 'Switch to English' : '切换到中文');
  languageButton.querySelector('span').textContent = zh ? 'EN' : '中文';
  setNewsExpanded(newsToggle.getAttribute('aria-expanded') === 'true');
}

languageButton.addEventListener('click', () => {
  // Keep the current item in view if preceding paragraphs change height.
  const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  const items = document.querySelectorAll('main section, .news li:not([hidden]), .entry, .paper');
  const current = [...items].filter(el => el.getBoundingClientRect().top < 130).pop();
  const top = current?.getBoundingClientRect().top;
  const lang = chinese() ? 'en' : 'zh';
  applyLanguage(lang);
  try {
    localStorage.setItem(languageKey, lang);
  } catch {
    // A URL can carry the preference even if browser storage is disabled.
  }
  const url = new URL(location.href);
  url.searchParams.set('lang', lang);
  history.replaceState(history.state, '', url);
  if (atEnd) window.scrollTo({top:document.documentElement.scrollHeight, behavior:'instant'});
  else if (current) window.scrollBy({top:current.getBoundingClientRect().top - top, behavior:'instant'});
  updateSection();
});

window.addEventListener('popstate', () => applyLanguage(preferredLanguage()));
applyLanguage(preferredLanguage());
languageButton.hidden = false;
updateSection();
