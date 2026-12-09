// Estado inicial del perfil (Ana García, igual que en los wireframes)
const DEFAULT_PROFILE = {
  name: 'Ana García',
  code: 'U20210001',
  career: 'Ing. de Sistemas',
  cycle: 6,
  bio: 'Experiencia en desarrollo backend con Python y Django. Lideré 3 proyectos académicos.',
  experience: 'Avanzado',
  skills: [
    { name: 'Python', level: 'Avanzado' },
    { name: 'Django', level: 'Intermedio' },
    { name: 'SQL', level: 'Intermedio' },
    { name: 'Git', level: 'Avanzado' }
  ],
  roles: ['Líder', 'Backend Dev'],
  schedule: ['Lun-Mañana', 'Vie-Mañana', 'Sab-Mañana', 'Mie-Tarde']
};

const ALL_SKILLS = [
  'Python', 'JavaScript', 'TypeScript', 'Java', 'C++', 'C#', 'React', 'Vue.js', 'Angular',
  'HTML/CSS', 'Node.js', 'Django', 'Spring Boot', 'FastAPI', 'SQL', 'MongoDB',
  'Firebase', 'PostgreSQL', 'Git', 'Docker', 'AWS', 'CI/CD', 'Algoritmos',
  'Estructuras de Datos', 'Machine Learning', 'Figma/UX', 'Testing/QA', 'Scrum/Agile'
];

const ALL_ROLES = [
  { id: 'Líder', icon: '👑' },
  { id: 'Backend Dev', icon: '⚙️' },
  { id: 'Frontend Dev', icon: '🎨' },
  { id: 'Full Stack Dev', icon: '🔄' },
  { id: 'QA / Tester', icon: '🔍' },
  { id: 'Diseñador UX/UI', icon: '✏️' },
  { id: 'DevOps', icon: '🚀' },
  { id: 'Analista', icon: '📊' },
  { id: 'Data Scientist', icon: '🧪' },
  { id: 'Arquitecto de SW', icon: '🏗️' }
];

const DAYS = ['Lun', 'Mar', 'Mie', 'Jue', 'Vie', 'Sab'];
const SHIFTS = ['Mañana', 'Tarde', 'Noche'];

function loadProfile() {
  const saved = localStorage.getItem('nexo_profile');
  return saved ? JSON.parse(saved) : structuredClone(DEFAULT_PROFILE);
}

let profile = loadProfile();

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('tab-info')) {
    initProfilePage();
  }
  if (document.getElementById('tab-proj-general')) {
    initProjectPage();
  }
  if (document.getElementById('teamsResultsList')) {
    initAnalysisPage();
  }
});

function initProfilePage() {
  // 1. Navegación por pestañas
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      tabBtns.forEach((b) => b.classList.remove('active'));
      tabPanels.forEach((p) => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(`tab-${btn.dataset.tab}`).classList.add('active');
    });
  });

  // 2. Cargar datos de información
  const inputName = document.getElementById('inputName');
  const inputCode = document.getElementById('inputCode');
  const inputCareer = document.getElementById('inputCareer');
  const inputCycle = document.getElementById('inputCycle');
  const inputBio = document.getElementById('inputBio');

  inputName.value = profile.name;
  inputCode.value = profile.code;
  inputCareer.value = profile.career;
  inputCycle.value = profile.cycle;
  inputBio.value = profile.bio;

  const syncHeader = () => {
    const initials = profile.name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0].toUpperCase())
      .join('') || 'TM';
    document.getElementById('avatarInitials').textContent = initials;
    document.getElementById('bannerInitials').textContent = initials;
    document.getElementById('headerUserName').textContent = profile.name;
    document.getElementById('bannerName').textContent = profile.name;
    document.getElementById('headerUserCode').textContent = profile.code;
    document.getElementById('bannerCareer').textContent = `${profile.career} · Ciclo ${profile.cycle}`;
  };

  inputName.addEventListener('input', (e) => { profile.name = e.target.value; syncHeader(); });
  inputCode.addEventListener('input', (e) => { profile.code = e.target.value; syncHeader(); });
  inputCareer.addEventListener('input', (e) => { profile.career = e.target.value; syncHeader(); });
  inputCycle.addEventListener('input', (e) => { profile.cycle = e.target.value; syncHeader(); });
  inputBio.addEventListener('input', (e) => { profile.bio = e.target.value; });
  syncHeader();

  // 3. Selector de experiencia
  const expCards = document.querySelectorAll('.exp-card');
  const updateExpUI = () => {
    document.getElementById('expSelectedLabel').textContent = profile.experience;
    expCards.forEach((c) => c.classList.toggle('active', c.dataset.exp === profile.experience));
  };
  expCards.forEach((card) => {
    card.addEventListener('click', () => {
      profile.experience = card.dataset.exp;
      updateExpUI();
    });
  });
  updateExpUI();

  // 4. Renderizar Habilidades, Roles y Horario
  renderSkills();
  renderRoles();
  renderSchedule();

  // 5. Botón Guardar
  document.getElementById('btnSaveProfile').addEventListener('click', () => {
    localStorage.setItem('nexo_profile', JSON.stringify(profile));
    const toast = document.getElementById('saveFeedback');
    toast.textContent = '✓ Perfil guardado';
    setTimeout(() => { toast.textContent = ''; }, 2500);
  });
}

