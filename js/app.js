/* محرك المتحف الافتراضي: كود عام يقرأ البيانات من ملفات منفصلة.
   لإضافة حضارة أو لغة أو قاعة: ملفات البيانات فقط، بلا تعديل هنا. */
(function () {
'use strict';

var $ = function (id) { return document.getElementById(id); };
var canvas = $('gameCanvas'), ctx = canvas.getContext('2d');
var talkBtn = $('talkBtn'), dlg = $('dlg'), dlgImg = $('dlgImg'), dlgName = $('dlgName'),
    dlgPeriod = $('dlgPeriod'), dlgText = $('dlgText'), dlgSrc = $('dlgSrc'),
    dlgCredit = $('dlgCredit'), dlgClose = $('dlgClose'), dlgReplay = $('dlgReplay'), dlgMore = $('dlgMore'),
    intro = $('intro'), introTitle = $('introTitle'), introSub = $('introSub'),
    langLabel = $('langLabel'), avatarLabel = $('avatarLabel'), avatarRow = $('avatarRow'),
    introHint = $('introHint'), museumList = $('museumList'),
    startBtn = $('startBtn'), aboutBtn = $('aboutBtn'), about = $('about'),
    aboutTitle = $('aboutTitle'), aboutBody = $('aboutBody'), aboutClose = $('aboutClose'),
    homeBtn = $('homeBtn'), hallPrev = $('hallPrev'), hallNext = $('hallNext'),
    museumLabel = $('museumLabel');

var STRINGS = {
  'ar-EG': {
    appTitle: 'المتاحف الافتراضية',
    chooseMuseum: 'اختر المتحف:',
    sub: 'نسخة تجريبية · المعروضات تروي حكاياتها بنفسها',
    langLabel: 'اختر لغتك:',
    avatarLabel: 'اختر شخصيتك:',
    hint: '🖥️ الحاسوب: تحرّك بمفاتيح الأسهم أو WASD<br>📱 الهاتف: مرّر إصبعك على الشاشة لتتحرك<br>قف أمام أي معروض، ثم اضغط الزر لتصغي إلى حكايته',
    start: 'ابدأ الجولة 🚪',
    talk: '🗣️ أصغِ إلى ',
    replay: '🔊 أعِد الاستماع',
    more: 'المزيد', less: 'أقل',
    photo: 'الصورة: ',
    tip: 'قف أمام أي معروض لتصغي إلى حكايته',
    aboutTitle: 'حول المشروع',
    about1: 'مشروع تجريبي مجاني بالكامل: متحف افتراضي يتجوّل فيه الزائر بشخصيته، وحين يقف أمام معروض ويضغط الزر يروي له المعروض حكايته بلغته.',
    aboutSources: 'المصادر والتراخيص',
    infoSrc: 'مصدر المعلومات',
    about2: 'كل الصور من ويكيميديا كومنز بتراخيص حرة تسمح بإعادة الاستخدام مع ذكر المصدر، أو من الملكية العامة. الصوت مولَّد بالذكاء الاصطناعي. والمعلومات التاريخية مأخوذة من مقالات ويكيبيديا المذكورة مع كل معروض (رخصة CC BY-SA 4.0). أما نصوص الحديث فهي كتابة أصلية من تأليفنا وليست منقولة.',
    about3: 'بُني المشروع بحيث تُضاف إليه قاعات وحضارات ولغات جديدة من ملفات بيانات منفصلة، دون أي تعديل في المحرك.'
  },
  'en': {
    appTitle: 'The Virtual Museums',
    chooseMuseum: 'Choose a museum:',
    sub: 'Prototype · the exhibits speak for themselves',
    langLabel: 'Choose your language:',
    avatarLabel: 'Choose your explorer:',
    hint: '🖥️ Desktop: walk with the arrow keys or WASD<br>📱 Mobile: drag your finger on the screen to walk<br>Stand in front of any statue or painting and press the button to hear its story',
    start: 'Start the tour 🚪',
    talk: '🗣️ Hear ',
    replay: '🔊 Play again',
    more: 'More', less: 'Less',
    photo: 'Photo: ',
    tip: 'Stand in front of an exhibit to hear it speak',
    aboutTitle: 'About this project',
    about1: 'A free prototype: a virtual museum where the visitor walks around with their own character, and when they stand in front of an exhibit and press the button, the exhibit tells its story in the visitor\'s language.',
    aboutSources: 'Sources and licenses',
    infoSrc: 'information source',
    about2: 'All photos come from Wikimedia Commons under free licenses that allow reuse with attribution, or are in the public domain. The narration voice is AI-generated, and the information is taken from the documented sources listed with each exhibit. The historical facts in the exhibits come from the Wikipedia articles cited with each exhibit (CC BY-SA 4.0). The spoken texts themselves are original writing, not copied.',
    about3: 'The project is built so that new halls, civilizations and languages can be added from separate data files, with no changes to the engine.'
  },
  'fr': {
    appTitle: 'Les musées virtuels',
    chooseMuseum: 'Choisissez un musée :',
    sub: 'Prototype · les œuvres racontent leur propre histoire',
    langLabel: 'Choisissez votre langue :',
    avatarLabel: 'Choisissez votre explorateur :',
    hint: '🖥️ Ordinateur : marchez avec les flèches ou WASD<br>📱 Mobile : faites glisser votre doigt sur l\'écran pour marcher<br>Placez-vous devant une statue ou une œuvre et appuyez sur le bouton pour écouter son histoire',
    start: 'Commencer la visite 🚪',
    talk: '🗣️ Écouter : ',
    replay: '🔊 Réécouter',
    more: 'Plus', less: 'Moins',
    photo: 'Photo : ',
    tip: 'Placez-vous devant une œuvre pour l\'écouter',
    aboutTitle: 'À propos du projet',
    about1: 'Un prototype gratuit : un musée virtuel où le visiteur se promène avec son personnage, et quand il se place devant une œuvre et appuie sur le bouton, l\'œuvre raconte son histoire dans la langue du visiteur.',
    aboutSources: 'Sources et licences',
    infoSrc: 'source d\'information',
    about2: 'Toutes les photos viennent de Wikimedia Commons sous des licences libres qui permettent la réutilisation avec attribution, ou sont dans le domaine public. La voix du récit est générée par intelligence artificielle, et les informations proviennent des sources documentées indiquées avec chaque œuvre. Les faits historiques des œuvres proviennent des articles Wikipédia cités avec chaque œuvre (CC BY-SA 4.0). Les textes parlés sont une rédaction originale, non copiée.',
    about3: 'Le projet est conçu pour que de nouvelles salles, civilisations et langues puissent être ajoutées à partir de fichiers de données séparés, sans modifier le moteur.'
  },
  'es': {
    appTitle: 'Los museos virtuales',
    chooseMuseum: 'Elige un museo:',
    sub: 'Prototipo · las piezas cuentan su propia historia',
    langLabel: 'Elige tu idioma:',
    avatarLabel: 'Elige a tu explorador:',
    hint: '🖥️ Ordenador: camina con las flechas o WASD<br>📱 Móvil: arrastra el dedo por la pantalla para caminar<br>Ponte frente a cualquier estatua u obra y pulsa el botón para escuchar su historia',
    start: 'Empezar la visita 🚪',
    talk: '🗣️ Escuchar: ',
    replay: '🔊 Escuchar otra vez',
    more: 'Más', less: 'Menos',
    photo: 'Foto: ',
    tip: 'Ponte frente a una pieza para escucharla',
    aboutTitle: 'Acerca del proyecto',
    about1: 'Un prototipo gratuito: un museo virtual donde el visitante pasea con su personaje, y cuando se pone frente a una pieza y pulsa el botón, la pieza cuenta su historia en el idioma del visitante.',
    aboutSources: 'Fuentes y licencias',
    infoSrc: 'fuente de información',
    about2: 'Todas las fotos provienen de Wikimedia Commons con licencias libres que permiten reutilizarlas con atribución, o son de dominio público. La voz de la narración está generada por inteligencia artificial, y la información procede de las fuentes documentadas que se indican con cada pieza. Los datos históricos de las piezas provienen de los artículos de Wikipedia citados con cada pieza (CC BY-SA 4.0). Los textos hablados son redacción original, no copiada.',
    about3: 'El proyecto está hecho para que se puedan añadir nuevas salas, civilizaciones e idiomas desde archivos de datos separados, sin cambiar el motor.'
  }
};

var AVATARS = [
  { id: 'pharaoh', body: '#e8b877', hat: '#1f3a93', stripe: '#c9a227' },
  { id: 'sun', body: '#f0c8a0', hat: '#8e2f2f', stripe: '#f0d987' },
  { id: 'nile', body: '#d9a066', hat: '#2e5d3a', stripe: '#e8d9ac' },
  { id: 'night', body: '#c98f5f', hat: '#2c2c34', stripe: '#c9a227' }
];

var LANG = 'ar-EG', AVATAR = 0;
try {
  LANG = localStorage.getItem('vm-lang') || 'ar-EG';
  AVATAR = Math.min(AVATARS.length - 1, parseInt(localStorage.getItem('vm-avatar') || '0', 10) || 0);
} catch (e) {}
if (!STRINGS[LANG]) LANG = 'ar-EG';
var STR = STRINGS[LANG];

function L(obj) {
  if (obj[LANG] != null) return obj[LANG];
  if (LANG !== 'ar-EG' && obj.en != null) return obj.en;
  return obj['ar-EG'];
}
function langTag() { return LANG === 'en' ? 'en-US' : LANG === 'fr' ? 'fr-FR' : LANG === 'es' ? 'es-ES' : 'ar-EG'; }

var museum = null, hall = null, T = null, hallIndex = 0, currentMuseumId = null;
var G = ['𓋹', '𓂀', '𓆣', '𓅓', '𓊵', '𓏏', '𓇳', '𓈖'];
var loopStarted = false;
var WORLD = { w: 1200, h: 820 };
var DPR = 1, cw = 0, ch = 0, scale = 1, offX = 0, offY = 0;
var avatar = { x: 600, y: 410, r: 17, dx: 0, dy: -1, speed: 250 };
var keys = {};
var joy = { active: false, ox: 0, oy: 0, vx: 0, vy: 0 };
var exhibits = [], near = null;
var started = false, dlgOpen = false, tG = 0;
var curAudio = null, typeTimer = null, curEx = null;
var GLYPHS = ['𓋹', '𓂀', '𓆣', '𓅓', '𓊵', '𓏏', '𓇳', '𓈖'];
var WALK_MIN_Y = 331, WALK_MAX_Y = 489;

function resize() {
  DPR = Math.min(2, window.devicePixelRatio || 1);
  cw = window.innerWidth; ch = window.innerHeight;
  canvas.width = cw * DPR; canvas.height = ch * DPR;
  if (started) updateHallNav();
}
window.addEventListener('resize', resize);

function computeView() {
  var fit = Math.min(cw / WORLD.w, ch / WORLD.h);
  if (fit >= 0.62) {
    scale = fit;
    offX = (cw - WORLD.w * scale) / 2;
    offY = (ch - WORLD.h * scale) / 2;
  } else {
    scale = Math.min(1.35, Math.max(0.85, ch / 700));
    var wpx = WORLD.w * scale, hpx = WORLD.h * scale;
    offX = wpx <= cw ? (cw - wpx) / 2 : Math.min(0, Math.max(cw - wpx, cw / 2 - avatar.x * scale));
    offY = hpx <= ch ? (ch - hpx) / 2 : Math.min(0, Math.max(ch - hpx, ch / 2 - avatar.y * scale));
  }
}

function roundRect(x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawContain(img, x, y, w, h) {
  if (!img.complete || !img.naturalWidth) return false;
  var ir = img.naturalWidth / img.naturalHeight, rr = w / h, dw, dh;
  if (ir > rr) { dw = w; dh = w / ir; } else { dh = h; dw = h * ir; }
  ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
  return true;
}

/* ---------- الكلام ---------- */
function stopSpeech() {
  if (curAudio) { try { curAudio.pause(); } catch (e) {} curAudio = null; }
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  if (typeTimer) { clearInterval(typeTimer); typeTimer = null; }
}
function typeText(full, seconds) {
  if (typeTimer) { clearInterval(typeTimer); typeTimer = null; }
  dlgText.textContent = full;
}
function fallbackTTS(full) {
  curAudio = null;
  typeText(full, null);
  if (!('speechSynthesis' in window)) return;
  var u = new SpeechSynthesisUtterance(full);
  u.lang = langTag();
  u.rate = 0.95;
  var pref = LANG === 'en' ? 'en' : LANG === 'fr' ? 'fr' : LANG === 'es' ? 'es' : 'ar';
  var vs = speechSynthesis.getVoices().filter(function (v) { return v.lang && v.lang.indexOf(pref) === 0; });
  if (vs.length) u.voice = vs[0];
  speechSynthesis.cancel(); speechSynthesis.speak(u);
}
var tier = 'intro';
function hasMore(ex) { return !!(ex && ex.data.more && ex.data.more[LANG]); }
function syncMore(ex) {
  if (!hasMore(ex)) { dlgMore.classList.add('hidden'); return; }
  dlgMore.classList.remove('hidden');
  dlgMore.textContent = tier === 'more' ? STR.less : STR.more;
}
function speakExhibit(ex) {
  stopSpeech();
  var isMore = tier === 'more' && ex.data.more;
  var txtMap = isMore ? ex.data.more : ex.data.text;
  var audMap = isMore ? (ex.data.moreAudio || {}) : ex.data.audio;
  var full = L(txtMap);
  dlgText.textContent = '';
  var hasOwnText = txtMap[LANG] != null;
  var src = audMap[LANG] || (!isMore && !hasOwnText && LANG !== 'ar-EG' && audMap.en) || (!isMore && !hasOwnText && audMap['ar-EG']);
  if (isMore && !src) { typeText(full, null); return; }
  if (!src) { fallbackTTS(full); return; }
  var a = new Audio(src);
  curAudio = a;
  var playing = false, fellBack = false;
  function doFallback() { if (!fellBack && !playing && curAudio === a) { fellBack = true; fallbackTTS(full); } }
  a.addEventListener('playing', function () {
    playing = true;
    typeText(full, a.duration);
  });
  a.addEventListener('error', doFallback);
  var p = a.play();
  if (p && p.catch) p.catch(doFallback);
  setTimeout(function () { if (!playing && !fellBack && dlgText.textContent === '') typeText(full, null); }, 1200);
}
function welcomeKey() { return 'vm-welcomed-' + (currentMuseumId || museum.id); }
function makeWelcome() {
  return { data: { img: '', name: museum.name, period: {}, source: { url: '#', label: '' },
    credit: null, text: museum.welcomeText, audio: museum.welcomeAudio || {} }, welcome: true, key: welcomeKey() };
}
function maybeWelcome() {
  if (!started || !museum || !museum.welcomeText || dlgOpen) return;
  try { if (localStorage.getItem(welcomeKey())) return; } catch (e) {}
  openDialogue(makeWelcome());
}
function openDialogue(ex) {
  curEx = ex; dlgOpen = true; tier = 'intro';
  var wl = !!ex.welcome;
  dlgImg.parentNode.style.display = wl ? 'none' : '';
  dlgSrc.style.display = wl ? 'none' : '';
  dlgImg.src = wl ? '' : ex.data.img;
  dlgName.textContent = L(ex.data.name);
  dlgPeriod.textContent = wl ? '' : L(ex.data.period);
  dlgSrc.href = ex.data.source.url;
  dlgSrc.textContent = '📚 ' + ex.data.source.label;
  dlgReplay.textContent = STR.replay;
  syncMore(ex);
  dlgCredit.innerHTML = '';
  var c = ex.data.credit;
  if (c) {
    var a = document.createElement('a');
    a.href = c.url; a.target = '_blank'; a.rel = 'noopener';
    a.textContent = STR.photo + c.artist + ' · ' + c.license;
    dlgCredit.appendChild(a);
  }
  dlg.classList.remove('hidden');
  speakExhibit(ex);
}
function closeDialogue() {
  stopSpeech(); dlgOpen = false; dlg.classList.add('hidden');
  if (curEx && curEx.welcome && curEx.key) { try { localStorage.setItem(curEx.key, '1'); } catch (e) {} }
}

/* ---------- الإدخال ---------- */
window.addEventListener('keydown', function (e) {
  if (e.code === 'Escape' && dlgOpen) { closeDialogue(); return; }
  if (dlgOpen) return;
  if ((e.code === 'Enter' || e.code === 'Space') && near && started) {
    e.preventDefault(); openDialogue(near); return;
  }
  keys[e.code] = true;
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].indexOf(e.code) >= 0) e.preventDefault();
});
window.addEventListener('keyup', function (e) { keys[e.code] = false; });

canvas.addEventListener('pointerdown', function (e) {
  if (!started || dlgOpen) return;
  joy.active = true; joy.ox = e.clientX; joy.oy = e.clientY; joy.vx = 0; joy.vy = 0;
  try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
});
canvas.addEventListener('pointermove', function (e) {
  if (!joy.active) return;
  var dx = e.clientX - joy.ox, dy = e.clientY - joy.oy;
  var d = Math.hypot(dx, dy), max = 52, k = d > max ? max / d : 1;
  joy.vx = dx * k / max; joy.vy = dy * k / max;
});
function joyEnd() { joy.active = false; joy.vx = 0; joy.vy = 0; }
canvas.addEventListener('pointerup', joyEnd);
canvas.addEventListener('pointercancel', joyEnd);

talkBtn.addEventListener('click', function () { if (near && !dlgOpen) openDialogue(near); });
dlgClose.addEventListener('click', closeDialogue);
dlgReplay.addEventListener('click', function () { if (curEx) speakExhibit(curEx); });
dlgMore.addEventListener('click', function () { if (!curEx) return; tier = tier === 'more' ? 'intro' : 'more'; syncMore(curEx); speakExhibit(curEx); });
aboutBtn.addEventListener('click', function () { buildAbout(); about.classList.remove('hidden'); });
aboutClose.addEventListener('click', function () { about.classList.add('hidden'); });
startBtn.addEventListener('click', function () {
  started = true; intro.classList.add('hidden'); startBtn.blur();
  homeBtn.classList.remove('hidden');
  updateHallNav();
  maybeWelcome();
});
homeBtn.addEventListener('click', goHome);
hallPrev.addEventListener('click', function () { setHall(hallIndex - 1); });
hallNext.addEventListener('click', function () { setHall(hallIndex + 1); });

/* ---------- التنقل بين القاعات والمتاحف ---------- */
function updateWingBar() {
  var bar = document.getElementById('wingBar');
  if (!bar) return;
  if (!started || !museum || museum.halls.length < 2) { bar.classList.add('hidden'); return; }
  bar.innerHTML = '';
  museum.halls.forEach(function (hl, i) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'wingPill' + (i === hallIndex ? ' sel' : '');
    b.textContent = L(hl.name);
    b.setAttribute('aria-current', i === hallIndex ? 'true' : 'false');
    b.addEventListener('click', function () { setHall(i); });
    bar.appendChild(b);
    if (i === hallIndex) setTimeout(function () { b.scrollIntoView({ inline: 'center', block: 'nearest' }); }, 0);
  });
  bar.classList.remove('hidden');
}
function updateHallNav() {
  updateWingBar();
  if (!started || !museum || museum.halls.length < 2) {
    hallPrev.classList.add('hidden');
    hallNext.classList.add('hidden');
    return;
  }
  var prev = museum.halls[hallIndex - 1], next = museum.halls[hallIndex + 1];
  var narrow = window.innerWidth < 620;
  if (prev) {
    hallPrev.textContent = narrow ? '‹' : '‹ ' + L(prev.name);
    hallPrev.title = L(prev.name);
    hallPrev.classList.remove('hidden');
  } else hallPrev.classList.add('hidden');
  if (next) {
    hallNext.textContent = narrow ? '›' : L(next.name) + ' ›';
    hallNext.title = L(next.name);
    hallNext.classList.remove('hidden');
  } else hallNext.classList.add('hidden');
}

