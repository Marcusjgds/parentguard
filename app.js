// ─────────────────────────────────────────────
// ParentGuard — app.js
// ─────────────────────────────────────────────

// DATA
const childData = {
  Emma: {
    screenTime: "3h 42m",
    weeklyData: [
      { day: "Lun", hours: 2.5 }, { day: "Mar", hours: 3.8 }, { day: "Mer", hours: 1.9 },
      { day: "Jeu", hours: 4.2 }, { day: "Ven", hours: 3.1 }, { day: "Sam", hours: 5.0 },
      { day: "Auj", hours: 3.7, today: true }
    ],
    topApps: [
      { name: "YouTube", emoji: "▶️", time: "1h 20m", pct: 36 },
      { name: "TikTok", emoji: "🎵", time: "45m", pct: 20 },
      { name: "Minecraft", emoji: "⛏️", time: "38m", pct: 17 },
      { name: "WhatsApp", emoji: "💬", time: "30m", pct: 14 },
      { name: "Chrome", emoji: "🌐", time: "29m", pct: 13 },
    ],
    activities: [
      { icon: "▶️", text: "Regarde une vidéo YouTube — \"Top 10 animaux\"", time: "il y a 3 min", alert: false },
      { icon: "🚫", text: "Tentative d'accès à TikTok — bloqué par limite", time: "il y a 12 min", alert: true },
      { icon: "📶", text: "Téléphone connecté au Wi-Fi École", time: "il y a 1h 20m", alert: false },
      { icon: "⛏️", text: "Minecraft lancé", time: "il y a 2h 10m", alert: false },
      { icon: "🔓", text: "Téléphone déverrouillé", time: "il y a 3h 02m", alert: false },
    ],
    hourly: [0, 0, 0, 0, 0, 0, 0, 1, 3, 5, 8, 6, 4, 7, 9, 8, 6, 3, 5, 7, 4, 2, 1, 0],
    limits: [
      { app: "YouTube", emoji: "▶️", limit: "1h 30m", used: "1h 20m", pct: 89, color: "#f59e0b" },
      { app: "TikTok", emoji: "🎵", limit: "45m", used: "45m", pct: 100, color: "#ef4444" },
      { app: "Jeux", emoji: "🎮", limit: "2h", used: "38m", pct: 32, color: "#10b981" },
    ]
  },
  Lucas: {
    screenTime: "5h 12m",
    weeklyData: [
      { day: "Lun", hours: 4.0 }, { day: "Mar", hours: 5.5 }, { day: "Mer", hours: 6.2 },
      { day: "Jeu", hours: 3.9 }, { day: "Ven", hours: 5.8 }, { day: "Sam", hours: 7.1 },
      { day: "Auj", hours: 5.2, today: true }
    ],
    topApps: [
      { name: "Instagram", emoji: "📸", time: "2h 10m", pct: 42 },
      { name: "Fortnite", emoji: "🎯", time: "1h 30m", pct: 29 },
      { name: "Spotify", emoji: "🎶", time: "45m", pct: 15 },
      { name: "Discord", emoji: "💬", time: "30m", pct: 10 },
      { name: "Chrome", emoji: "🌐", time: "17m", pct: 4 },
    ],
    activities: [
      { icon: "🎯", text: "Fortnite joué pendant 45 minutes", time: "il y a 1h", alert: false },
      { icon: "📸", text: "Instagram ouvert", time: "il y a 1h 30m", alert: false },
      { icon: "📵", text: "Téléphone hors ligne", time: "il y a 2h", alert: true },
    ],
    hourly: [0, 0, 0, 0, 0, 0, 1, 2, 4, 6, 5, 3, 2, 4, 8, 9, 8, 7, 5, 6, 4, 3, 2, 0],
    limits: [
      { app: "Instagram", emoji: "📸", limit: "1h", used: "2h 10m", pct: 100, color: "#ef4444" },
      { app: "Jeux", emoji: "🎯", limit: "2h", used: "1h 30m", pct: 75, color: "#f59e0b" },
    ]
  }
};