function renderSkills() {
  const listEl = document.getElementById('mySkillsList');
  const poolEl = document.getElementById('skillChipsPool');
  document.getElementById('skillsCount').textContent = profile.skills.length;

  listEl.innerHTML = profile.skills.map((skill, index) => `
    <div class="skill-row">
      <span class="skill-name">${skill.name}</span>
      <div class="skill-levels">
        ${['Básico', 'Intermedio', 'Avanzado'].map((lvl) => `
          <button type="button"
            class="level-pill ${skill.level === lvl ? `active-${lvl}` : ''}"
            onclick="setSkillLevel(${index}, '${lvl}')">
            ${lvl}
          </button>
        `).join('')}
        <button type="button" class="btn-remove-skill" title="Quitar" onclick="removeSkill(${index})">✕</button>
      </div>
    </div>
  `).join('');

  poolEl.innerHTML = ALL_SKILLS.map((name) => {
    const isSelected = profile.skills.some((s) => s.name === name);
    return `
      <button type="button" class="skill-chip ${isSelected ? 'selected' : ''}" onclick="toggleSkill('${name}')">
        ${isSelected ? '✓ ' : '+ '}${name}
      </button>
    `;
  }).join('');
}

window.setSkillLevel = (index, level) => {
  profile.skills[index].level = level;
  renderSkills();
};

window.removeSkill = (index) => {
  profile.skills.splice(index, 1);
  renderSkills();
};

window.toggleSkill = (name) => {
  const idx = profile.skills.findIndex((s) => s.name === name);
  if (idx >= 0) {
    profile.skills.splice(idx, 1);
  } else {
    profile.skills.push({ name, level: 'Intermedio' });
  }
  renderSkills();
};

function renderRoles() {
  const gridEl = document.getElementById('rolesGrid');
  const badgesEl = document.getElementById('selectedRolesBadges');

  gridEl.innerHTML = ALL_ROLES.map((role) => {
    const isSelected = profile.roles.includes(role.id);
    return `
      <button type="button" class="role-card ${isSelected ? 'selected' : ''}" onclick="toggleRole('${role.id}')">
        <div class="role-info">
          <span>${role.icon}</span>
          <div>
            <span class="role-title">${role.id}</span>
            ${isSelected ? '<span class="role-sub">Seleccionado</span>' : ''}
          </div>
        </div>
        <span class="role-check">${isSelected ? '✓' : ''}</span>
      </button>
    `;
  }).join('');

  badgesEl.innerHTML = profile.roles.length
    ? profile.roles.map((r) => `<span class="badge-role">${r}</span>`).join('')
    : '<span class="text-muted small">Ningún rol seleccionado</span>';
}