function setHall(i) {
  if (!museum || i < 0 || i >= museum.halls.length || i === hallIndex && hall) return;
  stopSpeech();
  if (dlgOpen) closeDialogue();
  hallIndex = i;
  hall = museum.halls[i];
  WORLD = hall.world;
  G = (hall.glyphs && hall.glyphs.length) ? hall.glyphs : G;
  avatar.x = WORLD.w / 2; avatar.y = 410;
  near = null;
  buildExhibits();
  updateHallNav();
}

function goHome() {
  stopSpeech();
  if (dlgOpen) closeDialogue();
  started = false;
  homeBtn.classList.add('hidden');
  hallPrev.classList.add('hidden');
  hallNext.classList.add('hidden');
  var wb = document.getElementById('wingBar'); if (wb) wb.classList.add('hidden');
  intro.classList.remove('hidden');
  buildMuseumChooser();
  applyStrings();
}

/* ---------- التحديث ---------- */
function update(dt) {
  var vx = 0, vy = 0;
  if (keys.ArrowUp || keys.KeyW) vy -= 1;
  if (keys.ArrowDown || keys.KeyS) vy += 1;
  if (keys.ArrowLeft || keys.KeyA) vx -= 1;
  if (keys.ArrowRight || keys.KeyD) vx += 1;
  if (joy.active && (Math.abs(joy.vx) > 0.08 || Math.abs(joy.vy) > 0.08)) { vx = joy.vx; vy = joy.vy; }
  var len = Math.hypot(vx, vy);
  if (len > 0.01) {
    var k = Math.min(1, len);
    vx = vx / (len || 1) * k; vy = vy / (len || 1) * k;
    avatar.x += vx * avatar.speed * dt;
    avatar.y += vy * avatar.speed * dt;
    avatar.dx = vx / (k || 1); avatar.dy = vy / (k || 1);
  }
  avatar.x = Math.max(90, Math.min(WORLD.w - 90, avatar.x));
  avatar.y = Math.max(WALK_MIN_Y, Math.min(WALK_MAX_Y, avatar.y));
  exhibits.forEach(function (ex) {
    var p = ex.ped;
    var cx = Math.max(p.x, Math.min(p.x + p.w, avatar.x));
    var cy = Math.max(p.y, Math.min(p.y + p.h, avatar.y));
    var ddx = avatar.x - cx, ddy = avatar.y - cy, d = Math.hypot(ddx, ddy);
    if (d < avatar.r && d > 0.001) {
      avatar.x = cx + ddx / d * avatar.r;
      avatar.y = cy + ddy / d * avatar.r;
    }
  });
  avatar.y = Math.max(WALK_MIN_Y - 4, Math.min(WALK_MAX_Y + 4, avatar.y));
  near = null;
  var best = 130;
  exhibits.forEach(function (ex) {
    var d = Math.hypot(avatar.x - ex.front.x, avatar.y - ex.front.y);
    if (d < best) { best = d; near = ex; }
  });
  if (near && !dlgOpen && started) {
    talkBtn.textContent = STR.talk + L(near.data.name);
    talkBtn.classList.remove('hidden');
  } else {
    talkBtn.classList.add('hidden');
  }
}

