/* الشاشات: الدرس، الكويز، المحاضرين، الباقات، المتجر */

/* ---------------- lesson ---------------- */
VIEWS.lesson = function (p) {
  const c = course(p[0]);
  if (!c) return '<div class="empty"><p>الدرس مش موجود</p></div>';
  const lessons = allLessons(c);
  const l = lessonBy(c, p[1]) || lessons[0];
  const idx = lessons.indexOf(l);
  const next = lessons[idx + 1];
  const open = isSub(c.id) || c.price === 0 || idx === 0;
  if (!open) {
    return '<div class="empty">' + IC.lock + '<p>الدرس ده مقفول — اشترك في الكورس الأول.</p>' +
      '<a class="btn" style="margin-top:16px" href="#/course/' + c.id + '">' + t('subscribe') + '</a></div>';
  }
  const watched = (S_.prog[c.id] && S_.prog[c.id].done || []).indexOf(l.id) > -1;
  const note = S_.notes[c.id + '/' + l.id] || '';

  return '' +
    '<a class="back" href="#/course/' + c.id + '">' + IC.chevR + ' ' + t('back') + ' للكورس</a>' +
    '<div class="player" id="player">' +
      '<div class="poster">' + coverHTML(c, { tag: false, save: false }) + '</div>' +
      '<button class="bigplay" data-act="play" data-id="' + c.id + '/' + l.id + '" aria-label="تشغيل"></button>' +
      '<span class="play">' + IC.play + '</span>' +
      '<span class="tm" id="ptime">00:00 / ' + String(Math.floor(l.min / 60)).padStart(2, '0') + ':' + String(l.min % 60).padStart(2, '0') + '</span>' +
      '<div class="pg"><i id="pbar"></i></div>' +
    '</div>' +

    '<div style="margin-top:20px">' +
      '<span class="overline">شابتر · ' + esc(c.chapters.find(ch => ch.lessons.indexOf(l) > -1).title) + '</span>' +
      '<h1 class="display t-xl" style="margin-top:8px">' + esc(l.title) + '</h1>' +
      '<div class="meta-row"><span>' + t('lesson') + ' ' + (idx + 1) + ' من ' + lessons.length + '</span><span class="dot"></span><span>' + l.min + ' ' + t('minutes') + '</span>' +
        (watched ? '<span class="dot"></span><span class="badge-ok">' + IC.check + ' اتفرجت عليه</span>' : '') +
      '</div>' +
    '</div>' +

    '<a class="teacher-row" href="' + (next ? '#/lesson/' + c.id + '/' + next.id : '#') + '" data-act="' + (next ? '' : 'soon') + '" style="margin-top:18px">' +
      '<span class="ic" style="width:38px;height:38px;border:1px solid var(--line);border-radius:50%;display:grid;place-items:center">' + IC.chevL + '</span>' +
      '<div style="flex:1"><div class="nm">' + (next ? t('next') : 'مفيش دروس تالية') + '</div>' +
      '<div class="rl">' + (next ? esc(next.title) : 'خلصت شابتر — راجع الكويز') + '</div></div>' +
    '</a>' +

    '<div class="sec" style="margin-top:26px">' +
      '<div class="sec-head"><div><span class="idx">— داخل الدرس</span><h2 class="sec-title">الإضافات</h2></div>' +
        '<span class="tiny muted">اسحب ←</span></div>' +
      '<div class="sec-rule"></div>' +
      '<div class="swipe" id="swipe">' +

        '<div class="panel">' +
          '<div class="ph"><b>' + t('attachments') + '</b><span class="tiny muted">3 ملفات</span></div>' +
          '<button class="file-row" data-act="soon"><span class="ic">' + IC.file + '</span><span class="nm">ملخص الدرس — PDF</span><span class="sz">1.2 MB</span></button>' +
          '<button class="file-row" data-act="soon"><span class="ic">' + IC.file + '</span><span class="nm">أسئلة الدرس — PDF</span><span class="sz">640 KB</span></button>' +
          '<button class="file-row" data-act="soon"><span class="ic">' + IC.file + '</span><span class="nm">شرائح العرض — PDF</span><span class="sz">3.1 MB</span></button>' +
        '</div>' +

        '<div class="panel">' +
          '<div class="ph"><b>' + t('quiz') + '</b><span class="tiny muted">5 أسئلة · 4 دقايق</span></div>' +
          '<p class="tiny muted" style="margin-bottom:12px">كويز قصير على الدرس، وبعد ما تخلّص تشوف إجاباتك الصح والغلط.</p>' +
          (S_.quiz[c.id + '/' + l.id] ? '<div class="badge-ok" style="margin-bottom:10px">' + IC.check + ' نتيجتك السابقة: ' + S_.quiz[c.id + '/' + l.id] + '%</div>' : '') +
          '<a class="btn block sm" href="#/quiz/' + c.id + '/' + l.id + '">' + (S_.quiz[c.id + '/' + l.id] ? t('retry') : 'ابدأ الكويز') + '</a>' +
        '</div>' +

        '<div class="panel">' +
          '<div class="ph"><b>' + t('rating') + '</b><span class="tiny muted">يفيدنا جدًا</span></div>' +
          '<p class="tiny muted" style="margin-bottom:12px">الدرس ده كان مفيد؟</p>' +
          '<div id="rateRow" style="display:flex;gap:10px;font-size:26px;color:var(--line-strong)">' +
            [1, 2, 3, 4, 5].map(i => '<button data-act="rate" data-id="' + i + '" class="rstar" style="color:inherit">' + IC.star + '</button>').join('') +
          '</div>' +
          '<button class="btn ghost block sm" style="margin-top:14px" data-act="rate-send">إرسال التقييم</button>' +
        '</div>' +

        '<div class="panel">' +
          '<div class="ph"><b>ملاحظات ودعم</b><span class="tiny muted">بتتحفظ على جهازك</span></div>' +
          '<textarea id="noteBox" placeholder="اكتب ملاحظتك على الدرس…" style="width:100%;border:1px solid var(--line);border-radius:2px;background:transparent;padding:10px;min-height:84px;outline:none;font-size:13px">' + esc(note) + '</textarea>' +
          '<div style="display:flex;gap:8px;margin-top:10px">' +
            '<button class="btn sm" data-act="note-save" data-id="' + c.id + '/' + l.id + '">حفظ</button>' +
            '<a class="btn ghost sm" href="#/support">تواصل مع الدعم</a>' +
          '</div>' +
        '</div>' +

      '</div>' +
      '<div class="dots" id="dots">' + [0, 1, 2, 3].map(i => '<i class="' + (i === 0 ? 'on' : '') + '"></i>').join('') + '</div>' +
    '</div>' +

    '<div class="sec">' +
      '<div class="sec-head"><div><span class="idx">— ' + t('content') + '</span><h2 class="sec-title">دروس الكورس</h2></div></div>' +
      '<div class="sec-rule"></div>' +
      lessons.map((x, i) => {
        const cur = x.id === l.id;
        return '<button class="lesson ' + (cur ? 'cur' : '') + '" data-act="lesson" data-id="' + c.id + '/' + x.id + '">' +
          '<span class="ic">' + (cur ? IC.play : IC.chevL) + '</span>' +
          '<span class="tt">' + (i + 1) + '. ' + esc(x.title) + '</span>' +
          '<span class="du">' + x.min + '′</span>' +
        '</button>';
      }).join('') +
    '</div>' +
    '<div style="height:10px"></div>';
};

