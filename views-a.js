/* الشاشات: الدخول، الرئيسية، الكورسات، صفحة الكورس */

let authMode = 'login';

/* ---------------- auth ---------------- */
VIEWS.auth = function () {
  const roles = [
    { id: 'student', label: 'student', icon: 'user2' },
    { id: 'parent', label: 'parent', icon: 'users' },
    { id: 'teacher', label: 'teacher', icon: 'book' }
  ];
  const isSignup = authMode === 'signup';
  return '' +
    '<div style="padding-top:22px">' +
      '<span class="overline">' + t('welcome') + '</span>' +
      '<h1 class="display t-hero" style="margin-top:14px">' + (isSignup ? 'اعمل حسابك في دقيقة' : 'ادخل على منصتك') + '</h1>' +
      '<p class="lead" style="margin-top:10px">اختار دورك الأول، وبعدها كل حاجة بتتظبط على مقاسك.</p>' +

      '<div class="sec" style="margin-top:26px">' +
        '<span class="overline plain" style="margin-bottom:10px;display:block">' + t('role') + '</span>' +
        '<div class="role-cards">' + roles.map(r =>
          '<button class="role ' + (S_.role === r.id ? 'on' : '') + '" data-act="role" data-id="' + r.id + '">' +
            IC[r.icon] + '<span>' + t(r.label) + '</span><span class="tick">' + IC.check + '</span>' +
          '</button>').join('') +
        '</div>' +
      '</div>' +

      '<div class="sec" style="margin-top:26px">' +
        '<div class="seg" style="width:100%;justify-content:center">' +
          '<button class="' + (isSignup ? '' : 'on') + '" data-act="authmode" data-id="login" style="flex:1">' + t('login') + '</button>' +
          '<button class="' + (isSignup ? 'on' : '') + '" data-act="authmode" data-id="signup" style="flex:1">' + t('signup') + '</button>' +
        '</div>' +
        '<form id="authForm" style="margin-top:24px">' +
          (isSignup ? '<label class="field"><span class="lab">' + t('name') + '</span><input id="fName" type="text" placeholder="أحمد محمود" autocomplete="name"></label>' : '') +
          '<label class="field"><span class="lab">' + t('email') + '</span><input id="fMail" type="text" placeholder="name@mail.com" autocomplete="username"></label>' +
          '<label class="field"><span class="lab">' + t('password') + '</span><input id="fPass" type="password" placeholder="••••••••" autocomplete="current-password"></label>' +
          '<button class="btn block" type="submit" style="margin-top:6px">' + (isSignup ? 'إنشاء الحساب' : t('loginBtn')) + '</button>' +
        '</form>' +
        '<button class="btn ghost block" data-act="demo" style="margin-top:10px">' + t('demo') + '</button>' +
        '<p class="tiny muted" style="text-align:center;margin-top:16px;line-height:1.9">نسخة تجريبية — الدخول وهمي، أي بيانات بتشتغل، ومفيش أي بيانات حقيقية بتتخزن بره الجهاز.</p>' +
      '</div>' +

      '<div class="footer" style="margin-top:40px">' +
        '<div class="logo-chip"><img src="logo.png" alt="الخطوة أكاديمي"></div>' +
        '<div class="fl">AL-KHOTWA ACADEMY</div>' +
      '</div>' +
    '</div>';
};

/* ---------------- home ---------------- */
function arabicDate() {
  const d = new Date();
  const days = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
  const months = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  return days[d.getDay()] + '، ' + d.getDate() + ' ' + months[d.getMonth()] + ' ' + d.getFullYear();
}