/* ---------- الرسم ---------- */
function drawExhibit(ex, idx) {
  var p = ex.panel, pl = ex.plate, pd = ex.ped;
  ctx.fillStyle = 'rgba(0,0,0,.3)';
  roundRect(p.x + 5, p.y + 7, p.w, p.h, 10); ctx.fill();
  ctx.fillStyle = T.panel; roundRect(p.x, p.y, p.w, p.h, 10); ctx.fill();
  ctx.strokeStyle = T.accent; ctx.lineWidth = 3; ctx.stroke();
  if (!drawContain(ex.img, p.x + 8, p.y + 8, p.w - 16, p.h - 16)) {
    ctx.fillStyle = '#3a2f1c';
    ctx.fillRect(p.x + 8, p.y + 8, p.w - 16, p.h - 16);
  }
  ctx.fillStyle = '#100c06'; roundRect(pl.x, pl.y, pl.w, pl.h, 6); ctx.fill();
  ctx.strokeStyle = '#8a6d3b'; ctx.lineWidth = 1.5; ctx.stroke();
  ctx.fillStyle = T.text; ctx.font = '700 17px Cairo, Tahoma, sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.direction = LANG === 'ar-EG' ? 'rtl' : 'ltr';
  ctx.fillText(L(ex.data.name), pl.x + pl.w / 2, pl.y + pl.h / 2 + 1);
  ctx.fillStyle = T.pedestal; roundRect(pd.x, pd.y, pd.w, pd.h, 8); ctx.fill();
  ctx.strokeStyle = T.accent; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = 'rgba(240,217,135,.55)';
  ctx.font = '22px serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.direction = 'ltr';
  ctx.fillText(G[idx % G.length], pd.x + pd.w / 2, pd.y + pd.h / 2 + 1);
  if (near === ex) {
    var pulse = 26 + 6 * Math.sin(tG * 4);
    ctx.beginPath();
    ctx.arc(ex.front.x, ex.front.y, pulse, 0, 7);
    ctx.strokeStyle = 'rgba(240,217,135,.85)'; ctx.lineWidth = 3; ctx.stroke();
    ctx.beginPath();
    ctx.arc(ex.front.x, ex.front.y, 8, 0, 7);
    ctx.fillStyle = 'rgba(240,217,135,.9)'; ctx.fill();
  }
}

