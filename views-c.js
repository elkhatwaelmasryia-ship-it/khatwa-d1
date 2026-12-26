/* الشاشات: الحساب، كورساتي، المحفوظات، الإشعارات، المحفظة، الإعدادات، الدعم، الأدمن، البحث */

const ACCENTS = [
  ['olive', 'زيتوني', '#3C4A3E'], ['wine', 'خمري', '#7B2D2D'], ['navy', 'كحلي', '#1F3A5C'],
  ['clay', 'طيني', '#7A4A2B'], ['gold', 'ذهبي', '#8A6A2F'], ['charcoal', 'فحمي', '#2B2B2B']
];

/* ---------------- account ---------------- */
VIEWS.account = function () {
  const u = S_.user || { name: 'أحمد', mail: 'demo@khatwa.app', role: 'student' };
  const myCount = S_.sub.length;
  const unread = DB.notifications.filter(n => n.unread && S_.read.indexOf(n.id) < 0).length;
  return '' +
    '<span class="overline">حسابك</span>' +
    '<h1 class="display t-hero" style="margin:10px 0 18px">' + t('account') + '</h1>' +

    '<div class="profile">' +
      '<div class="pat"></div>' +
      '<div class="in">' +
        '<div class="avatar lg">' + esc((u.name || 'أ')[0]) + '</div>' +
        '<div style="flex:1;min-width:0">' +
          '<div class="nm">' + esc(u.name || 'أحمد محمود') + '</div>' +
          '<div class="rl">' + (u.role === 'teacher' ? 'محاضر' : u.role === 'parent' ? 'ولي أمر' : 'طالب') + ' · الصف الثالث الثانوي</div>' +
          '<div class="tiny muted" style="margin-top:2px">' + esc(u.mail || 'demo@khatwa.app') + '</div>' +
        '</div>' +
      '</div>' +
    '</div>' +
    '<div class="stats">' +
      '<div><b>' + myCount + '</b><span>كورساتي</span></div>' +
      '<div><b>' + S_.saved.length + '</b><span>محفوظات</span></div>' +
      '<div><b>' + nf(DB.wallet.balance) + '</b><span>الرصيد ج.م</span></div>' +
    '</div>' +

    '<div class="rows" style="margin-top:22px">' +
      row('#/mycourses', 'video', t('myCourses'), myCount + ' كورس') +
      row('#/saved', 'bookmark', t('saved'), S_.saved.length + ' عنصر') +
      row('#/notifications', 'bell', t('notifications'), unread ? unread + ' جديد' : '') +
      row('#/wallet', 'wallet', t('wallet'), nf(DB.wallet.balance) + ' ج.م') +
      row('#/settings', 'cog', t('settings'), '') +
      row('#/support', 'help', t('support'), '') +
      row('#/admin', 'chart', t('admin'), 'نسخة خفيفة') +
    '</div>' +

    '<button class="row danger" data-act="logout" style="margin-top:8px">' +
      '<span class="ic">' + IC.logout + '</span><span class="lb">' + t('logout') + '</span><span class="cv">' + IC.chevL + '</span>' +
    '</button>' +

    '<div class="footer" style="margin-top:34px">' +
      '<div class="logo-chip"><img src="logo.png" alt="الخطوة أكاديمي"></div>' +
      '<div class="fl">AL-KHOTWA ACADEMY</div>' +
      '<div class="cp">نسخة تجريبية · كل البيانات وهمية</div>' +
    '</div>';
};

function row(href, icon, label, value, extra) {
  return '<a class="row" href="' + href + '" ' + (extra || '') + '>' +
    '<span class="ic">' + IC[icon] + '</span>' +
    '<span class="lb">' + label + '</span>' +
    (value ? '<span class="vl">' + value + '</span>' : '') +
    '<span class="cv">' + IC.chevL + '</span>' +
  '</a>';
}