/* ---------------- quiz ---------------- */
const QZ = { key: '', i: 0, answers: [], done: false };

function quizBank(cid) { return DB.quizBank[cid] || DB.genericQuiz; }

VIEWS.quiz = function (p) {
  const c = course(p[0]);
  const l = c && lessonBy(c, p[1]);
  if (!c || !l) return '<div class="empty"><p>الكويز مش موجود</p></div>';
  const key = c.id + '/' + l.id;
  if (QZ.key !== key) { QZ.key = key; QZ.i = 0; QZ.answers = []; QZ.done = false; }
  const bank = quizBank(c.id);

  if (QZ.done) {
    const right = QZ.answers.filter((a, i) => a === bank[i].c).length;
    const pct = Math.round(right / bank.length * 100);
    return '' +
      '<a class="back" href="#/lesson/' + c.id + '/' + l.id + '">' + IC.chevR + ' ' + t('back') + '</a>' +
      '<div style="text-align:center;padding:18px 0 6px">' +
        '<span class="overline plain">' + t('results') + '</span>' +
        '<div class="score" style="margin-top:10px">' + right + '<span style="font-size:26px;color:var(--muted)">/' + bank.length + '</span></div>' +
        '<div style="margin-top:6px">' + (pct >= 60 ? '<span class="badge-ok">عدّيت الكويز</span>' : '<span class="tag" style="color:var(--no);border-color:var(--no)">محتاج مراجعة</span>') + '</div>' +
        '<p class="lead" style="margin-top:12px">' + (pct >= 60 ? 'شكلّك فاهم الدرس. جرّب الدرس اللي بعده.' : 'راجع الدرس تاني وجرّب الكويز من جديد — مفيش مشكلة.') + '</p>' +
      '</div>' +
      '<div class="sec"><div class="sec-rule"></div>' +
        bank.map((q, i) => {
          const ok = QZ.answers[i] === q.c;
          return '<div class="review">' +
            '<div class="top"><span class="avatar sm" style="background:' + (ok ? 'var(--ok-soft);color:var(--ok)' : 'var(--no-soft);color:var(--no)') + '">' + (ok ? '✓' : '✕') + '</span>' +
            '<div class="nm" style="line-height:1.6">' + esc(q.q) + '</div></div>' +
            '<p style="margin-top:8px">الإجابة الصح: <b>' + esc(q.a[q.c]) + '</b>' +
            (ok ? '' : '<br>إجابتك: ' + esc(q.a[QZ.answers[i]] || '—')) + '</p>' +
          '</div>';
        }).join('') +
      '</div>' +
      '<div style="display:flex;gap:10px;margin-top:18px">' +
        '<button class="btn ghost" style="flex:1" data-act="quiz-retry">' + t('retry') + '</button>' +
        '<a class="btn" style="flex:1" href="#/lesson/' + c.id + '/' + l.id + '">' + t('backToLesson') + '</a>' +
      '</div><div style="height:20px"></div>';
  }

  const q = bank[QZ.i];
  const sel = QZ.answers[QZ.i];
  return '' +
    '<a class="back" href="#/lesson/' + c.id + '/' + l.id + '">' + IC.chevR + ' ' + t('back') + '</a>' +
    '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px">' +
      '<span class="overline plain">' + t('quiz') + ' · ' + esc(l.title) + '</span>' +
      '<span class="tiny muted">' + (QZ.i + 1) + ' / ' + bank.length + '</span>' +
    '</div>' +
    '<div class="qbar"><i style="width:' + Math.round((QZ.i) / bank.length * 100) + '%"></i></div>' +
    '<h1 class="display t-xl" style="line-height:1.5;margin-bottom:22px">' + esc(q.q) + '</h1>' +
    q.a.map((a, i) =>
      '<button class="qopt ' + (sel === i ? 'sel' : '') + '" data-act="qans" data-id="' + i + '">' +
        '<span class="k">' + (i + 1) + '</span><span>' + esc(a) + '</span>' +
      '</button>').join('') +
    '<button class="btn block" style="margin-top:18px" ' + (sel == null ? 'disabled' : '') + ' data-act="qnext">' +
      (QZ.i === bank.length - 1 ? 'خلّص الكويز' : t('next')) + '</button>' +
    '<div style="height:20px"></div>';
};