window.toggleRole = (roleId) => {
  if (profile.roles.includes(roleId)) {
    profile.roles = profile.roles.filter((r) => r !== roleId);
  } else {
    profile.roles.push(roleId);
  }
  renderRoles();
};

function renderSchedule() {
  const tbody = document.getElementById('scheduleBody');
  document.getElementById('blocksCount').textContent = profile.schedule.length;

  tbody.innerHTML = SHIFTS.map((shift) => `
    <tr>
      <td>${shift}</td>
      ${DAYS.map((day) => {
        const key = `${day}-${shift}`;
        const isActive = profile.schedule.includes(key);
        return `
          <td>
            <button type="button" class="slot-btn ${isActive ? 'active' : ''}" onclick="toggleSlot('${key}')">
              ✓
            </button>
          </td>
        `;
      }).join('')}
    </tr>
  `).join('');
}

window.toggleSlot = (key) => {
  if (profile.schedule.includes(key)) {
    profile.schedule = profile.schedule.filter((s) => s !== key);
  } else {
    profile.schedule.push(key);
  }
  renderSchedule();
};
//  CONFIGURACIÓN DE PROYECTO (DOCENTE) 
const DEFAULT_PROJECT = {
  name: 'Proyecto Final — Sistema Web',
  course: 'Ingeniería de Software II',
  semester: '2026-2',
  teamSize: 4,
  targetExp: 'Intermedio',
  requiredSkills: [
    { name: 'React', minLevel: 'Intermedio' },
    { name: 'Python', minLevel: 'Intermedio' },
    { name: 'SQL', minLevel: 'Básico' },
    { name: 'Git', minLevel: 'Intermedio' }
  ],
  requiredRoles: ['Líder', 'Backend Dev', 'Frontend Dev', 'QA / Tester'],
  weights: { C: 30, R: 20, E: 20, D: 15, A: 15 }
};

function loadProject() {
  const saved = localStorage.getItem('nexo_project');
  return saved ? JSON.parse(saved) : structuredClone(DEFAULT_PROJECT);
}

let project = loadProject();

function initProjectPage() {
  // 1. Navegación por pestañas
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');
  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      tabBtns.forEach((b) => b.classList.remove('active'));
      tabPanels.forEach((p) => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(`tab-${btn.dataset.tab}`).classList.add('active');
    });
  });

  // 2. Datos del proyecto
  const inputName = document.getElementById('inputProjName');
  const inputCourse = document.getElementById('inputProjCourse');
  const inputSemester = document.getElementById('inputProjSemester');

  inputName.value = project.name;
  inputCourse.value = project.course;
  inputSemester.value = project.semester;

  const syncProjHeader = () => {
    document.getElementById('headerProjCourse').textContent = `${project.course} · ${project.semester}`;
  };

  inputName.addEventListener('input', (e) => { project.name = e.target.value; });
  inputCourse.addEventListener('input', (e) => { project.course = e.target.value; syncProjHeader(); });
  inputSemester.addEventListener('input', (e) => { project.semester = e.target.value; syncProjHeader(); });
  syncProjHeader();

  // 3. Tamaño de equipos (sobre 12 estudiantes inscritos)
  const sizeBtns = document.querySelectorAll('.size-btn');
  const updateSizeUI = () => {
    const totalStudents = 12;
    const teamsCount = Math.ceil(totalStudents / project.teamSize);
    document.getElementById('teamCalcSummary').innerHTML =
      `${totalStudents} estudiantes inscritos → <strong>${teamsCount} equipos</strong> de ${project.teamSize} integrantes`;
    sizeBtns.forEach((b) => b.classList.toggle('active', Number(b.dataset.size) === project.teamSize));
  };
  sizeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      project.teamSize = Number(btn.dataset.size);
      updateSizeUI();
    });
  });
  updateSizeUI();

  // 4. Experiencia objetivo del curso
  const expCards = document.querySelectorAll('[data-target-exp]');
  const updateTargetExpUI = () => {
    document.getElementById('targetExpLabel').textContent = project.targetExp;
    expCards.forEach((c) => c.classList.toggle('active', c.dataset.targetExp === project.targetExp));
  };
  expCards.forEach((card) => {
    card.addEventListener('click', () => {
      project.targetExp = card.dataset.targetExp;
      updateTargetExpUI();
    });
  });
  updateTargetExpUI();

  // 5. Renderizar habilidades, roles y sliders de ponderación
  renderReqSkills();
  renderReqRoles();
  initWeightSliders();

  // 6. Guardar y Generar Equipos
  document.getElementById('btnSaveProject').addEventListener('click', () => {
    if (!validateWeights()) return;
    localStorage.setItem('nexo_project', JSON.stringify(project));
    const toast = document.getElementById('saveProjFeedback');
    toast.textContent = '✓ Configuración guardada';
    setTimeout(() => { toast.textContent = ''; }, 2500);
  });

  const handleGenerate = () => {
    if (!validateWeights()) {
      document.querySelector('[data-tab="proj-weights"]').click();
      return;
    }
    localStorage.setItem('nexo_project', JSON.stringify(project));
    window.location.href = 'analisis.html';
  };

  document.getElementById('btnGenerateTop').addEventListener('click', handleGenerate);
  document.getElementById('btnGenerateBottom').addEventListener('click', handleGenerate);
}

