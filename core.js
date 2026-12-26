/* الأساس: الأيقونات، الحالة، الترجمة، الهيدر والتاب بار، الراوتر */
window.VIEWS = {};

/* ---------------- icons ---------------- */
const S = (p, extra) => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" ' + (extra || '') + '>' + p + '</svg>';
const IC = {
  home: S('<path d="M4 10.5 12 4l8 6.5"/><path d="M6 9.8V20h12V9.8"/>'),
  book: S('<path d="M5 4.5h9a3 3 0 0 1 3 3V20H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h9"/>'),
  users: S('<circle cx="9" cy="8" r="3"/><path d="M3.5 19c0-3 2.5-5 5.5-5s5.5 2 5.5 5"/><path d="M16 6.2a3 3 0 0 1 0 5.6"/><path d="M17.5 14.4c2 .7 3 2.3 3 4.6"/>'),
  bag: S('<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>'),
  user: S('<circle cx="12" cy="8" r="3.4"/><path d="M5 20c0-3.6 3-6 7-6s7 2.4 7 6"/>'),
  search: S('<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/>'),
  bell: S('<path d="M6.5 10a5.5 5.5 0 0 1 11 0c0 4 1.5 5.5 1.5 5.5H5S6.5 14 6.5 10z"/><path d="M10 19a2 2 0 0 0 4 0"/>'),
  bookmark: S('<path d="M7 4h10v16l-5-3.6L7 20z"/>'),
  lock: S('<rect x="5" y="10" width="14" height="10" rx="1.5"/><path d="M8.5 10V7.5a3.5 3.5 0 0 1 7 0V10"/>'),
  play: S('<path d="M8 5.5v13l11-6.5z" fill="currentColor" stroke="none"/>'),
  star: S('<path d="m12 4 2.4 5 5.6.7-4.1 3.9 1 5.4L12 16.4 7.1 19l1-5.4L4 9.7 9.6 9z" fill="currentColor" stroke="none"/>'),
  chevL: S('<path d="m14 6-6 6 6 6"/>'),
  chevR: S('<path d="m10 6 6 6-6 6"/>'),
  chevD: S('<path d="m6 10 6 6 6-6"/>'),
  check: S('<path d="m5 12.5 4.5 4.5L19 7"/>'),
  clock: S('<circle cx="12" cy="12" r="8"/><path d="M12 8v4.5l3 1.8"/>'),
  arrowR: S('<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>'),
  arrowL: S('<path d="M19 12H5"/><path d="m11 18-6-6 6-6"/>'),
  x: S('<path d="M6 6l12 12M18 6 6 18"/>'),
  download: S('<path d="M12 4v10"/><path d="m8 11 4 4 4-4"/><path d="M5 19h14"/>'),
  file: S('<path d="M6 3.5h7l5 5V21H6z"/><path d="M13 3.5V9h5"/>'),
  wallet: S('<rect x="3.5" y="6" width="17" height="13" rx="2"/><path d="M3.5 10h17"/><circle cx="16.5" cy="14.5" r="1"/>'),
  cog: S('<circle cx="12" cy="12" r="3"/><path d="M12 3.5v2M12 18.5v2M3.5 12h2M18.5 12h2M6 6l1.4 1.4M16.6 16.6 18 18M18 6l-1.4 1.4M7.4 16.6 6 18"/>'),
  help: S('<circle cx="12" cy="12" r="8.5"/><path d="M9.8 9.5a2.3 2.3 0 1 1 3.3 2.1c-.7.4-1.1.9-1.1 1.7"/><circle cx="12" cy="16.6" r=".6" fill="currentColor"/>'),
  shield: S('<path d="M12 3.5 19 6v6c0 4-3 6.8-7 8.5-4-1.7-7-4.5-7-8.5V6z"/><path d="m9 12 2 2 4-4"/>'),
  chart: S('<path d="M4 20h16"/><rect x="6" y="11" width="3" height="6"/><rect x="11" y="7" width="3" height="10"/><rect x="16" y="13" width="3" height="4"/>'),
  plus: S('<path d="M12 5v14M5 12h14"/>'),
  logout: S('<path d="M14 5H6v14h8"/><path d="M12 12h8"/><path d="m17 8 4 4-4 4"/>'),
  grid: S('<rect x="4" y="4" width="6.5" height="6.5"/><rect x="13.5" y="4" width="6.5" height="6.5"/><rect x="4" y="13.5" width="6.5" height="6.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5"/>'),
  list: S('<path d="M8 7h12M8 12h12M8 17h12"/><circle cx="4.5" cy="7" r=".8" fill="currentColor"/><circle cx="4.5" cy="12" r=".8" fill="currentColor"/><circle cx="4.5" cy="17" r=".8" fill="currentColor"/>'),
  video: S('<rect x="3.5" y="6" width="12" height="12" rx="1.5"/><path d="m15.5 11 5-3v8l-5-3z"/>'),
  quiz: S('<path d="M5 4.5h14v15H5z"/><path d="M9 9.5h6M9 13h6M9 16.5h3"/>'),
  note: S('<path d="M5 4.5h9l5 5V19.5H5z"/><path d="M9 12h6M9 15.5h4"/>'),
  clock2: S('<circle cx="12" cy="12" r="8"/><path d="M12 7.5V12l3.5 2"/>'),
  user2: S('<circle cx="12" cy="8" r="3.4"/><path d="M5 20c0-3.6 3-6 7-6s7 2.4 7 6"/>'),
  mail: S('<rect x="3.5" y="6" width="17" height="12" rx="1.5"/><path d="m4 7 8 6 8-6"/>'),
  phone: S('<path d="M7 4.5 9.5 9l-2 2a10 10 0 0 0 5.5 5.5l2-2L19.5 17v2.5H17C10 19.5 4.5 14 4.5 7V4.5z"/>'),
  spark: S('<path d="M12 4v4M12 16v4M4 12h4M16 12h4M6.5 6.5l2.5 2.5M15 15l2.5 2.5M17.5 6.5 15 9M9 15l-2.5 2.5"/>'),
  trash: S('<path d="M5 7h14"/><path d="M9 7V5h6v2"/><path d="M7 7l1 13h8l1-13"/>')
};

