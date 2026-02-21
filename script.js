// ===== DATA =====
const projects = [
  { id:1, title:"TaskFlow App", desc:"React va Node.js bilan qurilgan vazifa boshqarish ilovasi. Drag-n-drop, real-time sync.", tech:["React","Node.js","MongoDB"], author:"Zuhra R.", authorLevel:"Junior", rating:8.2, status:"featured", emoji:"🖥️" },
  { id:2, title:"WeatherNow", desc:"OpenWeather API dan foydalangan holda qurilgan zamonaviy ob-havo ilovasi.", tech:["Vue.js","TypeScript","API"], author:"Bobur T.", authorLevel:"Junior", rating:7.5, status:"reviewed", emoji:"🌤️" },
  { id:3, title:"DevBlog Platform", desc:"Next.js bilan qurilgan blog platformasi. MDX, SEO, Dark mode qo'llab-quvvatlaydi.", tech:["Next.js","MDX","Tailwind"], author:"Kamola U.", authorLevel:"Middle", rating:9.1, status:"featured", emoji:"📝" },
  { id:4, title:"Crypto Tracker", desc:"Real-time kripto valyuta narxlarini kuzatuvchi dashboard.", tech:["React","Chart.js","WebSocket"], author:"Jahongir A.", authorLevel:"Junior", rating:7.9, status:"reviewed", emoji:"📊" },
  { id:5, title:"SnapNotes", desc:"Mobil qurilmalar uchun optimallashtirilgan qaydlar ilovasi. PWA qo'llab-quvvatlaydi.", tech:["React","PWA","IndexedDB"], author:"Malika S.", authorLevel:"Beginner", rating:0, status:"pending", emoji:"📒" },
  { id:6, title:"E-Commerce Admin", desc:"To'liq funksional admin panel — mahsulotlar, buyurtmalar, statistika.", tech:["React","Express","PostgreSQL"], author:"Ulugbek N.", authorLevel:"Middle", rating:8.8, status:"featured", emoji:"🛒" },
];

const leaderboardData = [
  { name:"Kamola Umarova", level:"Middle", points:820, projects:12, rank:1, avatarColor:"avatar-teal", initial:"K" },
  { name:"Ulugbek Nazarov", level:"Middle", points:750, projects:10, rank:2, avatarColor:"avatar-purple", initial:"U" },
  { name:"Asilbek Mirzayev", level:"Junior", points:540, projects:8, rank:3, avatarColor:"avatar-orange", initial:"A" },
  { name:"Zuhra Rahimova", level:"Junior", points:410, projects:6, rank:4, avatarColor:"avatar-pink", initial:"Z" },
  { name:"Ali Valiyev", level:"Junior", points:320, projects:4, rank:5, avatarColor:"avatar-purple", initial:"A" },
  { name:"Bobur Toshmatov", level:"Junior", points:280, projects:4, rank:6, avatarColor:"avatar-teal", initial:"B" },
  { name:"Dilnoza Karimova", level:"Beginner", points:210, projects:3, rank:7, avatarColor:"avatar-orange", initial:"D" },
  { name:"Jahongir Alimov", level:"Junior", points:195, projects:3, rank:8, avatarColor:"avatar-purple", initial:"J" },
  { name:"Malika Saidova", level:"Beginner", points:120, projects:2, rank:9, avatarColor:"avatar-teal", initial:"M" },
  { name:"Sarvar Yusupov", level:"Beginner", points:80, projects:1, rank:10, avatarColor:"avatar-pink", initial:"S" },
];

let currentUser = null;
let currentPoints = 320;

// ===== NAVIGATION =====
function showPage(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + page)?.classList.add('active');

  // Populate explore/leaderboard
  if (page === 'explore') renderExploreProjects('exploreProjects');
  if (page === 'leaderboard') renderLeaderboard('leaderboardList');

  closeSidebar();
  window.scrollTo(0, 0);
}

function showDash(section) {
  // If not logged in, redirect
  if (!currentUser) { showPage('login'); return; }

  document.querySelectorAll('.dash-section').forEach(s => s.style.display = 'none');
  const el = document.getElementById('dash-' + section);
  if (el) {
    el.style.display = 'block';
    el.querySelectorAll('.fade-in').forEach(e => {
      e.style.animation = 'none';
      setTimeout(() => e.style.animation = '', 10);
    });
  }

  document.querySelectorAll('.sidebar-link').forEach(l => l.classList.remove('active'));

  // Populate data
  if (section === 'myprojects') renderMyProjects();
  if (section === 'explore-dash') renderExploreProjects('dashExploreProjects');
  if (section === 'leaderboard-dash') renderLeaderboard('dashLeaderboard');

  closeSidebar();
}

// ===== AUTH =====
function doLogin() {
  const email = document.getElementById('loginEmail').value || 'ali@example.com';
  loginAs('student', email.split('@')[0] || 'Ali');
}

function doRegister() {
  loginAs('student', 'Ali Valiyev');
  showNotif('🎉 Xush kelibsiz! +0 ball bilan boshladingiz', 'success');
}