/* ---------------- my courses ---------------- */
VIEWS.mycourses = function () {
  const mine = DB.courses.filter(c => isSub(c.id));
  return '' +
    '<span class="overline">متابعتك</span>' +
    '<h1 class="display t-hero" style="margin-top:10px">' + t('myCourses') + '</h1>' +
    '<p class="tiny muted" style="margin-top:6px">' + mine.length + ' كورس مفتوح · كمّل من أي حاجة وقفت عندها</p>' +
    '<div class="sec-rule" style="margin-top:18px"></div>' +
    (mine.length ? mine.map(c => {
      const p = S_.prog[c.id] || { pct: 0 };
      const l = lessonBy(c, (p.last || allLessons(c)[0].id)) || allLessons(c)[0];
      return '<div style="padding:16px 0;border-bottom:1px solid var(--line)">' +
        '<a class="c-row" href="#/course/' + c.id + '" style="border:0;padding:0">' +
          '<div class="thumb">' + coverHTML(c, { save: false, tag: false }) + '</div>' +
          '<div class="info"><div class="ttl">' + esc(c.title) + '</div>' +
            '<div class="sub">' + esc(teacher(c.teacher).name) + ' · ' + lessonCount(c) + ' درس</div>' +
            '<div class="bar" style="margin-top:8px"><i style="width:' + p.pct + '%"></i></div>' +
            '<div class="tiny muted" style="margin-top:6px">' + p.pct + '% · جاي: ' + esc(l.title) + '</div>' +
          '</div>' +
        '</a>' +
        '<a class="btn block sm" style="margin-top:12px" href="#/lesson/' + c.id + '/' + l.id + '">' + t('resume') + '</a>' +
      '</div>';
    }).join('') : '<div class="empty">' + IC.video + '<p>' + t('empty') + '</p><a class="btn sm" href="#/courses">اتفرج على الكورسات</a></div>') +
    '<div style="height:20px"></div>';
};

/* ---------------- saved ---------------- */
VIEWS.saved = function () {
  const list = DB.courses.filter(c => isSaved(c.id));
  return '' +
    '<span class="overline">هترجعله بعدين</span>' +
    '<h1 class="display t-hero" style="margin-top:10px">' + t('saved') + '</h1>' +
    '<div class="sec-rule" style="margin-top:18px"></div>' +
    (list.length ? list.map(c =>
      '<div class="c-row" style="align-items:center">' +
        '<a class="thumb" href="#/course/' + c.id + '" style="width:72px">' + coverHTML(c, { save: false, tag: false }) + '</a>' +
        '<a class="info" href="#/course/' + c.id + '"><div class="ttl">' + esc(c.title) + '</div>' +
          '<div class="sub">' + esc(teacher(c.teacher).name) + '</div>' +
          '<div class="foot">' + priceHTML(c) + '</div></a>' +
        '<button class="icon-btn" data-act="save" data-id="' + c.id + '" aria-label="إزالة">' + IC.bookmark + '</button>' +
      '</div>').join('') : '<div class="empty">' + IC.bookmark + '<p>' + t('empty') + '</p></div>') +
    '<div style="height:20px"></div>';
};

/* ---------------- notifications ---------------- */
VIEWS.notifications = function () {
  return '' +
    '<div style="display:flex;align-items:flex-end;justify-content:space-between">' +
      '<div><span class="overline">آخر الأخبار</span>' +
      '<h1 class="display t-hero" style="margin-top:10px">' + t('notifications') + '</h1></div>' +
      '<button class="sec-more" data-act="read-all" style="padding-bottom:8px">' + t('markAll') + '</button>' +
    '</div>' +
    '<div class="sec-rule" style="margin-top:18px"></div>' +
    '<div class="tl">' + DB.notifications.map(n => {
      const unread = n.unread && S_.read.indexOf(n.id) < 0;
      return '<div style="padding:14px 0;border-bottom:1px solid var(--line);display:flex;gap:10px">' +
        (unread ? '<span class="unread" style="margin-top:8px"></span>' : '<span style="width:6px;flex:none"></span>') +
        '<div style="flex:1"><div style="font-size:13.5px;font-weight:600">' + esc(n.t) + '</div>' +
        '<div class="tiny muted" style="margin-top:3px;line-height:1.8">' + esc(n.d) + '</div>' +
        '<div class="tiny muted" style="margin-top:5px;font-size:10px">' + esc(n.time) + '</div></div>' +
      '</div>';
    }).join('') + '</div>' +
    '<div style="height:20px"></div>';
};