/* ---------------- teachers ---------------- */
VIEWS.teachers = function () {
  const grid = S_.tview === 'grid';
  return '' +
    '<div style="display:flex;align-items:flex-end;justify-content:space-between">' +
      '<div><span class="overline">الفريق</span>' +
      '<h1 class="display t-hero" style="margin-top:10px">' + t('teachers') + '</h1></div>' +
      '<div class="seg">' +
        '<button class="' + (!grid ? 'on' : '') + '" data-act="tview" data-id="list">' + IC.list + '</button>' +
        '<button class="' + (grid ? 'on' : '') + '" data-act="tview" data-id="grid">' + IC.grid + '</button>' +
      '</div>' +
    '</div>' +
    '<p class="tiny muted" style="margin-top:6px">' + DB.teachers.length + ' محاضرين معتمدين من الأكاديمية</p>' +
    '<div class="sec-rule"></div>' +

    (grid
      ? '<div class="two">' + DB.teachers.map(x =>
          '<a class="t-card" style="width:auto;padding:18px 12px" href="#/teacher/' + x.id + '">' + avatarHTML(x, 'lg') +
            '<div class="nm" style="margin-top:10px">' + esc(x.name) + '</div>' +
            '<div class="rl">' + esc(x.role.replace('مدرّس ', '').replace('مدرّسة ', '')) + '</div>' +
            '<div class="rate" style="justify-content:center;margin-top:8px">' + IC.star + '<b>' + x.rating + '</b></div>' +
          '</a>').join('') + '</div>'
      : DB.teachers.map(x =>
          '<a class="c-row" href="#/teacher/' + x.id + '">' + avatarHTML(x, 'lg') +
            '<div class="info"><div class="ttl" style="display:flex;align-items:center;gap:5px">' + esc(x.name) + verifHTML(x.verified) + '</div>' +
            '<div class="sub">' + esc(x.role) + '</div>' +
            '<div class="foot"><span class="tiny muted">' + x.years + ' سنة خبرة · ' + nf(x.students) + ' ' + t('students') + '</span>' +
            '<span class="rate">' + IC.star + '<b>' + x.rating + '</b></span></div></div>' +
          '</a>').join('')) +
    '<div style="height:20px"></div>';
};