function continueCard() {
  const ids = Object.keys(S_.prog);
  if (!ids.length) return '';
  const id = ids[0];
  const c = course(id);
  if (!c) return '';
  const p = S_.prog[id];
  const l = lessonBy(c, p.last) || allLessons(c)[0];
  return '<a class="cont" href="#/lesson/' + c.id + '/' + l.id + '">' +
    '<div class="thumb">' + coverHTML(c, { tag: false, save: false }) + '</div>' +
    '<div class="info">' +
      '<div class="k">' + t('continueW') + '</div>' +
      '<div class="ttl">' + esc(c.title) + '</div>' +
      '<div class="sub">' + esc(l.title) + '</div>' +
      '<div class="bar"><i style="width:' + p.pct + '%"></i></div>' +
    '</div>' +
    '<span class="go">' + IC.chevL + '</span>' +
  '</a>';
}

VIEWS.home = function () {
  const name = (S_.user && S_.user.name) ? S_.user.name : 'أحمد';
  const courses = DB.courses;
  const mySub = courses.filter(c => isSub(c.id));
  const others = courses.filter(c => !isSub(c.id));
  const list = mySub.concat(others).slice(0, 6);

  return '' +
    '<div class="greet">' +
      '<div class="date">' + arabicDate() + '</div>' +
      '<h1>' + t('greeting') + '، ' + esc(name) + '</h1>' +
      '<p>' + t('today') + ': درس واحد يخلّص شابتر الوراثة.</p>' +
    '</div>' +

    continueCard() +

    '<div class="sec">' +
      '<div class="sec-head"><div><span class="idx">01 — ' + t('courses') + '</span><h2 class="sec-title">' + t('courses') + '</h2></div>' +
        '<a class="sec-more" href="#/courses">' + t('viewAll') + IC.chevL + '</a></div>' +
      '<div class="sec-rule"></div>' +
      '<div class="hscroll">' + list.map(c =>
        '<a class="c-card" href="#/course/' + c.id + '">' + coverHTML(c) +
          '<div class="body">' +
            '<div class="ttl">' + esc(c.title) + '</div>' +
            '<div class="who">' + esc(teacher(c.teacher).name) + '</div>' +
            '<div class="meta">' + priceHTML(c) +
              '<span class="rate">' + IC.star + '<b>' + c.rating + '</b></span>' +
            '</div>' +
          '</div>' +
        '</a>').join('') +
      '</div>' +
    '</div>' +

    '<div class="sec">' +
      '<div class="sec-head"><div><span class="idx">02 — ' + t('packages') + '</span><h2 class="sec-title">' + t('packages') + '</h2></div>' +
        '<a class="sec-more" href="#/packages">' + t('viewAll') + IC.chevL + '</a></div>' +
      '<div class="sec-rule"></div>' +
      '<div class="hscroll">' + DB.packages.map(p =>
        '<a class="pkg-card" href="#/packages">' + coverHTML({ id: p.id, title: p.title, cat: p.cat, catName: p.tag }, { save: false, label: p.count + ' كورسات' }) +
          '<div class="body">' +
            '<div class="ttl">' + esc(p.title) + '</div>' +
            '<div class="row">' + priceHTML(p) + '<span class="price old"><b>' + nf(p.old) + '</b></span></div>' +
          '</div>' +
        '</a>').join('') +
      '</div>' +
    '</div>' +

    '<div class="sec">' +
      '<div class="sec-head"><div><span class="idx">03 — ' + t('teachers') + '</span><h2 class="sec-title">' + t('teachers') + '</h2></div>' +
        '<a class="sec-more" href="#/teachers">' + t('viewAll') + IC.chevL + '</a></div>' +
      '<div class="sec-rule"></div>' +
      '<div class="hscroll">' + DB.teachers.map(x =>
        '<a class="t-card" href="#/teacher/' + x.id + '">' + avatarHTML(x) +
          '<div class="nm">' + esc(x.name) + '</div>' +
          '<div class="rl">' + esc(x.role.replace('مدرّس ', '').replace('مدرّسة ', '')) + '</div>' +
        '</a>').join('') +
      '</div>' +
    '</div>' +

    '<div class="sec">' +
      '<div class="sec-head"><div><span class="idx">04 — ' + t('store') + '</span><h2 class="sec-title">' + t('store') + '</h2></div>' +
        '<a class="sec-more" href="#/store">' + t('viewAll') + IC.chevL + '</a></div>' +
      '<div class="sec-rule"></div>' +
      '<div class="store-grid">' + DB.store.slice(0, 2).map(s =>
        '<div class="prod">' +
          '<div class="plate cat-' + s.cat + '"><span class="mark">' + s.mark + '</span></div>' +
          '<div class="body"><div class="nm">' + esc(s.name) + '</div>' +
            priceHTML({ price: s.price }) +
            '<button class="btn ghost sm" data-act="store" data-id="' + s.id + '">' + (s.kind === 'buy' ? t('buy') : t('reserve')) + '</button>' +
          '</div>' +
        '</div>').join('') +
      '</div>' +
    '</div>' +

    '<div class="footer">' +
      '<div class="hair" style="margin-bottom:26px"></div>' +
      '<div class="logo-chip"><img src="logo.png" alt="الخطوة أكاديمي"></div>' +
      '<div class="fl">AL-KHOTWA ACADEMY</div>' +
      '<div class="links"><a href="#/courses">' + t('courses') + '</a><a href="#/teachers">' + t('teachers') + '</a><a href="#/support">' + t('support') + '</a><a href="#/settings">' + t('settings') + '</a></div>' +
      '<div class="cp">© 2026 الخطوة أكاديمي — نموذج تصميم تجريبي</div>' +
    '</div>';
};