function demoLogin(role) {
  loginAs(role, role === 'mentor' ? 'Asilbek M.' : 'Ali Valiyev');
}

function loginAs(role, name) {
  currentUser = { name, role };

  // Update nav
  document.getElementById('loginBtn').style.display = 'none';
  document.getElementById('registerBtn').style.display = 'none';

  // Update sidebar
  document.getElementById('sidebarName').textContent = name;
  document.getElementById('sidebarAvatar').textContent = name[0].toUpperCase();
  document.getElementById('profileName').textContent = name;
  document.getElementById('profileAvatar').textContent = name[0].toUpperCase();
  document.getElementById('dashGreeting').textContent = `Salom, ${name.split(' ')[0]}! 👋`;

  // Mentor menu
  if (role === 'mentor') {
    document.getElementById('mentorSection').style.display = 'block';
    document.getElementById('reviewMenuItem').style.display = 'block';
  }

  showPage('dashboard');
  showDash('home');
}

function logout() {
  currentUser = null;
  document.getElementById('loginBtn').style.display = '';
  document.getElementById('registerBtn').style.display = '';
  document.getElementById('mentorSection').style.display = 'none';
  document.getElementById('reviewMenuItem').style.display = 'none';
  showPage('landing');
}

function loginRequired(target) {
  if (!currentUser) {
    showPage('login');
    showNotif('🔒 Avval tizimga kiring', '');
  } else {
    showPage('dashboard');
    showDash(target);
  }
}

// ===== RENDER FUNCTIONS =====
function renderProjectCard(p, onclick) {
  const ratingHtml = p.rating > 0
    ? `<div class="project-rating">⭐ ${p.rating}</div>`
    : `<div style="font-size:0.72rem; color:var(--text2);">Hali baholanmagan</div>`;

  return `
    <div class="project-card" onclick="${onclick}(${p.id})">
      <div class="project-thumb">
        <div class="project-thumb-icon">${p.emoji}</div>
        <div class="project-overlay"></div>
        <span class="project-status status-${p.status}">${p.status === 'pending' ? 'Kutmoqda' : p.status === 'reviewed' ? 'Baholangan' : 'Featured'}</span>
      </div>
      <div class="project-body">
        <h3 class="project-title">${p.title}</h3>
        <p class="project-desc">${p.desc}</p>
        <div class="project-tags">
          ${p.tech.map(t => `<span class="tag">${t}</span>`).join('')}
        </div>
        <div class="project-footer">
          <div class="project-author">
            <div class="avatar avatar-teal" style="width:22px;height:22px;font-size:0.6rem;">${p.author[0]}</div>
            ${p.author}
          </div>
          ${ratingHtml}
        </div>
      </div>
    </div>
  `;
}

function renderExploreProjects(containerId) {
  const c = document.getElementById(containerId);
  if (c) c.innerHTML = projects.map(p => renderProjectCard(p, 'openProject')).join('');
}

function renderMyProjects() {
  const c = document.getElementById('myProjectsList');
  if (c) {
    const myProjs = projects.slice(0, 4);
    if (myProjs.length === 0) {
      c.innerHTML = `<div class="empty-state"><div class="icon">📭</div><h3>Hali loyiha yo'q</h3><p>Birinchi loyihangizni yuklang!</p></div>`;
    } else {
      c.innerHTML = myProjs.map(p => renderProjectCard(p, 'openProject')).join('');
    }
  }
}

function renderLeaderboard(containerId) {
  const c = document.getElementById(containerId);
  if (!c) return;
  const rankColors = ['gold','silver','bronze'];
  const rankIcons = ['🥇','🥈','🥉'];
  c.innerHTML = leaderboardData.map((u, i) => `
    <div class="leaderboard-item ${i<3?'top'+(i+1):''}">
      <div class="rank ${rankColors[i] || 'normal'}">${i<3 ? rankIcons[i] : (i+1)}</div>
      <div class="avatar ${u.avatarColor}" style="width:36px;height:36px;font-size:0.85rem;flex-shrink:0;">${u.initial}</div>
      <div class="leaderboard-info">
        <div class="leaderboard-name">${u.name}</div>
        <div class="leaderboard-meta">${u.level} · ${u.projects} loyiha</div>
      </div>
      <div class="leaderboard-points">
        ${u.points}
        <small>ball</small>
      </div>
    </div>
  `).join('');
}

// ===== PROJECT MODAL =====
function openProject(id) {
  const p = projects.find(x => x.id === id);
  if (!p) return;
  document.getElementById('modalTitle').textContent = p.title;
  document.getElementById('modalAuthor').textContent = p.author;
  document.getElementById('modalLevel').textContent = p.authorLevel;
  document.getElementById('modalRating').textContent = p.rating > 0 ? p.rating : '—';
  document.getElementById('modalDesc').textContent = p.desc;
  document.getElementById('modalTags').innerHTML = p.tech.map(t => `<span class="tag">${t}</span>`).join('');
  document.getElementById('projectModal').style.display = 'block';
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('projectModal').style.display = 'none';
  document.body.style.overflow = '';
}