function drawAvatar() {
  var x = avatar.x, y = avatar.y, r = avatar.r, st = AVATARS[AVATAR];
  ctx.beginPath();
  ctx.ellipse(x, y + r * 0.95, r * 0.9, r * 0.35, 0, 0, 7);
  ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.fill();
  ctx.beginPath(); ctx.arc(x, y, r, 0, 7);
  ctx.fillStyle = st.body; ctx.fill();
  ctx.strokeStyle = '#7a5a2a'; ctx.lineWidth = 2; ctx.stroke();
  ctx.save();
  ctx.beginPath(); ctx.arc(x, y, r - 1, Math.PI, 0); ctx.closePath(); ctx.clip();
  ctx.fillStyle = st.hat; ctx.fillRect(x - r, y - r, r * 2, r);
  ctx.strokeStyle = st.stripe; ctx.lineWidth = 2.5;
  for (var i = -r + 4; i < r; i += 7) {
    ctx.beginPath(); ctx.moveTo(x + i, y - r); ctx.lineTo(x + i, y); ctx.stroke();
  }
  ctx.restore();
  var ex1 = x - 5 + avatar.dx * 3, ex2 = x + 5 + avatar.dx * 3, ey = y + 2 + avatar.dy * 3;
  ctx.fillStyle = '#241a08';
  ctx.beginPath(); ctx.arc(ex1, ey, 2.2, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(ex2, ey, 2.2, 0, 7); ctx.fill();
}

function render() {
  computeView();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = '#151210';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.setTransform(scale * DPR, 0, 0, scale * DPR, offX * DPR, offY * DPR);
  ctx.fillStyle = T.floor; ctx.fillRect(0, 0, WORLD.w, WORLD.h);
  ctx.strokeStyle = 'rgba(60,45,20,.10)'; ctx.lineWidth = 1;
  for (var gx = 100; gx < WORLD.w; gx += 100) {
    ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, WORLD.h); ctx.stroke();
  }
  for (var gy = 100; gy < WORLD.h; gy += 100) {
    ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(WORLD.w, gy); ctx.stroke();
  }
  ctx.fillStyle = T.carpet; ctx.fillRect(500, 40, 200, WORLD.h - 80);
  ctx.strokeStyle = T.accent; ctx.lineWidth = 3;
  ctx.strokeRect(506, 46, 188, WORLD.h - 92);
  ctx.fillStyle = T.band;
  ctx.fillRect(0, 0, WORLD.w, 40);
  ctx.fillRect(0, WORLD.h - 40, WORLD.w, 40);
  ctx.fillStyle = T.accent;
  ctx.fillRect(0, 40, WORLD.w, 4);
  ctx.fillRect(0, WORLD.h - 44, WORLD.w, 4);
  ctx.fillStyle = 'rgba(233,210,140,.45)';
  ctx.font = '24px serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.direction = 'ltr';
  for (var i = 0; i < 12; i++) {
    var gxp = 60 + i * 98;
    if (Math.abs(gxp - WORLD.w / 2) < 240) continue;
    ctx.fillText(G[i % G.length], gxp, 20);
    ctx.fillText(G[(i + 3) % G.length], gxp, WORLD.h - 20);
  }
  ctx.fillStyle = '#f0d987';
  ctx.font = '800 26px Cairo, Tahoma, sans-serif';
  ctx.direction = LANG === 'ar-EG' ? 'rtl' : 'ltr';
  if (museum.halls.length < 2) ctx.fillText(L(museum.name) + ' · ' + L(hall.name), WORLD.w / 2, 20);
  ctx.fillStyle = 'rgba(240,217,135,.75)';
  ctx.font = '600 15px Cairo, Tahoma, sans-serif';
  ctx.fillText(STR.tip, WORLD.w / 2, WORLD.h - 20);
  exhibits.forEach(drawExhibit);
  drawAvatar();
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  if (joy.active) {
    ctx.beginPath(); ctx.arc(joy.ox, joy.oy, 56, 0, 7);
    ctx.fillStyle = 'rgba(255,240,200,.10)'; ctx.fill();
    ctx.strokeStyle = 'rgba(255,240,200,.4)'; ctx.lineWidth = 2; ctx.stroke();
    ctx.beginPath(); ctx.arc(joy.ox + joy.vx * 52, joy.oy + joy.vy * 52, 24, 0, 7);
    ctx.fillStyle = 'rgba(201,162,39,.85)'; ctx.fill();
  }
}