VIEWS.teacher = function (p) {
  const x = teacher(p[0]);
  if (!x) return '<div class="empty"><p>المحاضر مش موجود</p></div>';
  const mine = DB.courses.filter(c => c.teacher === x.id);
  const groups = {};
  mine.forEach(c => { (groups[c.catName] = groups[c.catName] || []).push(c); });

  return '' +
    '<a class="back" href="#/teachers">' + IC.chevR + ' ' + t('back') + '</a>' +
    '<div style="text-align:center;padding:6px 0 18px">' + avatarHTML(x, 'lg') +
      '<h1 class="display t-xl" style="margin-top:14px">' + esc(x.name) + '</h1>' +
      '<div class="tiny muted" style="display:flex;align-items:center;justify-content:center;gap:5px;margin-top:4px">' + esc(x.role) + verifHTML(x.verified) + '</div>' +
      '<div class="stats" style="margin-top:18px;border:1px solid var(--line);border-radius:var(--radius)">' +
        '<div><b>' + mine.length + '</b><span>كورس</span></div>' +
        '<div><b>' + nf(x.students) + '</b><span>طالب</span></div>' +
        '<div><b>' + x.rating + '</b><span>تقييم</span></div>' +
      '</div>' +
    '</div>' +
    '<p class="lead">' + esc(x.bio) + '</p>' +

    Object.keys(groups).map(g =>
      '<div class="sec"><div class="sec-head"><div><span class="idx">— ' + g + '</span><h2 class="sec-title">كورسات ' + g + '</h2></div></div>' +
      '<div class="sec-rule"></div>' +
      groups[g].map(c =>
        '<a class="c-row" href="#/course/' + c.id + '">' +
          '<div class="thumb">' + coverHTML(c, { save: false, tag: false }) + '</div>' +
          '<div class="info"><div class="ttl">' + esc(c.title) + '</div>' +
            '<div class="sub">' + c.hours + ' ' + t('hours') + ' · ' + lessonCount(c) + ' ' + t('lesson') + '</div>' +
            '<div class="foot">' + priceHTML(c) + (isSub(c.id) ? '<span class="badge-ok">' + t('subscribed') + '</span>' : '<span class="badge-lock">' + IC.lock + ' ' + t('locked') + '</span>') + '</div>' +
          '</div>' +
        '</a>').join('') + '</div>').join('') +
    '<div style="height:20px"></div>';
};