const allApps = [
  { name: "YouTube", emoji: "▶️", cat: "Vidéo", time: "1h 20m", opens: 8, status: "limited" },
  { name: "TikTok", emoji: "🎵", cat: "Réseaux sociaux", time: "0m", opens: 0, status: "blocked" },
  { name: "Instagram", emoji: "📸", cat: "Réseaux sociaux", time: "25m", opens: 3, status: "limited" },
  { name: "Minecraft", emoji: "⛏️", cat: "Jeux", time: "38m", opens: 2, status: "allowed" },
  { name: "WhatsApp", emoji: "💬", cat: "Messagerie", time: "30m", opens: 15, status: "allowed" },
  { name: "Chrome", emoji: "🌐", cat: "Navigation", time: "29m", opens: 12, status: "allowed" },
  { name: "Snapchat", emoji: "👻", cat: "Réseaux sociaux", time: "0m", opens: 0, status: "blocked" },
  { name: "Spotify", emoji: "🎶", cat: "Musique", time: "45m", opens: 4, status: "allowed" },
  { name: "Roblox", emoji: "🕹️", cat: "Jeux", time: "20m", opens: 1, status: "limited" },
  { name: "Discord", emoji: "🎙️", cat: "Messagerie", time: "0m", opens: 0, status: "blocked" },
  { name: "Netflix", emoji: "🎬", cat: "Vidéo", time: "1h", opens: 2, status: "allowed" },
  { name: "Duolingo", emoji: "🦜", cat: "Éducation", time: "15m", opens: 1, status: "allowed" },
];

const timelineData = [
  { time: "14:35", title: "YouTube ouvert", desc: "Vidéo : \"Animaux incroyables\"", type: "blue" },
  { time: "14:12", title: "TikTok bloqué", desc: "Limite quotidienne atteinte (45 min)", type: "alert" },
  { time: "13:50", title: "WhatsApp — 3 messages reçus", desc: "Contact : Léa M.", type: "blue" },
  { time: "12:30", title: "Déjeuner — Téléphone posé", desc: "Aucune activité pendant 40 min", type: "green" },
  { time: "11:45", title: "Minecraft lancé", desc: "Serveur : Creative World", type: "blue" },
  { time: "10:20", title: "Chrome ouvert", desc: "Recherche : \"exposé sur les dauphins\"", type: "blue" },
  { time: "08:30", title: "Téléphone déverrouillé", desc: "Début d'utilisation", type: "green" },
  { time: "08:15", title: "Alarme désactivée", desc: "Réveil matin", type: "green" },
];

const schedules = [
  { name: "Heure du dîner", time: "19:00 – 20:00", days: "Lun – Ven", icon: "🍽️" },
  { name: "Nuit", time: "21:30 – 07:00", days: "Tous les jours", icon: "🌙" },
  { name: "Devoirs", time: "16:30 – 18:00", days: "Lun, Mar, Jeu, Ven", icon: "📚" },
];

// STATE
let currentChild = "Emma";
let isLocked = false;
let currentFilter = "all";
let schedulesData = [...schedules];

// ── INIT ──
document.addEventListener("DOMContentLoaded", () => {
  setTodayDate();
  renderDashboard();
  renderApps();
  renderTimeline();
  renderSchedules();
  renderHourly();
  renderLimits();
  addPeriodicTabListeners();
  initDaysBtns();
});