var last = 0;
function loop(ts) {
  var dt = Math.min(0.05, (ts - last) / 1000 || 0);
  last = ts; tG += dt;
  if (started && !dlgOpen) update(dt);
  render();
  requestAnimationFrame(loop);
}

/* ---------- حول ---------- */
function buildAbout() {
  aboutTitle.textContent = STR.aboutTitle;
  aboutBody.innerHTML = '';
  var p1 = document.createElement('p');
  p1.textContent = STR.about1;
  aboutBody.appendChild(p1);
  buildReplay();
  buildPwa();
  var h = document.createElement('h3'); h.textContent = STR.aboutSources;
  aboutBody.appendChild(h);
  museum.halls.forEach(function (hl) {
    if (museum.halls.length > 1) {
      var hh = document.createElement('h3');
      hh.textContent = '🏛️ ' + L(hl.name);
      hh.style.margin = '10px 0 4px';
      aboutBody.appendChild(hh);
    }
    var ul = document.createElement('ul');
    hl.exhibits.forEach(function (e) {
      var li = document.createElement('li');
      var a1 = document.createElement('a');
      a1.href = e.source.url; a1.target = '_blank'; a1.rel = 'noopener';
      a1.textContent = L(e.name) + ' (' + STR.infoSrc + ')';
      var c = e.credit;
      var a2 = document.createElement('a');
      a2.href = c.url; a2.target = '_blank'; a2.rel = 'noopener';
      a2.textContent = STR.photo + c.artist + ' · ' + c.license;
      li.appendChild(a1);
      li.appendChild(document.createTextNode(' · '));
      li.appendChild(a2);
      ul.appendChild(li);
    });
    aboutBody.appendChild(ul);
  });
  var p2 = document.createElement('p');
  p2.textContent = STR.about2;
  aboutBody.appendChild(p2);
  var p3 = document.createElement('p');
  p3.textContent = STR.about3;
  aboutBody.appendChild(p3);
}