/* ---------------- courses ---------------- */
let catFilter = 'all';
let sortBy = 'new';

VIEWS.courses = function () {
  const cats = [['all', t('all')], ['school', 'ثانوي'], ['health', 'صحة'], ['code', 'برمجة'], ['biz', 'أعمال'], ['lang', 'لغات']];
  let list = DB.courses.slice();
  if (catFilter !== 'all') list = list.filter(c => c.cat === catFilter);
  if (sortBy === 'rate') list.sort((a, b) => b.rating - a.rating);
  if (sortBy === 'price') list.sort((a, b) => a.price - b.price);
  const q = ($('#searchInput') && $('#searchInput').value || '').trim();

  return '' +
    '<span class="overline">المكتبة</span>' +
    '<h1 class="display t-hero" style="margin-top:10px">' + t('courses') + '</h1>' +
    '<p class="tiny muted" style="margin-top:6px">' + DB.courses.length + ' كورس · ' + DB.teachers.length + ' محاضرين</p>' +

    '<div class="chips" style="margin-top:18px">' + cats.map(c =>
      '<button class="chip ' + (catFilter === c[0] ? 'on' : '') + '" data-act="cat" data-id="' + c[0] + '">' + c[1] + '</button>').join('') +
    '</div>' +

    '<div style="display:flex;align-items:center;justify-content:space-between;margin:14px 0 4px">' +
      '<span class="tiny muted">' + list.length + ' نتيجة</span>' +
      '<div style="display:flex;gap:6px">' +
        '<button class="chip ' + (sortBy === 'new' ? 'on' : '') + '" data-act="sort" data-id="new" style="height:28px;font-size:11px">الأحدث</button>' +
        '<button class="chip ' + (sortBy === 'rate' ? 'on' : '') + '" data-act="sort" data-id="rate" style="height:28px;font-size:11px">الأعلى تقييمًا</button>' +
        '<button class="chip ' + (sortBy === 'price' ? 'on' : '') + '" data-act="sort" data-id="price" style="height:28px;font-size:11px">الأرخص</button>' +
      '</div>' +
    '</div>' +

    '<div>' + (list.length ? list.map(c =>
      '<a class="c-row" href="#/course/' + c.id + '">' +
        '<div class="thumb">' + coverHTML(c, { save: false, tag: false }) + '</div>' +
        '<div class="info">' +
          '<div class="ttl">' + esc(c.title) + '</div>' +
          '<div class="sub">' + esc(teacher(c.teacher).name) + ' · ' + c.hours + ' ' + t('hours') + ' · ' + lessonCount(c) + ' ' + t('lesson') + '</div>' +
          '<div class="foot">' + priceHTML(c) +
            (isSub(c.id) ? '<span class="badge-ok">' + t('subscribed') + '</span>' :
              '<span class="rate">' + IC.star + '<b>' + c.rating + '</b><span class="muted tiny">(' + nf(c.students) + ')</span></span>') +
          '</div>' +
        '</div>' +
      '</a>').join('') : '<div class="empty">' + IC.book + '<p>' + t('empty') + '</p></div>') + '</div>' +
    '<div style="height:20px"></div>';
};