function renderReqSkills() {
  const listEl = document.getElementById('reqSkillsList');
  const poolEl = document.getElementById('reqSkillChipsPool');

  listEl.innerHTML = project.requiredSkills.map((skill, idx) => `
    <div class="skill-row">
      <span class="skill-name">${skill.name}</span>
      <div class="skill-levels">
        <span class="text-muted small">Nivel mínimo:</span>
        ${['Básico', 'Intermedio', 'Avanzado'].map((lvl) => `
          <button type="button"
            class="level-pill ${skill.minLevel === lvl ? `active-${lvl}` : ''}"
            onclick="setReqSkillLevel(${idx}, '${lvl}')">
            ${lvl}
          </button>
        `).join('')}
        <button type="button" class="btn-remove-skill" title="Quitar" onclick="removeReqSkill(${idx})">✕</button>
      </div>
    </div>
  `).join('');

  poolEl.innerHTML = ALL_SKILLS.map((name) => {
    const isSelected = project.requiredSkills.some((s) => s.name === name);
    return `
      <button type="button" class="skill-chip ${isSelected ? 'selected' : ''}" onclick="toggleReqSkill('${name}')">
        ${isSelected ? '✓ ' : '+ '}${name}
      </button>
    `;
  }).join('');
}

window.setReqSkillLevel = (idx, level) => {
  project.requiredSkills[idx].minLevel = level;
  renderReqSkills();
};

window.removeReqSkill = (idx) => {
  project.requiredSkills.splice(idx, 1);
  renderReqSkills();
};

window.toggleReqSkill = (name) => {
  const idx = project.requiredSkills.findIndex((s) => s.name === name);
  if (idx >= 0) {
    project.requiredSkills.splice(idx, 1);
  } else {
    project.requiredSkills.push({ name, minLevel: 'Intermedio' });
  }
  renderReqSkills();
};

function renderReqRoles() {
  const gridEl = document.getElementById('reqRolesGrid');
  gridEl.innerHTML = ALL_ROLES.map((role) => {
    const isSelected = project.requiredRoles.includes(role.id);
    return `
      <button type="button" class="role-card ${isSelected ? 'selected' : ''}" onclick="toggleReqRole('${role.id}')">
        <div class="role-info">
          <span>${role.icon}</span>
          <span class="role-title">${role.id}</span>
        </div>
        <span class="role-check">${isSelected ? '✓' : ''}</span>
      </button>
    `;
  }).join('');
}

window.toggleReqRole = (roleId) => {
  if (project.requiredRoles.includes(roleId)) {
    project.requiredRoles = project.requiredRoles.filter((r) => r !== roleId);
  } else {
    project.requiredRoles.push(roleId);
  }
  renderReqRoles();
};