function setTodayDate() {
  const d = new Date();
  const options = { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' };
  document.getElementById("today-date").textContent = d.toLocaleDateString('fr-FR', options);
}

// ── NAVIGATION ──
function navigate(el) {
  event.preventDefault();
  document.querySelectorAll(".nav-item").forEach(n => n.classList.remove("active"));
  el.classList.add("active");
  const page = el.dataset.page;
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.getElementById("page-" + page).classList.add("active");
  const titles = {
    dashboard: "Tableau de bord", screentime: "Temps d'écran",
    apps: "Applications", activity: "Activité en direct",
    block: "Blocage", settings: "Paramètres"
  };
  document.getElementById("page-title").textContent = titles[page] || page;
}

function toggleSidebar() {
  document.getElementById("sidebar").classList.toggle("open");
}

// ── CHILD SELECTOR ──
function selectChild(el, name) {
  document.querySelectorAll(".child-card").forEach(c => c.classList.remove("active"));
  el.classList.add("active");
  currentChild = name;
  document.getElementById("current-child-name").textContent = name;
  document.getElementById("banner-child").textContent = name;
  renderDashboard();
  renderHourly();
  renderLimits();
}

// ── DASHBOARD ──
function renderDashboard() {
  const data = childData[currentChild];
  document.getElementById("stat-screen").textContent = data.screenTime;
  renderWeeklyChart(data.weeklyData);
  renderTopApps(data.topApps);
  renderActivityFeed(data.activities);
}

function renderWeeklyChart(weeklyData) {
  const max = Math.max(...weeklyData.map(d => d.hours));
  const html = weeklyData.map(d => {
    const h = (d.hours / max) * 100;
    return `<div class="bar-wrap">
      <div class="bar-val">${d.hours}h</div>
      <div class="bar ${d.today ? 'today' : ''}" style="height:${h}%"></div>
      <div class="bar-day">${d.day}</div>
    </div>`;
  }).join('');
  document.getElementById("weekly-chart").innerHTML = html;
}

function renderTopApps(apps) {
  const html = apps.map(a => `
    <div class="app-usage-item">
      <div class="app-emoji">${a.emoji}</div>
      <div class="app-info">
        <div class="app-name">${a.name}</div>
        <div class="app-bar-wrap"><div class="app-bar" style="width:${a.pct}%"></div></div>
      </div>
      <div class="app-time">${a.time}</div>
    </div>`).join('');
  document.getElementById("top-apps").innerHTML = html;
}

function renderActivityFeed(acts) {
  const html = acts.map(a => `
    <div class="activity-item ${a.alert ? 'alert' : ''}">
      <div class="activity-icon">${a.icon}</div>
      <div class="activity-text">${a.text}</div>
      <div class="activity-time">${a.time}</div>
    </div>`).join('');
  document.getElementById("activity-feed").innerHTML = html;
}

// ── HOURLY BARS ──
function renderHourly() {
  const data = childData[currentChild].hourly;
  const max = Math.max(...data);
  const now = new Date().getHours();
  const html = data.map((v, i) => {
    const h = max > 0 ? (v / max) * 100 : 0;
    const label = i % 3 === 0 ? `${String(i).padStart(2, '0')}` : '';
    return `<div class="h-bar-wrap">
      <div class="h-bar ${i <= now ? 'active' : ''}" style="height:${Math.max(h, 3)}%"></div>
      <div class="h-label">${label}</div>
    </div>`;
  }).join('');
  document.getElementById("hourly-bars").innerHTML = html;
}

// ── LIMITS ──
function renderLimits() {
  const data = childData[currentChild].limits;
  const html = data.map(l => `
    <div class="limit-item">
      <div class="limit-icon">${l.emoji}</div>
      <div class="limit-info">
        <div class="limit-app">${l.app}</div>
        <div class="limit-sub">Limite : ${l.limit}</div>
      </div>
      <div class="limit-progress">
        <div class="limit-prog-bar">
          <span style="width:${l.pct}%; background:${l.color}"></span>
        </div>
        <div class="limit-prog-label">${l.used} / ${l.limit}</div>
      </div>
    </div>`).join('');
  document.getElementById("limits-list").innerHTML = html;
}

// ── APPS ──
let currentAppSearch = "";

function renderApps(filter = currentFilter, search = currentAppSearch) {
  let filtered = allApps;
  if (filter !== "all") filtered = filtered.filter(a => a.status === filter);
  if (search) filtered = filtered.filter(a => a.name.toLowerCase().includes(search.toLowerCase()));

  const html = filtered.map(a => {
    const blocked = a.status === "blocked";
    return `<div class="app-card ${blocked ? 'blocked' : ''}">
      <div class="app-card-top">
        <div class="app-card-emoji">${a.emoji}</div>
        <div>
          <div class="app-card-name">${a.name}</div>
          <div class="app-card-cat">${a.cat}</div>
        </div>
      </div>
      ${blocked ? '<div class="blocked-badge">🚫 Bloquée</div>' : ''}
      <div class="app-card-stats">
        <div class="app-stat"><div class="app-stat-val">${a.time}</div><div class="app-stat-lbl">Aujourd'hui</div></div>
        <div class="app-stat"><div class="app-stat-val">${a.opens}</div><div class="app-stat-lbl">Ouvertures</div></div>
      </div>
      <div class="app-card-actions">
        ${blocked
          ? `<button class="app-btn allow" onclick="toggleAppStatus('${a.name}', 'allowed')">✓ Autoriser</button>`
          : `<button class="app-btn block" onclick="toggleAppStatus('${a.name}', 'blocked')">🚫 Bloquer</button>`}
        <button class="app-btn limit" onclick="openModal('modal-limit')">⏱ Limiter</button>
      </div>
    </div>`;
  }).join('');

  document.getElementById("apps-grid").innerHTML = html || `<div style="color:var(--text-muted);grid-column:1/-1;padding:20px 0">Aucune application trouvée.</div>`;
}

function toggleAppStatus(name, newStatus) {
  const app = allApps.find(a => a.name === name);
  if (app) { app.status = newStatus; renderApps(); }
}

function filterApps(val) {
  currentAppSearch = val;
  renderApps(currentFilter, val);
}

function filterByStatus(status, el) {
  currentFilter = status;
  document.querySelectorAll(".filter-tab").forEach(t => t.classList.remove("active"));
  el.classList.add("active");
  renderApps(status);
}

// ── TIMELINE ──
function renderTimeline() {
  const html = timelineData.map((t, i) => `
    <div class="timeline-item">
      <div class="timeline-dot-col">
        <div class="t-dot ${t.type === 'alert' ? 'alert' : t.type === 'green' ? 'green' : ''}"></div>
        ${i < timelineData.length - 1 ? '<div class="t-line"></div>' : ''}
      </div>
      <div class="timeline-content">
        <div class="t-time">${t.time}</div>
        <div class="t-title">${t.title} <span class="t-badge ${t.type}">${t.type === 'alert' ? 'Alerte' : t.type === 'green' ? 'Normal' : 'Info'}</span></div>
        <div class="t-desc">${t.desc}</div>
      </div>
    </div>`).join('');
  document.getElementById("timeline-list").innerHTML = html;
}

// ── SCHEDULES ──
function renderSchedules() {
  const html = schedulesData.map((s, i) => `
    <div class="schedule-item">
      <div class="sch-icon">${s.icon}</div>
      <div class="sch-info">
        <div class="sch-name">${s.name}</div>
        <div class="sch-time">${s.time} · ${s.days}</div>
      </div>
      <label class="toggle" title="Activer/désactiver">
        <input type="checkbox" checked>
        <span class="toggle-slider"></span>
      </label>
      <button class="sch-del" onclick="removeSchedule(${i})">✕</button>
    </div>`).join('');
  document.getElementById("schedule-list-items").innerHTML = html || '<p style="color:var(--text-muted);font-size:13px;padding:10px 0">Aucun blocage programmé.</p>';
}

function removeSchedule(i) {
  schedulesData.splice(i, 1);
  renderSchedules();
}

function addSchedule() {
  schedulesData.push({ name: "Nouveau blocage", time: "19:00 – 20:00", days: "Tous les jours", icon: "⏰" });
  renderSchedules();
  document.getElementById("modal-schedule").style.display = "none";
}

// ── LOCK ──
function toggleLock() {
  isLocked = !isLocked;
  const lockBtn = document.getElementById("lock-btn");
  const mainBlockBtn = document.getElementById("main-block-btn");
  const phoneScreen = document.querySelector(".phone-screen");
  const phoneLockIcon = document.getElementById("phone-lock-icon");
  const phoneStatusText = document.getElementById("phone-status-text");

  if (isLocked) {
    lockBtn.classList.add("locked");
    lockBtn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg> Débloquer`;
    if (mainBlockBtn) {
      mainBlockBtn.classList.add("locked");
      mainBlockBtn.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg> Débloquer le téléphone`;
    }
    if (phoneScreen) { phoneScreen.classList.add("locked"); phoneLockIcon.textContent = "🔒"; phoneStatusText.textContent = "Téléphone bloqué"; }
    showToast("📵 Téléphone d'Emma bloqué avec succès");
  } else {
    lockBtn.classList.remove("locked");
    lockBtn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg> Bloquer le téléphone`;
    if (mainBlockBtn) {
      mainBlockBtn.classList.remove("locked");
      mainBlockBtn.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg> Bloquer maintenant`;
    }
    if (phoneScreen) { phoneScreen.classList.remove("locked"); phoneLockIcon.textContent = "🔓"; phoneStatusText.textContent = "Téléphone débloqué"; }
    showToast("✅ Téléphone d'Emma débloqué");
  }
}