/* ---------------- wallet ---------------- */
VIEWS.wallet = function () {
  return '' +
    '<span class="overline">محفظتك</span>' +
    '<h1 class="display t-hero" style="margin-top:10px">' + t('wallet') + '</h1>' +
    '<div style="margin-top:18px;background:var(--ink);color:var(--paper);border-radius:var(--radius);padding:20px;position:relative;overflow:hidden">' +
      '<div style="position:absolute;inset:0;opacity:.5;background-image:radial-gradient(circle at 18% 24%, rgba(255,255,255,.18) 0 1px, transparent 1.4px);background-size:16px 16px"></div>' +
      '<div style="position:relative">' +
        '<div style="font-size:10px;letter-spacing:.2em;opacity:.7">' + t('balance') + '</div>' +
        '<div style="font-family:var(--lat);font-size:40px;line-height:1.2;margin-top:4px">' + nf(DB.wallet.balance) + ' <span style="font-size:14px;opacity:.7">ج.م</span></div>' +
        '<div style="display:flex;gap:8px;margin-top:16px">' +
          '<button class="btn sm" style="background:var(--paper);color:var(--ink);border-color:var(--paper)" data-act="soon">' + t('addBalance') + '</button>' +
          '<button class="btn sm ghost" style="border-color:rgba(255,255,255,.35);color:var(--paper)" data-act="soon">تحويل رصيد</button>' +
        '</div>' +
      '</div>' +
    '</div>' +
    '<div class="sec"><div class="sec-head"><div><span class="idx">— الحركة</span><h2 class="sec-title">آخر العمليات</h2></div></div>' +
    '<div class="sec-rule"></div>' +
    DB.wallet.tx.map(tx =>
      '<div class="row" style="cursor:default">' +
        '<span class="ic">' + (tx.amt > 0 ? IC.plus : IC.wallet) + '</span>' +
        '<span class="lb">' + esc(tx.t) + '<div class="tiny muted">' + esc(tx.d) + '</div></span>' +
        '<span class="vl" style="font-family:var(--lat);font-size:15px;color:' + (tx.amt > 0 ? 'var(--ok)' : 'var(--ink)') + '">' + (tx.amt > 0 ? '+' : '') + nf(tx.amt) + '</span>' +
      '</div>').join('') +
    '</div>' +
    '<div class="note-box" style="margin-top:18px">الدفع والمحفظة في النسخة التجريبية للعرض بس — مفيش أي مبالغ حقيقية.</div>';
};

