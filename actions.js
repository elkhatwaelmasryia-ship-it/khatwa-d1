/* التفاعل: كل الأحداث في مكان واحد */

/* ---------------- auth ---------------- */
function doLogin(name, mail, role) {
  S_.user = { name: name || 'أحمد', mail: mail || 'demo@khatwa.app', role: role || S_.role || 'student' };
  save('user', S_.user);
  save('role', S_.role);
  location.hash = '#/home';
}

document.addEventListener('submit', function (e) {
  if (e.target.id !== 'authForm') return;
  e.preventDefault();
  const nameEl = $('#fName'), mailEl = $('#fMail'), passEl = $('#fPass');
  const mail = mailEl ? mailEl.value.trim() : '';
  const pass = passEl ? passEl.value : '';
  if (!mail || pass.length < 4) {
    toast('اكتب بريد (أو موبايل) وكلمة مرور 4 حروف على الأقل');
    return;
  }
  const nm = nameEl && nameEl.value.trim() ? nameEl.value.trim() : (mail.split('@')[0] || 'أحمد');
  doLogin(nm.charAt(0).toUpperCase() === nm.charAt(0) ? nm : nm, mail, S_.role);
});

/* ---------------- search input ---------------- */
document.addEventListener('input', function (e) {
  if (e.target.id === 'searchInput') {
    const box = $('#searchResults');
    if (box) box.innerHTML = searchResultsHTML(e.target.value) || '<p class="tiny muted">اكتب حرفين على الأقل…</p>';
  }
  if (e.target.dataset && e.target.dataset.act === 'radius') {
    S_.radius = e.target.value;
    document.documentElement.style.setProperty('--radius', S_.radius + 'px');
    save('radius', S_.radius);
  }
});

/* ---------------- swipe dots ---------------- */
document.addEventListener('scroll', function (e) {
  const el = e.target;
  if (!el || el.id !== 'swipe') return;
  const dots = $('#dots');
  if (!dots) return;
  const i = Math.round(Math.abs(el.scrollLeft) / (el.scrollWidth / 4));
  $$('#dots i').forEach((d, k) => d.classList.toggle('on', k === Math.min(3, i)));
}, true);

/* ---------------- player ---------------- */
let playTimer = null;
function startPlay(cid, lid) {
  const bar = $('#pbar'), tm = $('#ptime');
  const c = course(cid);
  const l = lessonBy(c, lid);
  if (!bar) return;
  if (playTimer) clearInterval(playTimer);
  let p = 0;
  const total = l.min * 60;
  const step = Math.max(1, Math.round(total / 60));
  playTimer = setInterval(function () {
    p += step;
    if (p >= total) {
      p = total;
      clearInterval(playTimer);
      playTimer = null;
      markWatched(cid, lid);
      toast('تم تسجيل الدرس كمشاهدة ✓');
    }
    bar.style.width = (p / total * 100) + '%';
    const m = Math.floor(p / 60), s = p % 60;
    tm.textContent = String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0') + ' / ' + String(Math.floor(total / 60)).padStart(2, '0') + ':' + String(total % 60).padStart(2, '0');
  }, 100);
}

function markWatched(cid, lid) {
  const c = course(cid);
  const prog = S_.prog[cid] || { last: lid, pct: 0, done: [] };
  prog.done = prog.done || [];
  if (prog.done.indexOf(lid) < 0) prog.done.push(lid);
  prog.last = lid;
  prog.pct = Math.min(100, Math.round(prog.done.length / lessonCount(c) * 100));
  S_.prog[cid] = prog;
  save('prog', S_.prog);
}

/* ---------------- sheets ---------------- */
const METHODS = [['فودافون كاش', 'VF'], ['إنستاباي', 'IP'], ['فيزا / ماستركارد', 'VISA'], ['فوري', 'FRY'], ['أورنج كاش', 'OR'], ['محفظة خطوة', 'KH']];