var REPLAY_STR = { 'ar-EG': 'أعِد رسالة الترحيب', 'en': 'Replay welcome', 'fr': "Réécouter l'accueil", 'es': 'Repetir la bienvenida' };
function buildReplay() {
  if (!museum || !museum.welcomeText) return;
  var b = document.createElement('button'); b.type = 'button'; b.className = 'pickBtn'; b.id = 'replayWelcome';
  b.textContent = '🔊 ' + (REPLAY_STR[LANG] || REPLAY_STR.en);
  b.style.margin = '6px 0';
  b.addEventListener('click', function () {
    about.classList.add('hidden');
    if (dlgOpen) closeDialogue();
    openDialogue(makeWelcome());
  });
  aboutBody.appendChild(b);
}

/* ---------- تطبيق قابل للتثبيت (PWA) وحفظ للعمل بدون إنترنت ---------- */
var PWA_STR = {
  'ar-EG': { h: 'التطبيق', install: 'ثبّت التطبيق على الهاتف', ios: 'على iPhone: افتح الموقع في Safari، اضغط زر المشاركة، ثم "إضافة إلى الشاشة الرئيسية".', offline: 'احفظ المتحف للاستخدام دون إنترنت', saving: 'جاري الحفظ… ', done: 'تم الحفظ. يعمل المتحف الآن دون إنترنت بهذه اللغة.', fail: 'تعذّر الحفظ. حاول مجددًا مع اتصال بالإنترنت.', note: 'يُنزَّل صوت اللغة الحالية فقط.', unsup: 'هذا المتصفح لا يدعم الحفظ دون إنترنت.' },
  'en': { h: 'App', install: 'Install the app', ios: 'On iPhone: open the site in Safari, tap Share, then "Add to Home Screen".', offline: 'Save the museum for offline use', saving: 'Saving… ', done: 'Saved. The museum now works offline in this language.', fail: 'Could not save. Try again with an internet connection.', note: 'Downloads the audio for the current language only.', unsup: 'This browser does not support offline saving.' },
  'fr': { h: 'Application', install: "Installer l'application", ios: 'Sur iPhone : ouvrez le site dans Safari, touchez Partager, puis « Sur l\'écran d\'accueil ».', offline: 'Enregistrer le musée hors ligne', saving: 'Enregistrement… ', done: 'Enregistré. Le musée fonctionne hors ligne dans cette langue.', fail: "Échec de l'enregistrement. Réessayez avec une connexion.", note: "Télécharge l'audio de la langue actuelle uniquement.", unsup: "Ce navigateur ne permet pas l'enregistrement hors ligne." },
  'es': { h: 'Aplicación', install: 'Instalar la aplicación', ios: 'En iPhone: abre el sitio en Safari, toca Compartir y luego «Añadir a pantalla de inicio».', offline: 'Guardar el museo sin conexión', saving: 'Guardando… ', done: 'Guardado. El museo funciona sin conexión en este idioma.', fail: 'No se pudo guardar. Inténtalo con conexión a internet.', note: 'Descarga solo el audio del idioma actual.', unsup: 'Este navegador no permite guardar sin conexión.' }
};
var deferredInstall = null;
window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferredInstall = e; });
if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) {
  window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
  var hadCtl = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', function () { if (hadCtl && !window.__reloaded) { window.__reloaded = true; location.reload(); } });
}
function buildPwa() {
  var T = PWA_STR[LANG] || PWA_STR.en;
  var h = document.createElement('h3'); h.textContent = T.h; h.style.margin = '14px 0 6px';
  aboutBody.appendChild(h);
  var standalone = window.matchMedia && window.matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  var isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
  if (!standalone) {
    if (deferredInstall) {
      var ib = document.createElement('button'); ib.type = 'button'; ib.className = 'pickBtn'; ib.textContent = T.install;
      ib.addEventListener('click', function () { deferredInstall.prompt(); deferredInstall = null; ib.remove(); });
      aboutBody.appendChild(ib);
    } else if (isIOS) {
      var ip = document.createElement('p'); ip.textContent = T.ios; aboutBody.appendChild(ip);
    }
  }
  if (!('caches' in window) || !navigator.serviceWorker) { var u = document.createElement('p'); u.textContent = T.unsup; aboutBody.appendChild(u); return; }
  var ob = document.createElement('button'); ob.type = 'button'; ob.className = 'pickBtn'; ob.textContent = T.offline;
  var msg = document.createElement('p'); msg.textContent = T.note;
  ob.addEventListener('click', function () {
    var urls = ['data/museums/' + museum.id + '.js'];
    if (museum.welcomeAudio && museum.welcomeAudio[LANG]) urls.push(museum.welcomeAudio[LANG]);
    museum.halls.forEach(function (hl) { hl.exhibits.forEach(function (e) {
      if (e.img) urls.push(e.img);
      if (e.audio && e.audio[LANG]) urls.push(e.audio[LANG]);
      if (e.moreAudio && e.moreAudio[LANG]) urls.push(e.moreAudio[LANG]);
    }); });
    ob.disabled = true; var n = 0;
    caches.open('vm-media-v1').then(function (c) {
      return urls.reduce(function (chain, u) {
        return chain.then(function () {
          return c.match(u).then(function (hit) { if (hit) return; return fetch(u).then(function (r) { if (!r.ok) throw new Error(u); return c.put(u, r); }); });
        }).then(function () { n++; msg.textContent = T.saving + n + '/' + urls.length; });
      }, Promise.resolve());
    }).then(function () { msg.textContent = T.done; ob.disabled = false; })
      .catch(function () { msg.textContent = T.fail; ob.disabled = false; });
  });
  aboutBody.appendChild(ob); aboutBody.appendChild(msg);
}