// ===== UPLOAD =====
function submitProject() {
  const name = document.getElementById('projName').value;
  if (!name) { showNotif('⚠️ Loyiha nomini kiriting', ''); return; }

  // Add to list
  projects.unshift({
    id: Date.now(),
    title: name,
    desc: document.getElementById('projShortDesc').value || 'Yangi loyiha',
    tech: ['React', 'Node.js'],
    author: currentUser?.name.split(' ')[0] + ' ' + (currentUser?.name.split(' ')[1]?.[0] || '') + '.',
    authorLevel: 'Junior',
    rating: 0,
    status: 'pending',
    emoji: '🚀'
  });

  // Points
  addPoints(50, 'Loyiha yuklash uchun');
  showNotif('🚀 Loyiha muvaffaqiyatli yuklandi! +50 ball', 'success');

  // Generate AI feedback
  setTimeout(() => {
    showNotif('🤖 AI feedback tayyor!', 'success');
  }, 2000);

  document.getElementById('projName').value = '';
  document.getElementById('projShortDesc').value = '';
  document.getElementById('projFullDesc').value = '';

  showDash('myprojects');
}

function addPoints(amount, reason) {
  currentPoints += amount;
  updateLevelUI();

  // Floating animation
  const pop = document.createElement('div');
  pop.className = 'points-pop';
  pop.textContent = '+' + amount;
  pop.style.left = '50%';
  pop.style.top = '60%';
  document.body.appendChild(pop);
  setTimeout(() => pop.remove(), 1500);
}

function updateLevelUI() {
  const levels = [
    { name:'🌱 Beginner', min:0, max:200, num:'1' },
    { name:'⚡ Junior', min:200, max:500, num:'2' },
    { name:'🔥 Middle', min:500, max:1000, num:'3' },
    { name:'👑 Senior', min:1000, max:Infinity, num:'4' },
  ];

  const level = levels.find(l => currentPoints >= l.min && currentPoints < l.max) || levels[3];

  document.getElementById('totalPoints').textContent = currentPoints;
  document.getElementById('levelName').textContent = level.name;
  document.getElementById('levelBadge').textContent = 'LEVEL ' + level.num;

  const maxPoints = level.max === Infinity ? currentPoints : level.max;
  const progress = Math.min(100, ((currentPoints - level.min) / (maxPoints - level.min)) * 100);
  document.getElementById('progressFill').style.width = progress + '%';
  document.getElementById('levelPoints').textContent = `${currentPoints} / ${level.max === Infinity ? '∞' : level.max} ball`;
  document.getElementById('prevLevel').textContent = level.min;
  document.getElementById('nextLevel').textContent = level.max === Infinity ? '∞' : level.max;
  document.getElementById('sidebarLevel').textContent = `${level.name.split(' ')[1] || level.name} · ${currentPoints} ball`;
}

// ===== REVIEW =====
function updateScore(id, val) {
  document.getElementById(id).textContent = val;
}

function calcAvg() {
  const idea = +document.getElementById('ideaScore').textContent;
  const design = +document.getElementById('designScore').textContent;
  const func = +document.getElementById('funcScore').textContent;
  const innov = +document.getElementById('innovScore').textContent;
  const avg = ((idea + design + func + innov) / 4).toFixed(1);
  document.getElementById('avgScore').textContent = avg + ' / 10';
}

function submitReview() {
  addPoints(0, '');
  showNotif('✅ Baholash yuborildi! Student +20 ball oladi', 'success');
}

// ===== TECH TAGS =====
function addTech(e) {
  if (e.key === 'Enter') {
    const input = document.getElementById('techInput');
    const val = input.value.trim();
    if (val) {
      const tag = document.createElement('span');
      tag.className = 'tech-tag';
      tag.innerHTML = `${val} <button onclick="removeTech(this)">×</button>`;
      input.parentNode.insertBefore(tag, input);
      input.value = '';
    }
  }
}

function removeTech(btn) {
  btn.parentElement.remove();
}

// ===== COMMENTS =====
function addComment() {
  addPoints(5, 'Komment uchun');
  showNotif('💬 Komment qo\'shildi! +5 ball', 'success');
}

// ===== SIDEBAR MOBILE =====
function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebarOverlay');
  sidebar.classList.toggle('mobile-open');
  overlay.classList.toggle('show');
}

function closeSidebar() {
  document.getElementById('sidebar').classList.remove('mobile-open');
  document.getElementById('sidebarOverlay').classList.remove('show');
}

// ===== NOTIFICATIONS =====
function showNotif(msg, type) {
  const el = document.getElementById('notification');
  el.textContent = msg;
  el.className = 'notification show ' + type;
  setTimeout(() => el.classList.remove('show'), 3000);
}

// ===== ROLE SELECT =====
function selectRole(role) {
  document.querySelectorAll('.role-option').forEach(o => o.classList.remove('selected'));
  document.getElementById('role-' + role).classList.add('selected');
}

// ===== INIT =====
renderExploreProjects('exploreProjects');
renderLeaderboard('leaderboardList');