/* ---------------- settings ---------------- */
VIEWS.settings = function () {
  return '' +
    '<span class="overline">على مزاجك</span>' +
    '<h1 class="display t-hero" style="margin-top:10px">' + t('settings') + '</h1>' +

    '<div class="sec">' +
      '<div class="sec-head"><div><span class="idx">01</span><h2 class="sec-title">' + t('accentColor') + '</h2></div></div>' +
      '<div class="sec-rule"></div>' +
      '<div class="swatches">' + ACCENTS.map(a =>
        '<div><button class="swatch ' + (S_.accent === a[0] ? 'on' : '') + '" style="background:' + a[2] + '" data-act="accent" data-id="' + a[0] + '" aria-label="' + a[1] + '"></button>' +
        '<div class="sw-name">' + a[1] + '</div></div>').join('') +
      '</div>' +
      '<p class="tiny muted" style="margin-top:10px">اللون بيتغيّر في كل المنصة فورًا — من غير ما تحتاج تحفظ.</p>' +
    '</div>' +

    '<div class="sec">' +
      '<div class="sec-head"><div><span class="idx">02</span><h2 class="sec-title">المظهر</h2></div></div>' +
      '<div class="sec-rule"></div>' +
      '<div class="row" style="cursor:default"><span class="ic">' + IC.spark + '</span><span class="lb">' + t('darkMode') + '</span>' +
        '<button class="sw ' + (S_.theme === 'dark' ? 'on' : '') + '" data-act="theme"><i></i></button></div>' +
      '<div class="row" style="cursor:default"><span class="ic">' + IC.grid + '</span><span class="lb">استدارة الزوايا</span>' +
        '<input type="range" min="0" max="14" value="' + S_.radius + '" data-act="radius" style="width:110px;accent-color:var(--accent)"></div>' +
    '</div>' +

    '<div class="sec">' +
      '<div class="sec-head"><div><span class="idx">03</span><h2 class="sec-title">' + t('language') + '</h2></div></div>' +
      '<div class="sec-rule"></div>' +
      '<div class="row" style="cursor:default"><span class="ic">' + IC.help + '</span><span class="lb">لغة الواجهة</span>' +
        '<div class="seg"><button class="' + (S_.lang === 'ar' ? 'on' : '') + '" data-act="lang" data-id="ar">عربي</button>' +
        '<button class="' + (S_.lang === 'en' ? 'on' : '') + '" data-act="lang" data-id="en">English</button></div></div>' +
      '<p class="tiny muted" style="margin-top:8px">المحتوى (أسماء الكورسات والدروس) عربي في النسختين — الترجمة للواجهة بس.</p>' +
    '</div>' +

    '<div class="sec">' +
      '<div class="sec-head"><div><span class="idx">04</span><h2 class="sec-title">الحساب</h2></div></div>' +
      '<div class="sec-rule"></div>' +
      '<button class="row" data-act="soon"><span class="ic">' + IC.user2 + '</span><span class="lb">' + t('profile') + '</span><span class="vl">' + esc((S_.user && S_.user.name) || 'أحمد') + '</span><span class="cv">' + IC.chevL + '</span></button>' +
      '<button class="row" data-act="soon"><span class="ic">' + IC.lock + '</span><span class="lb">كلمة المرور</span><span class="cv">' + IC.chevL + '</span></button>' +
      '<button class="row danger" data-act="reset"><span class="ic">' + IC.trash + '</span><span class="lb">مسح بيانات النسخة التجريبية</span></button>' +
    '</div>' +
    '<div style="height:20px"></div>';
};

/* ---------------- support ---------------- */
let SUP = [{ me: false, txt: 'أهلًا بيك في دعم الخطوة أكاديمي 👋 اكتب مشكلتك وهنرد عليك في نفس اليوم.' }];