function initWeightSliders() {
  const sliders = document.querySelectorAll('[data-weight]');
  sliders.forEach((slider) => {
    const key = slider.dataset.weight;
    slider.value = project.weights[key];
    slider.addEventListener('input', (e) => {
      project.weights[key] = Number(e.target.value);
      validateWeights();
    });
  });
  validateWeights();
}

function validateWeights() {
  const w = project.weights;
  const total = w.C + w.R + w.E + w.D + w.A;

  ['C', 'R', 'E', 'D', 'A'].forEach((k) => {
    document.getElementById(`val-${k}`).textContent = `${w[k]}%`;
  });

  document.getElementById('formulaDisplay').textContent =
    `Score(T) = ${(w.C / 100).toFixed(2)}·C + ${(w.R / 100).toFixed(2)}·R + ${(w.E / 100).toFixed(2)}·E + ${(w.D / 100).toFixed(2)}·D + ${(w.A / 100).toFixed(2)}·A`;

  const badge = document.getElementById('totalWeightBadge');
  const errorMsg = document.getElementById('weightErrorMsg');
  badge.textContent = `${total}%`;

  const colors = { C: '#5b50f6', R: '#8b5cf6', E: '#16a34a', D: '#f59e0b', A: '#ef4444' };
  document.getElementById('stackedWeightsBar').innerHTML = ['C', 'R', 'E', 'D', 'A']
    .map((k) => `<div style="width:${w[k]}%; background:${colors[k]};"></div>`)
    .join('');

  if (total === 100) {
    badge.className = 'weight-ok';
    errorMsg.textContent = '';
    return true;
  } else {
    badge.className = 'weight-bad';
    errorMsg.textContent = `La suma actual es ${total}%. Ajusta los criterios para que sumen exactamente 100%.`;
    return false;
  }
}
// MOTOR HEURÍSTICO Y ANÁLISIS (SCORE T)
const COHORT_PEERS = [
  { name: 'Isabel Cruz', code: 'U20210009', experience: 'Básico', skills: [{ name: 'JavaScript', level: 'Intermedio' }, { name: 'React', level: 'Intermedio' }, { name: 'Node.js', level: 'Básico' }, { name: 'HTML/CSS', level: 'Intermedio' }], roles: ['Full Stack Dev', 'Frontend Dev'], schedule: ['Lun-Mañana', 'Mie-Tarde', 'Vie-Mañana'] },
  { name: 'Elena Ramos', code: 'U20210005', experience: 'Avanzado', skills: [{ name: 'Java', level: 'Avanzado' }, { name: 'Spring Boot', level: 'Avanzado' }, { name: 'SQL', level: 'Avanzado' }, { name: 'Algoritmos', level: 'Avanzado' }], roles: ['Backend Dev', 'Arquitecto de SW'], schedule: ['Lun-Mañana', 'Vie-Mañana', 'Sab-Mañana'] },
  { name: 'Luis Mendoza', code: 'U20210002', experience: 'Intermedio', skills: [{ name: 'Testing/QA', level: 'Avanzado' }, { name: 'Git', level: 'Intermedio' }, { name: 'SQL', level: 'Intermedio' }], roles: ['QA / Tester', 'Analista'], schedule: ['Mie-Tarde', 'Vie-Mañana', 'Sab-Mañana'] },
  { name: 'Carlos Torres', code: 'U20210003', experience: 'Avanzado', skills: [{ name: 'React', level: 'Avanzado' }, { name: 'TypeScript', level: 'Avanzado' }, { name: 'Git', level: 'Avanzado' }], roles: ['Líder', 'Frontend Dev'], schedule: ['Mar-Mañana', 'Jue-Tarde', 'Sab-Mañana'] },
  { name: 'Valeria Díaz', code: 'U20210004', experience: 'Intermedio', skills: [{ name: 'Python', level: 'Intermedio' }, { name: 'FastAPI', level: 'Intermedio' }, { name: 'PostgreSQL', level: 'Intermedio' }], roles: ['Backend Dev', 'Data Scientist'], schedule: ['Mar-Mañana', 'Jue-Tarde', 'Vie-Noche'] },
  { name: 'Diego Paredes', code: 'U20210006', experience: 'Básico', skills: [{ name: 'Figma/UX', level: 'Avanzado' }, { name: 'HTML/CSS', level: 'Intermedio' }, { name: 'Git', level: 'Básico' }], roles: ['Diseñador UX/UI', 'Frontend Dev'], schedule: ['Mar-Mañana', 'Jue-Tarde', 'Sab-Mañana'] },
  { name: 'Sofía Chávez', code: 'U20210007', experience: 'Intermedio', skills: [{ name: 'Testing/QA', level: 'Intermedio' }, { name: 'Scrum/Agile', level: 'Avanzado' }, { name: 'SQL', level: 'Básico' }], roles: ['QA / Tester', 'Líder'], schedule: ['Lun-Tarde', 'Jue-Tarde', 'Sab-Mañana'] },
  { name: 'Mateo Rojas', code: 'U20210008', experience: 'Avanzado', skills: [{ name: 'Node.js', level: 'Avanzado' }, { name: 'Docker', level: 'Avanzado' }, { name: 'SQL', level: 'Avanzado' }, { name: 'Git', level: 'Avanzado' }], roles: ['DevOps', 'Backend Dev'], schedule: ['Lun-Tarde', 'Mie-Noche', 'Sab-Mañana'] },
  { name: 'Camila Vega', code: 'U20210010', experience: 'Intermedio', skills: [{ name: 'React', level: 'Intermedio' }, { name: 'JavaScript', level: 'Avanzado' }, { name: 'Git', level: 'Intermedio' }], roles: ['Frontend Dev', 'Full Stack Dev'], schedule: ['Lun-Tarde', 'Mie-Noche', 'Vie-Tarde'] },
  { name: 'Andrés Silva', code: 'U20210011', experience: 'Básico', skills: [{ name: 'Python', level: 'Básico' }, { name: 'Git', level: 'Básico' }, { name: 'Testing/QA', level: 'Intermedio' }], roles: ['QA / Tester', 'Analista'], schedule: ['Lun-Tarde', 'Mie-Noche', 'Sab-Mañana'] },
  { name: 'Lucía Morales', code: 'U20210012', experience: 'Intermedio', skills: [{ name: 'Python', level: 'Avanzado' }, { name: 'React', level: 'Intermedio' }, { name: 'SQL', level: 'Intermedio' }], roles: ['Líder', 'Full Stack Dev'], schedule: ['Lun-Tarde', 'Mie-Noche', 'Sab-Mañana'] }
];