/* ---------------- packages ---------------- */
VIEWS.packages = function () {
  return '' +
    '<span class="overline">عروض الشهر</span>' +
    '<h1 class="display t-hero" style="margin-top:10px">' + t('packages') + '</h1>' +
    '<p class="lead" style="margin-top:8px">باقات بتجمع كورسات كاملة بسعر أقل — وخصم 25% على باقة الثانوية لحد آخر الشهر.</p>' +
    '<div class="sec-rule" style="margin-top:20px"></div>' +

    DB.packages.map(p => {
      const c = { id: p.id, title: p.title, cat: p.cat, catName: p.tag };
      return '<div style="border:1px solid var(--line);border-radius:var(--radius);overflow:hidden;background:var(--surface);margin-bottom:16px">' +
        coverHTML(c, { save: false, label: p.count + ' كورسات' }) +
        '<div style="padding:16px">' +
          '<div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px">' +
            '<div><h2 class="display t-md" style="line-height:1.4">' + esc(p.title) + '</h2>' +
            '<div class="tiny muted" style="margin-top:4px">' + esc(p.sub) + '</div></div>' +
            '<span class="tag accent">خصم ' + Math.round((1 - p.price / p.old) * 100) + '%</span>' +
          '</div>' +
          '<p class="tiny" style="color:var(--ink-2);margin-top:10px;line-height:1.8">' + esc(p.note) + '</p>' +
          '<div style="display:flex;align-items:center;justify-content:space-between;margin-top:14px">' +
            '<div>' + priceHTML(p) + ' <span class="price old"><b>' + nf(p.old) + '</b></span></div>' +
            '<button class="sec-more" data-act="pkg" data-id="' + p.id + '">' + t('details') + IC.chevL + '</button>' +
          '</div>' +
          '<button class="btn block" style="margin-top:14px" data-act="pkg-buy" data-id="' + p.id + '">اشترك في الباقة</button>' +
        '</div>' +
      '</div>';
    }).join('') +
    '<div class="note-box">الباقات بتتجدّد تلقائيًا كل سنة، وتقدر تلغي في أي وقت من الحساب.</div>' +
    '<div style="height:20px"></div>';
};

/* ---------------- store ---------------- */
VIEWS.store = function () {
  return '' +
    '<span class="overline">منتجات الأكاديمية</span>' +
    '<h1 class="display t-hero" style="margin-top:10px">' + t('store') + '</h1>' +
    '<p class="tiny muted" style="margin-top:6px">كتب ومذكرات وشنط — استلام من الأكاديمية أو توصيل.</p>' +
    '<div class="sec-rule" style="margin-top:18px"></div>' +
    '<div class="store-grid">' + DB.store.map(s =>
      '<div class="prod">' +
        '<div class="plate cat-' + s.cat + '"><span class="mark">' + s.mark + '</span></div>' +
        '<div class="body">' +
          '<div class="nm">' + esc(s.name) + '</div>' +
          priceHTML({ price: s.price }) +
          '<button class="btn ' + (s.kind === 'buy' ? '' : 'ghost') + ' sm" data-act="store" data-id="' + s.id + '">' +
            (s.kind === 'buy' ? t('buy') : t('reserve')) + '</button>' +
        '</div>' +
      '</div>').join('') +
    '</div>' +
    '<div class="note-box" style="margin-top:18px">الدفع في المتجر بيتفعّل مع الدفع الإلكتروني في النسخة النهائية — هنا بتشوف الشكل بس.</div>' +
    '<div style="height:20px"></div>';
};