/* ---------- شاشة البداية ---------- */
function applyStrings() {
  STR = STRINGS[LANG];
  document.documentElement.lang = LANG === 'ar-EG' ? 'ar' : LANG;
  document.documentElement.dir = LANG === 'ar-EG' ? 'rtl' : 'ltr';
  introTitle.textContent = museum ? L(museum.name) : STR.appTitle;
  museumLabel.textContent = STR.chooseMuseum;
  if (!started) buildMuseumChooser();
  updateHallNav();
  introSub.textContent = STR.sub;
  langLabel.textContent = STR.langLabel;
  avatarLabel.textContent = STR.avatarLabel;
  introHint.innerHTML = STR.hint;
  startBtn.textContent = STR.start;
  $('lang-ar-EG').classList.toggle('sel', LANG === 'ar-EG');
  $('lang-en').classList.toggle('sel', LANG === 'en');
  $('lang-fr').classList.toggle('sel', LANG === 'fr');
  $('lang-es').classList.toggle('sel', LANG === 'es');
  var btns = avatarRow.querySelectorAll('.avBtn');
  for (var i = 0; i < btns.length; i++) { btns[i].classList.toggle('sel', i === AVATAR); btns[i].setAttribute('aria-pressed', i === AVATAR ? 'true' : 'false'); }
  ['ar-EG', 'en', 'fr', 'es'].forEach(function (l) { $('lang-' + l).setAttribute('aria-pressed', LANG === l ? 'true' : 'false'); });
}
function setLang(l) {
  LANG = l;
  try { localStorage.setItem('vm-lang', l); } catch (e) {}
  applyStrings();
  buildAbout();
}
$('lang-ar-EG').addEventListener('click', function () { setLang('ar-EG'); });
$('lang-en').addEventListener('click', function () { setLang('en'); });
$('lang-fr').addEventListener('click', function () { setLang('fr'); });
$('lang-es').addEventListener('click', function () { setLang('es'); });