function paySheet(c) {
  openSheet(
    '<h3>الاشتراك في «' + esc(c.title) + '»</h3>' +
    '<p class="tiny muted" style="margin-bottom:14px">اختار طريقة الدفع — النسخة تجريبية ومفيش أي خصم حقيقي.</p>' +
    METHODS.map((m, i) =>
      '<button class="pay-row ' + (i === 0 ? 'on' : '') + '" data-act="pay-method">' +
        '<span class="ic">' + m[1] + '</span><span class="nm">' + m[0] + '</span><span class="rd"></span>' +
      '</button>').join('') +
    '<div style="display:flex;align-items:center;justify-content:space-between;margin:18px 0 12px">' +
      '<span class="tiny muted">الإجمالي</span>' + priceHTML(c) +
    '</div>' +
    '<button class="btn block" data-act="pay-confirm" data-id="' + c.id + '">تأكيد الاشتراك (تجريبي)</button>' +
    '<button class="btn ghost block" style="margin-top:8px" data-act="sheet-close">إلغاء</button>' +
    '<p class="tiny muted" style="text-align:center;margin-top:12px">بيانات الدفع الحقيقية بتتفعّل في النسخة النهائية.</p>'
  );
}

function pkgSheet(p) {
  const list = p.courses.map(id => course(id)).filter(Boolean);
  openSheet(
    '<h3>' + esc(p.title) + '</h3>' +
    '<p class="tiny muted" style="margin-bottom:14px">' + esc(p.note) + '</p>' +
    list.map(c =>
      '<div class="file-row" style="border-top:1px solid var(--line)">' +
        '<span class="ic">' + IC.book + '</span>' +
        '<span class="nm">' + esc(c.title) + '</span>' +
        '<span class="sz">' + nf(c.price) + ' ج.م</span>' +
      '</div>').join('') +
    '<div style="display:flex;align-items:center;justify-content:space-between;margin:16px 0 12px">' +
      '<div>' + priceHTML(p) + ' <span class="price old"><b>' + nf(p.old) + '</b></span></div>' +
      '<span class="tag accent">توفير ' + nf(p.old - p.price) + ' ج.م</span>' +
    '</div>' +
    '<button class="btn block" data-act="pkg-confirm" data-id="' + p.id + '">تأكيد الاشتراك في الباقة (تجريبي)</button>' +
    '<button class="btn ghost block" style="margin-top:8px" data-act="sheet-close">إلغاء</button>'
  );
}