let generatedTeams = [];
let teamsConfirmed = false;

function initAnalysisPage() {
  document.getElementById('resProjTitle').textContent = `Resultados · ${project.name}`;
  document.getElementById('resProjMeta').textContent = `${project.course} · ${project.semester}`;

  runHeuristicEngine(false);

  document.getElementById('btnRegenerate').addEventListener('click', () => {
    if (teamsConfirmed) return;
    runHeuristicEngine(true);
  });

  document.getElementById('btnConfirmTeams').addEventListener('click', () => {
    teamsConfirmed = true;
    document.getElementById('confirmToast').textContent = '✓ Distribución confirmada (RFU-032)';
    document.getElementById('btnRegenerate').disabled = true;
    document.getElementById('btnConfirmTeams').textContent = '🔒 Confirmada';
    renderAnalysisUI();
  });
}

function runHeuristicEngine(shuffle) {
  const allStudents = [structuredClone(profile), ...structuredClone(COHORT_PEERS)];
  if (shuffle) {
    for (let i = allStudents.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [allStudents[i], allStudents[j]] = [allStudents[j], allStudents[i]];
    }
  }

  const teamCount = Math.max(1, Math.ceil(allStudents.length / project.teamSize));
  const buckets = Array.from({ length: teamCount }, () => []);

  // Asignación voraz guiada por mejora de Score(T)
  allStudents.forEach((student) => {
    let bestIdx = 0;
    let bestGain = -Infinity;
    buckets.forEach((team, idx) => {
      if (team.length >= Math.ceil(allStudents.length / teamCount)) return;
      const before = evaluateTeam(team).total;
      const after = evaluateTeam([...team, student]).total;
      const gain = after - before;
      if (gain > bestGain) {
        bestGain = gain;
        bestIdx = idx;
      }
    });
    buckets[bestIdx].push(student);
  });

  generatedTeams = buckets;
  renderAnalysisUI();
}