// ── TOAST ──
function showToast(msg) {
  const toast = document.createElement("div");
  toast.style.cssText = `
    position: fixed; bottom: 30px; right: 30px; z-index: 999;
    background: #1e2435; border: 1px solid rgba(99,102,241,0.3);
    border-radius: 10px; padding: 12px 20px; font-size: 13px;
    font-family: 'Sora', sans-serif; color: #e8eaf0;
    box-shadow: 0 8px 30px rgba(0,0,0,0.5);
    animation: slideIn 0.3s ease;
  `;
  toast.textContent = msg;
  const style = document.createElement("style");
  style.textContent = `@keyframes slideIn { from { transform: translateY(20px); opacity:0; } to { transform: translateY(0); opacity:1; } }`;
  document.head.appendChild(style);
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

// ── MODALS ──
function openModal(id) {
  const m = document.getElementById(id);
  if (m) { m.style.display = "flex"; }
}

function closeModal(event, overlay) {
  if (event.target === overlay) overlay.style.display = "none";
}

// ── PERIOD TABS ──
function addPeriodicTabListeners() {
  document.querySelectorAll(".period-tab").forEach(btn => {
    btn.addEventListener("click", function() {
      this.closest(".period-tabs").querySelectorAll(".period-tab").forEach(b => b.classList.remove("active"));
      this.classList.add("active");
    });
  });
}

// ── DAY BUTTONS ──
function initDaysBtns() {
  document.querySelectorAll(".day").forEach(btn => {
    btn.addEventListener("click", () => btn.classList.toggle("active"));
  });
}

// ── LIVE ACTIVITY SIMULATION ──
const liveMessages = [
  { icon: "📱", text: "Emma déverrouille le téléphone", alert: false },
  { icon: "▶️", text: "YouTube : nouvelle vidéo regardée", alert: false },
  { icon: "💬", text: "WhatsApp : message reçu", alert: false },
  { icon: "🚫", text: "TikTok : accès refusé (limite atteinte)", alert: true },
  { icon: "🌐", text: "Chrome ouvert — recherche en cours", alert: false },
];

let liveIndex = 0;
setInterval(() => {
  const feed = document.getElementById("activity-feed");
  if (!feed) return;
  const msg = liveMessages[liveIndex % liveMessages.length];
  const item = document.createElement("div");
  item.className = `activity-item ${msg.alert ? 'alert' : ''}`;
  item.innerHTML = `<div class="activity-icon">${msg.icon}</div><div class="activity-text">${msg.text}</div><div class="activity-time">maintenant</div>`;
  item.style.animation = "fadeIn 0.3s ease";
  feed.insertBefore(item, feed.firstChild);
  if (feed.children.length > 8) feed.removeChild(feed.lastChild);
  liveIndex++;
}, 8000);