/* ---------------- clicks ---------------- */
document.addEventListener('click', function (e) {
  const el = e.target.closest('[data-act]');
  if (!el) return;
  const act = el.dataset.act;
  if (!act) return;
  const id = el.dataset.id || '';

  switch (act) {
    case 'soon': e.preventDefault(); soon(); break;
    case 'search': location.hash = '#/search'; break;
    case 'notifs': location.hash = '#/notifications'; break;
    case 'sheet-close': closeSheet(); break;

    case 'role': S_.role = id; save('role', id); route(); break;
    case 'authmode': authMode = id; route(); break;
    case 'demo': doLogin('أحمد', 'demo@khatwa.app', 'student'); break;

    case 'save': {
      e.preventDefault();
      const i = S_.saved.indexOf(id);
      if (i > -1) { S_.saved.splice(i, 1); toast('اتشال من المحفوظات'); }
      else { S_.saved.push(id); toast('اتحفظ في المحفوظات'); }
      save('saved', S_.saved);
      route();
      break;
    }

    case 'cat': catFilter = id; route(); break;
    case 'sort': sortBy = id; route(); break;

    case 'chap': {
      const box = el.closest('.chap');
      box.classList.toggle('open');
      break;
    }

    case 'lesson': location.hash = '#/lesson/' + id; break;

    case 'subscribe': paySheet(course(id)); break;
    case 'pay-method': {
      $$('.pay-row').forEach(r => r.classList.remove('on'));
      el.classList.add('on');
      break;
    }
    case 'pay-confirm': {
      if (S_.sub.indexOf(id) < 0) S_.sub.push(id);
      save('sub', S_.sub);
      closeSheet();
      route();
      toast('تم تفعيل الكورس في النسخة التجريبية ✓');
      break;
    }

    case 'play': startPlay(id.split('/')[0], id.split('/')[1]); break;

    case 'rate': {
      const n = parseInt(id, 10);
      $$('#rateRow .rstar').forEach((s, i) => { s.style.color = i < n ? '#C69A3E' : 'var(--line-strong)'; });
      break;
    }
    case 'rate-send': toast('شكرًا لتقييمك — وصل لفريق المحتوى'); break;

    case 'note-save': {
      const box = $('#noteBox');
      if (box) { S_.notes[id] = box.value; save('notes', S_.notes); toast('الملاحظة اتحفظت'); }
      break;
    }

    case 'qans': QZ.answers[QZ.i] = parseInt(id, 10); route(); break;
    case 'qnext': {
      const bank = quizBank(course(QZ.key.split('/')[0]).id);
      if (QZ.i < bank.length - 1) { QZ.i++; route(); }
      else {
        QZ.done = true;
        const right = QZ.answers.filter((a, i) => a === bank[i].c).length;
        S_.quiz[QZ.key] = Math.round(right / bank.length * 100);
        save('quiz', S_.quiz);
        route();
      }
      break;
    }
    case 'quiz-retry': QZ.i = 0; QZ.answers = []; QZ.done = false; route(); break;

    case 'tview': S_.tview = id; save('tview', id); route(); break;

    case 'pkg': pkgSheet(DB.packages.find(p => p.id === id)); break;
    case 'pkg-buy': {
      const p = DB.packages.find(x => x.id === id);
      pkgSheet(p);
      break;
    }
    case 'pkg-confirm': {
      const p = DB.packages.find(x => x.id === id);
      p.courses.forEach(cid => { if (S_.sub.indexOf(cid) < 0) S_.sub.push(cid); });
      save('sub', S_.sub);
      closeSheet();
      route();
      toast('تم تفعيل الباقة (تجريبي) ✓');
      break;
    }

    case 'store': {
      const s = DB.store.find(x => x.id === id);
      openSheet(
        '<h3>' + esc(s.name) + '</h3>' +
        '<p class="tiny muted" style="margin:6px 0 16px">' + (s.kind === 'buy' ? 'متاح للشراء — استلام من الأكاديمية أو توصيل.' : 'متاح للحجز — بنحجزلك واحد وبتستلمه من الفرع.') + '</p>' +
        '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px">' +
          '<span class="tiny muted">السعر</span>' + priceHTML({ price: s.price }) + '</div>' +
        '<button class="btn block" data-act="soon">' + (s.kind === 'buy' ? 'إتمام الشراء' : 'تأكيد الحجز') + '</button>' +
        '<button class="btn ghost block" style="margin-top:8px" data-act="sheet-close">إلغاء</button>'
      );
      break;
    }

    case 'accent': S_.accent = id; save('accent', id); applyTheme(); route(); break;
    case 'theme': S_.theme = S_.theme === 'dark' ? 'light' : 'dark'; save('theme', S_.theme); applyTheme(); route(); break;
    case 'lang': S_.lang = id; save('lang', id); applyTheme(); route(); break;

    case 'read-all': S_.read = DB.notifications.map(n => n.id); save('read', S_.read); route(); toast('اتعلّمت كلها كمقروءة'); break;

    case 'logout': {
      S_.user = null; localStorage.removeItem('k1_user');
      location.hash = '#/auth';
      renderTabbar('auth');
      break;
    }
    case 'reset': {
      Object.keys(localStorage).filter(k => k.indexOf('k1_') === 0).forEach(k => localStorage.removeItem(k));
      location.reload();
      break;
    }

    case 'sup-send': {
      const box = $('#supIn');
      const v = box ? box.value.trim() : '';
      if (!v) { toast('اكتب رسالتك الأول'); break; }
      SUP.push({ me: true, txt: v });
      route();
      setTimeout(function () {
        SUP.push({ me: false, txt: 'استلمنا رسالتك — فريق الدعم هيرد عليك هنا في أقرب وقت. لو مستعجل، جرّب الاتصال بينا من «طرق تانية».' });
        if (parseHash().name === 'support') route();
      }, 1100);
      break;
    }
    case 'topic': {
      SUP.push({ me: true, txt: id });
      route();
      setTimeout(function () {
        SUP.push({ me: false, txt: 'تمام، اختارت «' + id + '». اكتب تفاصيل أكتر وهنحلها معاك.' });
        if (parseHash().name === 'support') route();
      }, 900);
      break;
    }

    case 'sq': {
      const inp = $('#searchInput');
      if (inp) { inp.value = id; $('#searchResults').innerHTML = searchResultsHTML(id); }
      break;
    }
  }
});

/* ---------------- boot ---------------- */
(function boot() {
  applyTheme();
  renderHeader('');
  renderTabbar('splash');

  const splash = $('#splash');
  const hasHash = !!location.hash;

  if (hasHash) {
    route();
    setTimeout(function () { splash.classList.add('gone'); }, 700);
  } else {
    setTimeout(function () {
      splash.classList.add('gone');
      location.hash = S_.user ? '#/home' : '#/auth';
    }, 1500);
  }
})();