function evaluateTeam(members) {
  if (!members.length) return { total: 0, C: 0, R: 0, E: 0, D: 0, A: 0, strengths: [], gaps: [] };

  const lvlMap = { 'Básico': 1, 'Intermedio': 2, 'Avanzado': 3 };

  // 1. Cobertura de habilidades (C)
  let coveredSkills = 0;
  const gaps = [];
  project.requiredSkills.forEach((req) => {
    const ok = members.some((m) =>
      m.skills.some((s) => s.name === req.name && lvlMap[s.level] >= lvlMap[req.minLevel])
    );
    if (ok) coveredSkills++;
    else gaps.push(`Falta ${req.name} (${req.minLevel})`);
  });
  const C = project.requiredSkills.length ? Math.round((coveredSkills / project.requiredSkills.length) * 100) : 100;

  // 2. Cobertura de roles (R)
  let coveredRoles = 0;
  project.requiredRoles.forEach((role) => {
    const ok = members.some((m) => m.roles.includes(role));
    if (ok) coveredRoles++;
    else gaps.push(`Sin rol ${role}`);
  });
  const R = project.requiredRoles.length ? Math.round((coveredRoles / project.requiredRoles.length) * 100) : 100;

  // 3. Afinidad de experiencia (E)
  const targetNum = lvlMap[project.targetExp] || 2;
  const avgExp = members.reduce((acc, m) => acc + (lvlMap[m.experience] || 2), 0) / members.length;
  const E = Math.max(0, Math.round((1 - Math.abs(avgExp - targetNum) / 2) * 100));

  // 4. Diversidad de perfiles (D)
  const uniqueExp = new Set(members.map((m) => m.experience)).size;
  const uniquePrimaryRoles = new Set(members.map((m) => m.roles[0] || 'General')).size;
  const D = Math.min(100, Math.round(((uniqueExp / 3) * 0.4 + (uniquePrimaryRoles / members.length) * 0.6) * 100));

  // 5. Disponibilidad compartida (A)
  const allSlots = new Set(members.flatMap((m) => m.schedule));
  let sharedCount = 0;
  allSlots.forEach((slot) => {
    const count = members.filter((m) => m.schedule.includes(slot)).length;
    if (count >= Math.max(2, Math.ceil(members.length * 0.6))) sharedCount++;
  });
  const A = Math.min(100, Math.round((sharedCount / 3) * 100));

  const w = project.weights;
  const total = Math.round((w.C * C + w.R * R + w.E * E + w.D * D + w.A * A) / 100);

  const strengths = [];
  if (C >= 75) strengths.push('Alta cobertura técnica');
  if (R >= 75) strengths.push('Roles clave cubiertos');
  if (D >= 75) strengths.push('Alta diversidad de perfiles');
  if (A >= 65) strengths.push('Buena coincidencia horaria');
  if (!strengths.length) strengths.push('Base equilibrada de trabajo');

  return { total, C, R, E, D, A, strengths, gaps };
}