/* ---------------- state ---------------- */
const LS = {
  get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};

const S_ = {
  user: LS.get('k1_user', null),
  accent: LS.get('k1_accent', 'olive'),
  theme: LS.get('k1_theme', 'light'),
  lang: LS.get('k1_lang', 'ar'),
  radius: LS.get('k1_radius', 3),
  sub: LS.get('k1_sub', ['c1']),
  saved: LS.get('k1_saved', ['c3', 'c6']),
  prog: LS.get('k1_prog', { c1: { last: 'L2-3', pct: 42, done: ['L1-1', 'L1-2', 'L1-3', 'L1-4', 'L2-1', 'L2-2'] } }),
  quiz: LS.get('k1_quiz', {}),
  notes: LS.get('k1_notes', {}),
  read: LS.get('k1_read', []),
  tview: LS.get('k1_tview', 'list'),
  role: LS.get('k1_role', 'student')
};
const save = (k, v) => LS.set('k1_' + k, v);

/* ---------------- i18n ---------------- */
const AR = {
  home: 'الرئيسية', courses: 'الكورسات', myCourses: 'كورساتي', teachers: 'المحاضرين', store: 'المتجر',
  account: 'حسابي', search: 'بحث', notifications: 'الإشعارات', settings: 'الإعدادات', support: 'الدعم',
  packages: 'الباقات والعروض', saved: 'المحفوظات', wallet: 'المحفظة', admin: 'لوحة الأدمن',
  continueW: 'أكمل من حيث وقفت', all: 'الكل', details: 'تفاصيل', subscribe: 'اشترك في الكورس',
  freeSub: 'اشترك في الكورس مجاني', subscribed: 'أنت مشترك', locked: 'مقفول', free: 'مجاني',
  next: 'التالي', back: 'رجوع', content: 'المحتوى', ratings: 'التقييمات', minutes: 'دقيقة', lesson: 'درس',
  hours: 'ساعة', students: 'طالب', egp: 'ج.م', start: 'ابدأ الكورس', resume: 'كمّل الدرس',
  attachments: 'المرفقات', quiz: 'الكويز', notes: 'ملاحظات', supportTab: 'الدعم', rating: 'تقييمك',
  login: 'دخول', signup: 'حساب جديد', email: 'البريد أو الموبايل', password: 'كلمة المرور', name: 'الاسم',
  student: 'طالب', parent: 'ولي أمر', teacher: 'محاضر', welcome: 'أهلًا بيك في الخطوة أكاديمي',
  greeting: 'مساء الخير', today: 'خطوتك النهاردة', viewAll: 'الكل', buy: 'اشتري', reserve: 'احجز',
  soon: 'قريبًا', darkMode: 'الدارك مود', accentColor: 'لون الأكسنت', language: 'اللغة', logout: 'تسجيل الخروج',
  profile: 'البروفايل', empty: 'مفيش حاجة هنا لسه', balance: 'الرصيد', addBalance: 'إضافة رصيد',
  results: 'النتيجة', retry: 'إعادة المحاولة', backToLesson: 'رجوع للدرس', markAll: 'تعليم الكل كمقروء',
  role: 'الدور', loginBtn: 'دخول', demo: 'دخول سريع كطالب', browse: 'اتفرج على المنصة'
};
const EN = {
  home: 'Home', courses: 'Courses', myCourses: 'My courses', teachers: 'Teachers', store: 'Store',
  account: 'Account', search: 'Search', notifications: 'Notifications', settings: 'Settings', support: 'Support',
  packages: 'Packages & offers', saved: 'Saved', wallet: 'Wallet', admin: 'Admin panel',
  continueW: 'Continue where you stopped', all: 'All', details: 'Details', subscribe: 'Subscribe',
  freeSub: 'Subscribe — free', subscribed: 'Subscribed', locked: 'Locked', free: 'Free',
  next: 'Next', back: 'Back', content: 'Content', ratings: 'Ratings', minutes: 'min', lesson: 'lesson',
  hours: 'hrs', students: 'students', egp: 'EGP', start: 'Start course', resume: 'Resume lesson',
  attachments: 'Attachments', quiz: 'Quiz', notes: 'Notes', supportTab: 'Support', rating: 'Your rating',
  login: 'Sign in', signup: 'Sign up', email: 'Email or phone', password: 'Password', name: 'Name',
  student: 'Student', parent: 'Parent', teacher: 'Teacher', welcome: 'Welcome to Al-Khotwa Academy',
  greeting: 'Good evening', today: 'Your next step', viewAll: 'All', buy: 'Buy', reserve: 'Reserve',
  soon: 'Soon', darkMode: 'Dark mode', accentColor: 'Accent colour', language: 'Language', logout: 'Sign out',
  profile: 'Profile', empty: 'Nothing here yet', balance: 'Balance', addBalance: 'Add balance',
  results: 'Result', retry: 'Try again', backToLesson: 'Back to lesson', markAll: 'Mark all as read',
  role: 'Role', loginBtn: 'Sign in', demo: 'Quick demo as a student', browse: 'Look around'
};
const t = (k) => (S_.lang === 'en' ? (EN[k] || AR[k] || k) : (AR[k] || k));