VIEWS.support = function () {
  const topics = ['مشكلة في الدفع', 'الكورس مش بيفتح', 'مشكلة تقنية', 'اقتراح'];
  return '' +
    '<span class="overline">احنا معاك</span>' +
    '<h1 class="display t-hero" style="margin-top:10px">' + t('support') + '</h1>' +
    '<p class="tiny muted" style="margin-top:6px">يوميًا من 10 صباحًا لـ 10 مساءً · الرد عادة في أقل من ساعة.</p>' +
    '<div class="chips" style="margin-top:16px">' + topics.map(x => '<button class="chip" data-act="topic" data-id="' + esc(x) + '">' + x + '</button>').join('') + '</div>' +

    '<div id="supThread" style="margin-top:22px">' + SUP.map(m =>
      '<div style="display:flex;justify-content:flex-start;margin-bottom:10px">' +
        '<div style="max-width:84%;padding:11px 14px;border-radius:8px;font-size:13px;line-height:1.8;' +
          (m.me ? 'background:var(--ink);color:var(--paper);border-end-end-radius:2px' : 'background:var(--surface);border:1px solid var(--line);border-end-start-radius:2px') + '">' + esc(m.txt) + '</div>' +
      '</div>').join('') + '</div>' +

    '<div style="display:flex;gap:8px;align-items:flex-end;border-top:1px solid var(--line);padding-top:14px;margin-top:8px">' +
      '<textarea id="supIn" placeholder="اكتب رسالتك…" style="flex:1;border:1px solid var(--line);border-radius:2px;background:transparent;padding:10px;min-height:46px;max-height:120px;outline:none;font-size:13px"></textarea>' +
      '<button class="btn" data-act="sup-send" style="min-height:46px">إرسال</button>' +
    '</div>' +

    '<div class="sec">' +
      '<div class="sec-head"><div><span class="idx">— قنوات</span><h2 class="sec-title">طرق تانية</h2></div></div>' +
      '<div class="sec-rule"></div>' +
      '<button class="row" data-act="soon"><span class="ic">' + IC.phone + '</span><span class="lb">اتصال بالدعم</span><span class="cv">' + IC.chevL + '</span></button>' +
      '<button class="row" data-act="soon"><span class="ic">' + IC.mail + '</span><span class="lb">إيميل الدعم</span><span class="cv">' + IC.chevL + '</span></button>' +
    '</div>' +
    '<div style="height:20px"></div>';
};

/* ---------------- admin ---------------- */
VIEWS.admin = function () {
  const days = [['س', 62], ['ح', 88], ['ن', 74], ['ث', 96], ['ر', 120], ['خ', 48], ['ج', 30]];
  const max = 130;
  return '' +
    '<a class="back" href="#/account">' + IC.chevR + ' ' + t('back') + '</a>' +
    '<span class="overline">لوحة خفيفة</span>' +
    '<h1 class="display t-hero" style="margin-top:10px">لوحة الأدمن</h1>' +
    '<p class="tiny muted" style="margin-top:6px">أرقام تجريبية — الشكل بس، مفيش ربط بباك إند.</p>' +

    '<div class="kpis" style="margin-top:18px">' +
      '<div class="kpi"><span class="k">الطلاب</span><b>1,284</b><small>+36 هذا الأسبوع</small></div>' +
      '<div class="kpi"><span class="k">الاشتراكات</span><b>342</b><small>+12 اليوم</small></div>' +
      '<div class="kpi"><span class="k">الكورسات</span><b>8</b><small>2 تحت المراجعة</small></div>' +
      '<div class="kpi"><span class="k">المبيعات</span><b>84,600</b><small>ج.م هذا الشهر</small></div>' +
    '</div>' +

    '<div class="sec"><div class="sec-head"><div><span class="idx">— آخر أسبوع</span><h2 class="sec-title">الاشتراكات</h2></div>' +
      '<span class="tiny muted">518 إجمالي</span></div>' +
      '<div class="sec-rule"></div>' +
      '<div class="chart">' + days.map((d, i) =>
        '<div class="b ' + (d[1] === 120 ? 'hi' : '') + '"><i style="height:' + Math.round(d[1] / max * 100) + '%"></i><span>' + d[0] + '</span></div>').join('') + '</div>' +
    '</div>' +

    '<div class="sec"><div class="sec-head"><div><span class="idx">— مباشر</span><h2 class="sec-title">أحدث الاشتراكات</h2></div></div>' +
      '<div class="sec-rule"></div>' +
      [['سارة محمود', 'الأحياء — ثالثة ثانوي', 'من 4 دقايق', '950'], ['يوسف علي', 'باقة التمريض', 'من 22 دقيقة', '2,600'],
       ['مريم حسن', 'Python للمبتدئين', 'من ساعة', '850'], ['كريم فتحي', 'الإنجليزية — الامتحان', 'من ساعتين', '700']].map(r =>
        '<div class="row" style="cursor:default">' +
          '<span class="avatar sm">' + esc(r[0][0]) + '</span>' +
          '<span class="lb">' + esc(r[0]) + '<div class="tiny muted">' + esc(r[1]) + '</div></span>' +
          '<span class="vl" style="text-align:end">' + r[3] + ' ج.م<div class="tiny muted">' + esc(r[2]) + '</div></span>' +
        '</div>').join('') +
    '</div>' +

    '<div class="sec"><div class="sec-head"><div><span class="idx">— إجراءات</span><h2 class="sec-title">إضافة سريعة</h2></div></div>' +
      '<div class="sec-rule"></div>' +
      '<div class="two">' +
        '<button class="btn ghost" data-act="soon">' + IC.plus + ' كورس جديد</button>' +
        '<button class="btn ghost" data-act="soon">' + IC.bell + ' إشعار للطلاب</button>' +
        '<button class="btn ghost" data-act="soon">' + IC.users + ' إضافة محاضر</button>' +
        '<button class="btn ghost" data-act="soon">' + IC.chart + ' تقرير المبيعات</button>' +
      '</div>' +
    '</div>' +
    '<div style="height:20px"></div>';
};

