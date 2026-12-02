// Theme toggle
const themeToggle = document.getElementById('themeToggle');
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    document.documentElement.classList.toggle('dark');
  });
}

// Experience Pipeline Inspector
const stages = [
  {
    code: 'NODE_01 // FEB 2026 – MAY 2026',
    title: 'Operations & Seller Onboarding Intern — DropDash Technologies Pvt Ltd',
    location: 'Noida, UP',
    summary: 'Supported day-to-day operations within the seller management team of a B2B e-commerce company, coordinating seller onboarding and resolving operational issues impacting orders and seller performance.',
    bullets: [
      'Coordinated seller onboarding workflows to support smooth operational readiness.',
      'Resolved day-to-day operational issues affecting orders and seller performance.',
      'Built practical understanding of how sellers, orders, and operational metrics connect—reinforcing a data-first decision habit.'
    ]
  },
  {
    code: 'NODE_02 // JUL 2024 – JUL 2025',
    title: 'Head of Operations — VV (Vociferous Vocationals), College of Vocational Studies',
    location: 'University of Delhi',
    summary: 'Led the society’s operations and initiatives for student and societal growth, coordinating multiple teams to organize events and workshops.',
    bullets: [
      'Directed end-to-end operational execution and planning for society initiatives.',
      'Coordinated cross-functional student teams to organize workshops and events.',
      'Increased student engagement through structured planning and active team leadership.'
    ]
  },
  {
    code: 'NODE_03 // 2023 – 2024',
    title: 'Member — M.Soc (The Management Society of CVS)',
    location: 'College of Vocational Studies',
    summary: 'Contributed to the planning and execution of management-related events while building core teamwork and leadership skills.',
    bullets: [
      'Supported event planning, coordination, and on-ground execution.',
      'Strengthened collaborative problem-solving and organizational discipline.'
    ]
  }
];

const stageBtns = document.querySelectorAll('.stage-btn');
const stageCode = document.getElementById('stageCode');
const stageTitle = document.getElementById('stageTitle');
const stageLocation = document.getElementById('stageLocation');
const stageSummary = document.getElementById('stageSummary');
const stageBullets = document.getElementById('stageBullets');

stageBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const idx = Number(btn.dataset.stage);
    const st = stages[idx];
    if (!st) return;

    stageBtns.forEach((b) => {
      b.className = 'stage-btn w-full text-left rounded-xl border p-4 transition-all border-slate-200 dark:border-[#1E293B] bg-white dark:bg-[#111827] hover:border-cyan-600/50 dark:hover:border-cyan-400/50';
    });
    btn.className = 'stage-btn w-full text-left rounded-xl border p-4 transition-all border-cyan-600 dark:border-cyan-400 bg-cyan-500/10';

    stageCode.textContent = st.code;
    stageTitle.textContent = st.title;
    stageLocation.textContent = st.location;
    stageSummary.textContent = st.summary;
    stageBullets.innerHTML = st.bullets.map((item) => `<li>${item}</li>`).join('');
  });
});

// Case Lab SQL Filter
const filterBtns = document.querySelectorAll('.filter-btn');
const caseCards = document.querySelectorAll('.case-card');

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;
    filterBtns.forEach((b) => {
      b.className = 'filter-btn px-3.5 py-2 rounded-lg font-mono text-xs border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#111827] text-slate-700 dark:text-slate-300 hover:border-cyan-600 dark:hover:border-cyan-400';
    });
    btn.className = 'filter-btn px-3.5 py-2 rounded-lg font-mono text-xs border border-cyan-600 dark:border-cyan-400 bg-cyan-600 text-white';

    caseCards.forEach((card) => {
      const domains = (card.dataset.domains || '').split(' ');
      if (filter === 'all' || domains.includes(filter)) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// Case Lab Modal
const casesData = [
  {
    tag: 'CASE_01 // B2B SELLER OPS • SQL • EXCEL • POWER BI',
    title: 'Seller Onboarding & Order Friction Diagnostics',
    problem: 'In B2B e-commerce operations, delays during seller onboarding or recurring order issues can slow marketplace liquidity and weaken seller performance.',
    approach: 'Use SQL and Excel to segment onboarding stages and order exception logs, then surface turnaround metrics and friction points in a Power BI view.',
    impact: 'Pinpoints where sellers stall or orders face friction so operations teams can prioritize targeted fixes backed by clear KPIs.'
  },
  {
    tag: 'CASE_02 // WAREHOUSING • PYTHON • EXCEL • TABLEAU',
    title: 'Warehousing Operations & Inventory Flow Model',
    problem: 'Balancing inventory availability against storage capacity and holding costs requires aligning warehouse workflows with item demand patterns.',
    approach: 'Combine B.Voc material management and CSCMP warehousing concepts with Python/Excel analysis and Tableau visual summaries.',
    impact: 'Supports clearer stock replenishment and warehouse space allocation decisions without over-stocking or stockouts.'
  },
  {
    tag: 'CASE_03 // AI & SUSTAINABILITY • POWER BI • FINANCE',
    title: 'AI-Driven & Sustainable Supply Chain Trade-Offs',
    problem: 'Modern supply chains must weigh speed, cost, and sustainability goals while adopting data and AI-assisted planning workflows.',
    approach: 'Evaluate operational trade-offs using financial basics, supply chain process principles, and visual scenario comparisons.',
    impact: 'Helps frame practical recommendations that balance operational efficiency, cost discipline, and sustainable practices.'
  }
];

const modal = document.getElementById('caseModal');
const closeModalBtn = document.getElementById('closeModal');

document.querySelectorAll('.open-case-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const data = casesData[Number(btn.dataset.openCase)];
    if (!data || !modal) return;
    document.getElementById('modalTag').textContent = data.tag;
    document.getElementById('modalTitle').textContent = data.title;
    document.getElementById('modalProblem').textContent = data.problem;
    document.getElementById('modalApproach').textContent = data.approach;
    document.getElementById('modalImpact').textContent = data.impact;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  });
});

function closeModal() {
  if (!modal) return;
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

if (closeModalBtn) {
  closeModalBtn.addEventListener('click', closeModal);
}
if (modal) {
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
}
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

// Interactive Skill Pills
const activeSkillName = document.getElementById('activeSkillName');
const activeSkillDesc = document.getElementById('activeSkillDesc');
const skillPills = document.querySelectorAll('.skill-pill');

skillPills.forEach((pill) => {
  pill.addEventListener('click', () => {
    skillPills.forEach((p) => {
      p.className = 'skill-pill px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-300 dark:border-slate-700 hover:border-cyan-600 dark:hover:border-cyan-400 text-slate-700 dark:text-slate-200 transition-colors';
    });
    pill.className = 'skill-pill px-3 py-1.5 rounded-lg text-xs font-medium border border-cyan-600 dark:border-cyan-400 bg-cyan-500/10 text-cyan-800 dark:text-cyan-300 transition-colors';
    if (activeSkillName) activeSkillName.textContent = pill.dataset.skill;
    if (activeSkillDesc) activeSkillDesc.textContent = pill.dataset.desc;
  });
});

// Copy to clipboard
document.querySelectorAll('.copy-btn').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const value = btn.dataset.copy || '';
    try {
      await navigator.clipboard.writeText(value);
    } catch (_) {
      const temp = document.createElement('input');
      temp.value = value;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
    }
    const prev = btn.textContent;
    btn.textContent = 'Copied!';
    setTimeout(() => { btn.textContent = prev; }, 1500);
  });
});