/* ---------------- helpers ---------------- */
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.prototype.slice.call((r || document).querySelectorAll(s));
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const nf = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
const course = (id) => DB.courses.find(c => c.id === id);
const teacher = (id) => DB.teachers.find(x => x.id === id);
const isSub = (id) => S_.sub.indexOf(id) > -1;
const isSaved = (id) => S_.saved.indexOf(id) > -1;
const allLessons = (c) => c.chapters.reduce((a, ch) => a.concat(ch.lessons), []);
const lessonCount = (c) => allLessons(c).length;
const lessonBy = (c, lid) => allLessons(c).find(l => l.id === lid);
const firstLetter = (s) => (String(s).replace(/[^\u0621-\u064A]/g, '')[0] || 'خ');

function priceHTML(c, cls) {
  if (!c.price) return '<span class="price ' + (cls || '') + '"><b style="font-size:14px;font-family:var(--sans)">' + t('free') + '</b></span>';
  return '<span class="price ' + (cls || '') + '"><b>' + nf(c.price) + '</b><small>' + t('egp') + '</small></span>';
}
function starsHTML(n) {
  let o = '';
  for (let i = 0; i < 5; i++) o += IC.star;
  return '<span class="stars" aria-label="' + n + '">' + o + '</span>';
}
const LAT = { school: 'Secondary', health: 'Health', code: 'Code', biz: 'Business', lang: 'Languages' };
function mmss(sec) {
  sec = Math.max(0, Math.round(sec));
  return String(Math.floor(sec / 60)).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0');
}
function coverHTML(c, opt) {
  opt = opt || {};
  const tc = c.teacher ? teacher(c.teacher) : null;
  if (opt.hero) {
    return '<div class="cover hero cat-' + c.cat + '">' +
      '<div class="motif motif-' + c.cat + '"></div>' +
      '<span class="mark">' + String(DB.courses.indexOf(c) + 1).padStart(2, '0') + '</span>' +
      '<span class="ctag">' + c.catName + '</span>' +
      (opt.save === false ? '' : '<button class="save ' + (isSaved(c.id) ? 'on' : '') + '" data-act="save" data-id="' + c.id + '" aria-label="حفظ">' + IC.bookmark + '</button>') +
      '<div class="hero-in">' +
        '<span class="k">' + lessonCount(c) + ' درس · ' + c.hours + ' ساعة · ' + (LAT[c.cat] || '') + '</span>' +
        '<h1>' + esc(c.title) + '</h1>' +
        '<span class="hs">' + (tc ? esc(tc.name) : '') + ' · ' + esc(c.level) + '</span>' +
      '</div>' +
    '</div>';
  }
  return '<div class="cover cat-' + c.cat + '">' +
    '<div class="motif motif-' + c.cat + '"></div>' +
    '<span class="mark">' + String(DB.courses.indexOf(c) + 1).padStart(2, '0') + '</span>' +
    (opt.tag === false ? '' : '<span class="ctag">' + c.catName + '</span>') +
    (opt.save === false ? '' : '<button class="save ' + (isSaved(c.id) ? 'on' : '') + '" data-act="save" data-id="' + c.id + '" aria-label="حفظ">' + IC.bookmark + '</button>') +
    (opt.label ? '<span class="lbl">' + esc(opt.label) + '</span>' : '') +
    '</div>';
}
function avatarHTML(tch, cls) {
  return '<div class="avatar ' + (cls || '') + '">' + esc(tch.initials) + '</div>';
}
function verifHTML(v) { return v ? '<span class="verif" title="موثّق">' + IC.check + '</span>' : ''; }