/* ---------------- search ---------------- */
VIEWS.search = function () {
  return '' +
    '<span class="overline">دوّر على حاجة</span>' +
    '<h1 class="display t-xl" style="margin-top:10px;margin-bottom:16px">بحث</h1>' +
    '<div class="search-in">' + IC.search +
      '<input id="searchInput" type="text" placeholder="اسم كورس أو محاضر…" autocomplete="off" autofocus>' +
    '</div>' +
    '<div id="searchResults">' +
      '<p class="tiny muted">اكتب حرفين على الأقل — أو اختار من المقترحات:</p>' +
      '<div class="chips" style="margin-top:14px">' + ['أحياء', 'تمريض', 'Python', 'إنجليزي', 'محاسبة'].map(x =>
        '<button class="chip" data-act="sq" data-id="' + x + '">' + x + '</button>').join('') + '</div>' +
    '</div>';
};

function searchResultsHTML(q) {
  q = (q || '').trim();
  if (q.length < 2) return '';
  const cs = DB.courses.filter(c => (c.title + ' ' + c.catName).toLowerCase().indexOf(q.toLowerCase()) > -1);
  const ts = DB.teachers.filter(x => (x.name + ' ' + x.role).toLowerCase().indexOf(q.toLowerCase()) > -1);
  if (!cs.length && !ts.length) return '<div class="empty">' + IC.search + '<p>مفيش نتائج لـ «' + esc(q) + '»</p></div>';
  return (ts.length ? '<div class="sec" style="margin-top:0"><span class="overline plain">محاضرين</span><div class="sec-rule" style="margin:10px 0 4px"></div>' +
    ts.map(x => '<a class="c-row" href="#/teacher/' + x.id + '">' + avatarHTML(x) +
      '<div class="info"><div class="ttl">' + esc(x.name) + '</div><div class="sub">' + esc(x.role) + '</div></div></a>').join('') + '</div>' : '') +
    (cs.length ? '<div class="sec"><span class="overline plain">كورسات</span><div class="sec-rule" style="margin:10px 0 4px"></div>' +
      cs.map(c => '<a class="c-row" href="#/course/' + c.id + '">' +
        '<div class="thumb">' + coverHTML(c, { save: false, tag: false }) + '</div>' +
        '<div class="info"><div class="ttl">' + esc(c.title) + '</div><div class="sub">' + esc(teacher(c.teacher).name) + '</div>' +
        '<div class="foot">' + priceHTML(c) + '</div></div></a>').join('') + '</div>' : '');
}