/* ---------------- course page ---------------- */
VIEWS.course = function (p) {
  const c = course(p[0]);
  if (!c) return '<div class="empty"><p>الكورس مش موجود</p></div>';
  const tc = teacher(c.teacher);
  const sub = isSub(c.id);
  const total = lessonCount(c);
  const prog = S_.prog[c.id];
  const priceBlock = sub
    ? '<div class="buy-box">' +
        '<div class="top"><div><span class="badge-ok" style="font-size:12.5px;padding:5px 11px">' + IC.check + ' ' + t('subscribed') + '</span>' +
        '<div class="tiny muted" style="margin-top:8px">' + (prog ? 'كمّلت ' + prog.pct + '% من الكورس' : 'الكورس مفتوح لك بالكامل') + '</div></div></div>' +
        '<a class="btn block accent" href="#/lesson/' + c.id + '/' + (prog ? prog.last : allLessons(c)[0].id) + '">' + t('resume') + '</a>' +
      '</div>'
    : '<div class="buy-box">' +
        '<div class="top"><div>' + priceHTML(c) + (c.old ? ' <span class="price old"><b>' + nf(c.old) + '</b></span>' : '') +
          '<div class="tiny muted" style="margin-top:4px">' + total + ' درس · ' + c.hours + ' ' + t('hours') + ' · وصول سنة كاملة</div></div>' +
          '<span class="tag">' + (c.price ? 'دفعة واحدة' : t('free')) + '</span></div>' +
        '<button class="btn block ' + (c.price ? '' : 'ok') + '" data-act="subscribe" data-id="' + c.id + '">' +
          (c.price ? t('subscribe') : t('freeSub')) + '</button>' +
        '<div class="note">' + (c.price ? 'دفع آمن · فودافون كاش، إنستاباي، فيزا، فوري' : 'الكورس مجاني بالكامل — مش محتاج دفع') + '</div>' +
      '</div>';

  return '' +
    '<a class="back" href="#/courses">' + IC.chevR + ' ' + t('back') + '</a>' +
    '<div class="banner">' + coverHTML(c) + '</div>' +
    '<div class="course-head">' +
      '<div style="display:flex;align-items:center;gap:8px;margin-top:14px">' +
        '<span class="tag accent">' + c.catName + '</span>' +
        '<span class="tag">' + esc(c.level) + '</span>' +
      '</div>' +
      '<h1>' + esc(c.title) + '</h1>' +
      '<div class="meta-row">' +
        '<span class="rate">' + IC.star + '<b>' + c.rating + '</b><span class="muted">(' + nf(c.students) + ' ' + t('students') + ')</span></span>' +
        '<span class="dot"></span><span>' + c.hours + ' ' + t('hours') + '</span>' +
        '<span class="dot"></span><span>' + total + ' ' + t('lesson') + '</span>' +
        '<span class="dot"></span><span>آخر تحديث ' + esc(c.updated) + '</span>' +
      '</div>' +
      '<a class="teacher-row" href="#/teacher/' + tc.id + '">' + avatarHTML(tc) +
        '<div style="flex:1"><div class="nm">' + esc(tc.name) + verifHTML(tc.verified) + '</div><div class="rl">' + esc(tc.role) + '</div></div>' +
        '<span class="cv muted">' + IC.chevL + '</span>' +
      '</a>' +
      '<p class="lead" style="margin-top:18px">' + esc(c.desc) + '</p>' +
      priceBlock +
    '</div>' +

    '<div class="sec">' +
      '<div class="sec-head"><div><span class="idx">— ' + t('content') + '</span><h2 class="sec-title">' + t('content') + '</h2></div>' +
        '<span class="tiny muted">' + c.chapters.length + ' شابتر</span></div>' +
      '<div class="sec-rule"></div>' +
      c.chapters.map((ch, i) => {
        const unlocked = sub || c.price === 0;
        const freeFirst = i === 0;
        return '<div class="chap' + (i === 0 ? ' open' : '') + '" data-chap="' + i + '">' +
          '<button class="chap-h" data-act="chap" data-id="' + i + '">' +
            '<span class="n">' + (i + 1) + '</span>' +
            '<span class="tt"><b>' + esc(ch.title) + '</b><small>' + ch.lessons.length + ' ' + t('lesson') + ' · ' + ch.lessons.reduce((a, l) => a + l.min, 0) + ' ' + t('minutes') + '</small></span>' +
            (unlocked || freeFirst ? '' : '<span class="badge-lock">' + IC.lock + '</span>') +
            '<span class="cv">' + IC.chevD + '</span>' +
          '</button>' +
          '<div class="chap-b">' + ch.lessons.map((l, j) => {
            const open = unlocked || (freeFirst && j === 0);
            const cur = prog && prog.last === l.id;
            return '<button class="lesson ' + (open ? '' : 'locked') + ' ' + (freeFirst && j === 0 && !unlocked ? 'free' : '') + ' ' + (cur ? 'cur' : '') + '" data-act="lesson" data-id="' + c.id + '/' + l.id + '">' +
              '<span class="ic">' + (open ? IC.play : IC.lock) + '</span>' +
              '<span class="tt">' + esc(l.title) + (freeFirst && j === 0 && !unlocked ? ' <span class="tag accent" style="font-size:9px;padding:0 6px">معاينة</span>' : '') + '</span>' +
              '<span class="du">' + l.min + '′</span>' +
            '</button>';
          }).join('') + '</div>' +
        '</div>';
      }).join('') +
    '</div>' +

    '<div class="sec">' +
      '<div class="sec-head"><div><span class="idx">— ' + t('ratings') + '</span><h2 class="sec-title">' + t('ratings') + '</h2></div>' +
        '<span class="tiny muted">' + nf(c.students) + ' تقييم</span></div>' +
      '<div class="sec-rule"></div>' +
      '<div class="rating-big"><div class="n">' + c.rating + '</div><div>' + starsHTML(c.rating) +
        '<div class="tiny muted" style="margin-top:4px">من ' + nf(c.students) + ' طالب</div></div></div>' +
      DB.reviews.map(r =>
        '<div class="review"><div class="top"><div class="avatar sm">' + esc(r.nm[0]) + '</div>' +
          '<div><div class="nm">' + esc(r.nm) + '</div><div style="margin-top:2px">' + starsHTML(r.stars) + '</div></div>' +
          '<span class="dt">' + esc(r.dt) + '</span></div>' +
          '<p>' + esc(r.txt) + '</p>' +
        '</div>').join('') +
      '<button class="btn ghost block" data-act="soon" style="margin-top:16px">اعرض كل التقييمات</button>' +
    '</div>' +

    '<div class="footer"><div class="hair" style="margin-bottom:22px"></div>' +
      '<div class="logo-chip"><img src="logo.png" alt="الخطوة أكاديمي"></div>' +
      '<div class="fl">AL-KHOTWA ACADEMY</div></div>';
};