let toastT = null;
function toast(msg) {
  const el = $('#toast');
  el.textContent = msg;
  el.classList.add('on');
  clearTimeout(toastT);
  toastT = setTimeout(() => el.classList.remove('on'), 2200);
}
function soon() { toast('قريبًا — النسخة دي تجريبية'); }

function openSheet(html) {
  $('#sheetBody').innerHTML = '<div class="grab"></div>' + html;
  $('#sheet').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeSheet() {
  $('#sheet').classList.remove('open');
  document.body.style.overflow = '';
}

/* ---------------- layout ---------------- */
const NAV = [
  { id: 'home', label: 'home', icon: 'home', href: '#/home' },
  { id: 'courses', label: 'courses', icon: 'book', href: '#/courses' },
  { id: 'mycourses', label: 'myCourses', icon: 'video', href: '#/mycourses' },
  { id: 'store', label: 'store', icon: 'bag', href: '#/store' },
  { id: 'account', label: 'account', icon: 'user', href: '#/account' }
];

function renderHeader(ctx) {
  const unread = DB.notifications.filter(n => n.unread && S_.read.indexOf(n.id) < 0).length;
  $('#hdr').innerHTML =
    '<a class="hdr-logo" href="#/home" aria-label="الرئيسية"><span class="logo-chip"><img src="logo.png" alt="الخطوة أكاديمي"></span></a>' +
    '<div class="hdr-ctx"><span class="k">AL-KHOTWA ACADEMY</span><span class="v">' + esc(ctx || '') + '</span></div>' +
    '<div class="hdr-actions">' +
      '<button class="icon-btn" data-act="search" aria-label="بحث">' + IC.search + '</button>' +
      '<button class="icon-btn" data-act="notifs" aria-label="الإشعارات">' + IC.bell + (unread ? '<span class="dot"></span>' : '') + '</button>' +
    '</div>';
}

function renderTabbar(active) {
  const show = S_.user && active !== 'auth' && active !== 'splash';
  const bar = $('#tabbar');
  bar.style.display = show ? '' : 'none';
  if (!show) return;
  bar.innerHTML = NAV.map(n =>
    '<a href="' + n.href + '" class="' + (n.id === active ? 'on' : '') + '">' + IC[n.icon] + '<span>' + t(n.label) + '</span></a>'
  ).join('');
}

/* ---------------- theme ---------------- */
function applyTheme() {
  document.documentElement.setAttribute('data-theme', S_.theme);
  document.documentElement.setAttribute('data-accent', S_.accent);
  document.documentElement.setAttribute('data-lang', S_.lang);
  document.documentElement.style.setProperty('--radius', S_.radius + 'px');
  document.documentElement.lang = S_.lang === 'en' ? 'en' : 'ar';
  document.documentElement.dir = S_.lang === 'en' ? 'ltr' : 'rtl';
  const meta = document.querySelector('meta[name=theme-color]');
  if (meta) meta.setAttribute('content', S_.theme === 'dark' ? '#12100D' : '#F6F2EA');
}

/* ---------------- router ---------------- */
function parseHash() {
  const raw = (location.hash || '').replace(/^#\/?/, '');
  const parts = raw.split('/').filter(Boolean);
  return { name: parts[0] || (S_.user ? 'home' : 'auth'), params: parts.slice(1) };
}

const CTX = {
  home: 'الرئيسية', courses: 'الكورسات', course: 'صفحة الكورس', lesson: 'الدرس', quiz: 'الكويز',
  teachers: 'المحاضرين', teacher: 'صفحة المحاضر', packages: 'الباقات والعروض', store: 'المتجر',
  account: 'حسابي', mycourses: 'كورساتي', saved: 'المحفوظات', notifications: 'الإشعارات',
  wallet: 'المحفظة', settings: 'الإعدادات', support: 'الدعم', admin: 'لوحة الأدمن', search: 'بحث', auth: 'الدخول'
};

let lastY = 0;
function onScroll() {
  const y = window.scrollY;
  const bar = $('#tabbar');
  if (!bar || bar.style.display === 'none') return;
  if (y > lastY + 6 && y > 90) bar.classList.add('hide');
  else if (y < lastY - 6) bar.classList.remove('hide');
  lastY = y;
}

function route() {
  const r = parseHash();
  if (r.name !== 'auth' && r.name !== 'splash' && !S_.user) { location.hash = '#/auth'; return; }
  const view = VIEWS[r.name];
  if (!view) { location.hash = '#/home'; return; }
  closeSheet();
  let ctx = CTX[r.name] || '';
  if (r.name === 'course') { const c = course(r.params[0]); if (c) ctx = c.title; }
  if (r.name === 'teacher') { const tt = teacher(r.params[0]); if (tt) ctx = tt.name; }
  if (r.name === 'lesson') { const c = course(r.params[0]); if (c) ctx = c.title; }
  renderHeader(ctx);
  renderTabbar(r.name);
  const app = $('#app');
  app.innerHTML = '<div class="fade-in">' + view(r.params) + '</div>';
  window.scrollTo(0, 0);
  lastY = 0;
  if (view.after) view.after(r.params);
  LS.set('k1_last', r.name);
}

window.addEventListener('hashchange', route);
window.addEventListener('scroll', onScroll, { passive: true });