function buildAvatarRow() {
  avatarRow.innerHTML = '';
  AVATARS.forEach(function (av, i) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'avBtn'; b.id = 'av-' + i;
    b.title = av.id;
    b.style.background = 'linear-gradient(180deg,' + av.hat + ' 50%,' + av.body + ' 50%)';
    b.addEventListener('click', function () {
      AVATAR = i;
      try { localStorage.setItem('vm-avatar', String(i)); } catch (e) {}
      applyStrings();
    });
    avatarRow.appendChild(b);
  });
}

/* ---------- التشغيل ---------- */
function buildExhibits() {
  exhibits = hall.exhibits.map(function (e) {
    var top = e.side === 'top';
    var img = new Image(); img.src = e.img;
    return {
      data: e, img: img,
      panel: { x: e.x - 95, y: top ? 64 : WORLD.h - 214, w: 190, h: 150 },
      plate: { x: e.x - 95, y: top ? 220 : WORLD.h - 252, w: 190, h: 28 },
      ped: { x: e.x - 70, y: top ? 262 : WORLD.h - 310, w: 140, h: 48 },
      front: { x: e.x, y: top ? 350 : WORLD.h - 350 },
      side: e.side
    };
  });
}

function start(m, id) {
  museum = m; T = m.theme; currentMuseumId = id || m.id;
  hallIndex = 0; hall = m.halls[0]; WORLD = hall.world;
  G = (hall.glyphs && hall.glyphs.length) ? hall.glyphs : GLYPHS;
  avatar.x = WORLD.w / 2; avatar.y = 410;
  buildExhibits();
  buildAvatarRow();
  applyStrings();
  buildAbout();
  resize();
  if (!loopStarted) { loopStarted = true; requestAnimationFrame(loop); }
  maybeWelcome();
}

function loadMuseum(entry) {
  if (entry.data) { start(entry.data, entry.id); return; }
  var s = document.createElement('script');
  s.src = entry.file;
  s.onload = function () {
    entry.data = window.MUSEUM_DATA;
    start(window.MUSEUM_DATA, entry.id);
  };
  document.body.appendChild(s);
}

function buildMuseumChooser() {
  var manifest = window.MUSEUM_MANIFEST;
  museumList.innerHTML = '';
  if (!manifest || manifest.museums.length < 2) {
    museumLabel.classList.add('hidden');
    return;
  }
  museumLabel.classList.remove('hidden');
  manifest.museums.forEach(function (entry) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'pickBtn';
    if (entry.id === currentMuseumId) b.classList.add('sel');
    b.textContent = L(entry.name);
    b.addEventListener('click', function () {
      var btns = museumList.querySelectorAll('.pickBtn');
      for (var i = 0; i < btns.length; i++) btns[i].classList.remove('sel');
      b.classList.add('sel');
      loadMuseum(entry);
    });
    museumList.appendChild(b);
  });
}

(function boot() {
  var manifest = window.MUSEUM_MANIFEST;
  buildAvatarRow();
  applyStrings();
  if (!manifest || !manifest.museums || !manifest.museums.length) return;
  if (manifest.museums.length === 1) {
    loadMuseum(manifest.museums[0]);
  } else {
    buildMuseumChooser();
    var def = manifest.museums.filter(function (e) { return e.id === manifest.defaultMuseum; })[0] || manifest.museums[0];
    loadMuseum(def);
  }
})();

window.__museum = {
  start: function () { startBtn.click(); },
  setHall: setHall,
  hallId: function () { return hall ? hall.id : null; },
  hallCount: function () { return museum ? museum.halls.length : 0; },
  goHome: goHome,
  museumId: function () { return currentMuseumId; },
  teleport: function (x, y) { avatar.x = x; avatar.y = y; },
  nearId: function () { return near ? near.data.id : null; },
  open: function (id) {
    var ex = exhibits.filter(function (e) { return e.data.id === id; })[0];
    if (ex) openDialogue(ex);
  },
  close: closeDialogue,
  setLang: setLang
};
})();