function renderAnalysisUI() {
  const evaluations = generatedTeams.map((t) => evaluateTeam(t));
  const avg = Math.round(evaluations.reduce((s, e) => s + e.total, 0) / evaluations.length);
  let bestIdx = 0;
  evaluations.forEach((e, i) => { if (e.total > evaluations[bestIdx].total) bestIdx = i; });

  document.getElementById('kpiTeamsCount').textContent = generatedTeams.length;
  document.getElementById('kpiAvgScore').textContent = avg;
  document.getElementById('kpiBestTeam').textContent = `T${bestIdx + 1} · ${evaluations[bestIdx].total}`;
  document.getElementById('kpiStudentsCount').textContent = generatedTeams.reduce((s, t) => s + t.length, 0);

  // Barras de distribución
  document.getElementById('scoreBarsChart').innerHTML = evaluations.map((ev, i) => `
    <div class="bar-col">
      <div class="bar-score-top">${ev.total}</div>
      <div class="bar-fill" style="width: 100%;"></div>
      <div class="bar-label">T${i + 1}</div>
    </div>
  `).join('');

  // Tarjetas por equipo
  const stars = { 'Básico': '★', 'Intermedio': '★★', 'Avanzado': '★★★' };
  document.getElementById('teamsResultsList').innerHTML = generatedTeams.map((members, tIdx) => {
    const ev = evaluations[tIdx];
    const badgeText = ev.total >= 80 ? 'Excelente' : ev.total >= 65 ? 'Equilibrado' : 'Ajustable';

    return `
      <article class="team-card">
        <div class="team-header">
          <div class="team-score-ring">
            <div class="score-circle">
              <strong>${ev.total}</strong>
              <span>score</span>
            </div>
            <div>
              <h3>Equipo T${tIdx + 1} <span class="badge-quality">${badgeText}</span></h3>
              <div class="mini-members-pills">
                ${members.map((m) => `<span class="mini-pill">${m.name.split(' ')[0]}</span>`).join('')}
              </div>
            </div>
          </div>
          <span class="highlight-label">Cobertura C: ${ev.C}%</span>
        </div>

        <div class="breakdown-grid">
          <div class="metric-box"><strong>${ev.C}</strong><span>C · Habilidades</span></div>
          <div class="metric-box"><strong>${ev.R}</strong><span>R · Roles</span></div>
          <div class="metric-box"><strong>${ev.E}</strong><span>E · Experiencia</span></div>
          <div class="metric-box"><strong>${ev.D}</strong><span>D · Diversidad</span></div>
          <div class="metric-box"><strong>${ev.A}</strong><span>A · Horario</span></div>
        </div>

        <div class="insights-row">
          ${ev.strengths.map((s) => `<span class="insight-tag insight-ok">✓ ${s}</span>`).join('')}
          ${ev.gaps.slice(0, 2).map((g) => `<span class="insight-tag insight-warn">⚠ ${g}</span>`).join('')}
        </div>

        <div class="members-list">
          ${members.map((m, mIdx) => {
            const initials = m.name.split(' ').slice(0, 2).map((w) => w[0]).join('');
            return `
              <div class="member-item">
                <div class="member-left">
                  <div class="avatar-circle">${initials}</div>
                  <div>
                    <strong>${m.name}</strong>
                    <span class="text-muted small"> · ${m.code} · ${m.experience}</span>
                    <div class="member-tags">
                      ${m.roles.map((r) => `<span class="tag-role">${r}</span>`).join('')}
                      ${m.skills.map((s) => `<span class="tag-skill">${s.name} ${stars[s.level] || ''}</span>`).join('')}
                    </div>
                  </div>
                </div>

                ${!teamsConfirmed ? `
                  <select class="move-select" aria-label="Mover a otro equipo" onchange="moveStudent(${tIdx}, ${mIdx}, this.value)">
                    <option value="">Mover a...</option>
                    ${generatedTeams.map((_, destIdx) => destIdx !== tIdx ? `<option value="${destIdx}">Equipo T${destIdx + 1}</option>` : '').join('')}
                  </select>
                ` : ''}
              </div>
            `;
          }).join('')}
        </div>
      </article>
    `;
  }).join('');
}

window.moveStudent = (fromTeamIdx, memberIdx, toTeamIdxStr) => {
  if (toTeamIdxStr === '' || teamsConfirmed) return;
  const toTeamIdx = Number(toTeamIdxStr);
  const [moved] = generatedTeams[fromTeamIdx].splice(memberIdx, 1);
  generatedTeams[toTeamIdx].push(moved);
  renderAnalysisUI();
};
