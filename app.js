const $ = s => document.querySelector(s), fmt = n => String(n).replace('.', ','), KEY = SprogData.KEY;
const esc = SprogData.escape, mon = SprogData.monday;
let storage;
try { storage = window.localStorage; } catch {}
const DEFAULT_PROGRAM = JSON.parse(JSON.stringify(PROGRAM));
const WINTER_PROGRAM = [
  {
    "n": 1,
    "name": "Winter Soldier — Force absolue",
    "dur": "75–90 min",
    "ex": [
      [
        "Développé couché barre",
        3,
        "4–6",
        180
      ],
      [
        "Tractions pronation",
        3,
        "4–6",
        180
      ],
      [
        "Squat ou presse à cuisses",
        3,
        "5–8",
        180
      ],
      [
        "Soulevé de terre roumain",
        3,
        "6–8",
        180
      ],
      [
        "Développé militaire",
        3,
        "5–8",
        180
      ],
      [
        "Rowing barre",
        3,
        "6–8",
        180
      ],
      [
        "Farmer walk (mètres)",
        3,
        "30",
        120
      ],
      [
        "Crunch à la poulie haute",
        3,
        "10–15",
        90
      ]
    ]
  },
  {
    "n": 2,
    "name": "Winter Soldier — Endurance et mobilité",
    "dur": "45–60 min",
    "ex": [
      [
        "Vélo échauffement (minutes)",
        1,
        "5",
        1
      ],
      [
        "Tapis de marche incliné (minutes)",
        1,
        "10–20",
        1
      ],
      [
        "Rameur (minutes)",
        1,
        "5–10",
        1
      ],
      [
        "Vélo retour au calme (minutes)",
        1,
        "5",
        1
      ],
      [
        "Rotations de hanches 90/90",
        2,
        "10 / côté",
        30
      ],
      [
        "Mobilité chevilles contre un mur",
        2,
        "12 / côté",
        30
      ],
      [
        "Rotations thoraciques",
        2,
        "10 / côté",
        30
      ],
      [
        "Rotations épaules avec bâton",
        2,
        "12",
        30
      ],
      [
        "Cossack squat assisté",
        2,
        "8 / côté",
        30
      ],
      [
        "Équilibre unipodal (secondes par côté)",
        2,
        "30",
        30
      ]
    ]
  },
  {
    "n": 3,
    "name": "Winter Soldier — Hypertrophie et force relative",
    "dur": "75–90 min",
    "ex": [
      [
        "Tractions supination",
        3,
        "6–12",
        150
      ],
      [
        "Dips",
        3,
        "6–12",
        150
      ],
      [
        "Fentes bulgares",
        3,
        "8–12 / côté",
        120
      ],
      [
        "Développé incliné haltères",
        3,
        "8–12",
        120
      ],
      [
        "Rowing horizontal à la poulie",
        3,
        "8–12",
        120
      ],
      [
        "Leg curl assis",
        3,
        "10–15",
        90
      ],
      [
        "Élévations latérales",
        3,
        "12–20",
        90
      ],
      [
        "Curl marteau",
        2,
        "10–15",
        90
      ],
      [
        "Mollets debout",
        3,
        "12–20",
        90
      ],
      [
        "Relevés de genoux suspendu",
        3,
        "10–15",
        90
      ]
    ]
  },
  {
    "n": 4,
    "name": "Winter Soldier — Cardio et gainage",
    "dur": "55–65 min",
    "ex": [
      [
        "Vélo échauffement (minutes)",
        1,
        "5",
        1
      ],
      [
        "Vélo endurance modérée (minutes)",
        1,
        "20",
        1
      ],
      [
        "Vélo retour au calme (minutes)",
        1,
        "5",
        1
      ],
      [
        "Pallof press à la poulie",
        3,
        "12 / côté",
        60
      ],
      [
        "Woodchopper à la poulie",
        3,
        "12 / côté",
        60
      ],
      [
        "Relevés de jambes tendues suspendu",
        3,
        "8–12",
        90
      ],
      [
        "Extensions lombaires à 45°",
        2,
        "12–15",
        90
      ],
      [
        "Suitcase carry (mètres)",
        3,
        "25 / côté",
        90
      ]
    ]
  },
  {
    "n": 5,
    "name": "Winter Soldier — Explosivité et puissance",
    "dur": "50–65 min",
    "ex": [
      [
        "Trap bar dynamique",
        3,
        "3–5",
        180
      ],
      [
        "Presse à cuisses dynamique",
        3,
        "6",
        120
      ],
      [
        "Tractions explosives",
        3,
        "4–6",
        120
      ],
      [
        "Step-up avec haltères",
        3,
        "8 / côté",
        120
      ],
      [
        "Face pull à la poulie",
        3,
        "15",
        90
      ],
      [
        "Dead hang (secondes)",
        2,
        "20–45",
        90
      ]
    ]
  }
];
const WINTER_SCHEDULE = [1,2,3,4,5,0,0];
const winterComplete = () => S.winter === true;
const loaded = SprogData.read(storage, PROGRAM);
const S = loaded.state;
PROGRAM = S.program || DEFAULT_PROGRAM;
let storageBlocked = !!loaded.error;
let noticeTimer;
function notice(message) { $('#status').textContent = message; clearTimeout(noticeTimer); noticeTimer = setTimeout(() => {$('#status').textContent='';}, 6000); }
function storageWarning(message) { $('#storage-warning').hidden = false; $('#storage-warning').textContent = message; }
function save() {
  if (storageBlocked) { storageWarning('Stockage illisible : les anciennes données sont préservées. Exporte-les dans Réglages avant de restaurer une sauvegarde ou de réinitialiser.'); return false; }
  try { storage.setItem(KEY, JSON.stringify(S)); $('#storage-warning').hidden = true; return true; }
  catch { storageWarning('Enregistrement impossible. Les changements restent en mémoire : exporte une sauvegarde avant de fermer.'); return false; }
}
const week = () => SprogData.week(S.start);
const wc = () => (week() - 1) % 12 + 1, cy = () => Math.floor((week() - 1) / 12) + 1;
const TIPS = [[2, 'Apprends les réglages et la technique. Garde 3 répétitions en réserve ; baisse la charge si nécessaire.'], [6, 'Garde la fourchette de répétitions. Quand toutes les séries atteignent le haut de la fourchette, ajoute le plus petit incrément.'], [10, 'Même méthode. N’ajoute pas de séries si tu progresses déjà.'], [12, 'Évaluation : compare tes performances, ton poids moyen et ton tour de taille. En cas de fatigue persistante, réduis les séries de 30–40 % cette semaine.']];
const DAYS = ['L', 'M', 'M', 'J', 'V', 'S', 'D'], MAP = [...S.schedule], today = () => (new Date().getDay() + 6) % 7;
const V = { tab: 'home', day: today(), ex: null };
let rest = SprogData.remaining(S.cur?.restUntil || 0), restMax = S.cur?.restMax || 1;
function clearRest() { rest = 0; if (S.cur) S.cur.restUntil = 0; }
const rng = r => { const m = r.match(/\d+/g); return [+m[0], +m[m.length - 1]]; };
const lastLog = n => (S.logs[n] || []).at(-1);
const clock = s => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
const kgTxt = k => k > 0 ? `${fmt(k)} kg × ` : '';

function cycleLabel() {
  if (winterComplete()) return 'Winter Soldier · semaine '+week()+' · sans date de fin';
  if (S.fullbody) return 'Full Body permanent · semaine '+week()+' · sans date de fin';
  if (S.lifetime) return 'Programme permanent · semaine '+week()+' · sans date de fin';
  if (!S.toji) return `Cycle ${cy()} · semaine ${wc()} sur 12`;
  if (new Date() < TOJI_START) return 'Objectif Toji · début lundi 30 novembre 2026';
  const w = SprogData.week(TOJI_START);
  return w <= 8 ? `Objectif Toji · semaine ${w} sur 8` : 'Objectif Toji · bloc terminé le 24 janvier 2027';
}
function tojiTip() {
  const w = SprogData.week(TOJI_START);
  if (w === 1) return 'Échauffement progressif, puis garde 3 répétitions en réserve.';
  if (w < 5) return 'Garde 1 à 2 répétitions en réserve. Au sommet de la fourchette sur toutes les séries, monte la charge ou réduis l’assistance.';
  if (w < 8) return 'Garde le volume tant que tu progresses. Si la fatigue persiste, retire environ un tiers des séries pendant une semaine.';
  return 'Bilan du cycle : compare les charges, les tractions et le tour de taille.';
}
function home() {
  const w = week(), n = MAP[V.day], P = PROGRAM[n - 1], m = S.toji && new Date() < TOJI_START ? TOJI_START : mon();
  const cardio = winterComplete() || S.lifetime ? false : S.toji ? [2,4].includes(V.day) : V.day === 3;
  const strip = DAYS.map((l, i) => {
    const t = MAP[i], d = new Date(m); d.setDate(d.getDate() + i);
    const ok = t && S.done.some(x => x.n === t && x.name === PROGRAM[t-1].name && new Date(x.d).toDateString() === d.toDateString());
    return `<button class="day${ok ? ' ok' : ''}${i === today() ? ' today' : ''}${i === V.day ? ' sel' : ''}" data-a="day" data-v="${i}"><small>${l}</small><b>${d.getDate()}</b></button>`;
  }).join('');
  const card = n
    ? `<section class="card"><div class="lbl">SÉANCE ${n}</div><h2>${esc(P.name)}</h2><p class="mut">${P.ex.length} exercices · ${esc(P.dur)}</p><ul>${P.ex.map(e => `<li><span>${esc(e[0])}</span><span class="mut">${e[1]} × ${esc(e[2])}</span></li>`).join('')}</ul><button class="cta" data-a="start" data-v="${n}">${S.cur && S.cur.n === n ? 'Reprendre la séance' : 'Commencer la séance'}</button></section>`
    : `<section class="card"><h2>${cardio ? 'Repos actif' : 'Repos'}</h2><p class="mut">${cardio ? (S.toji ? 'Vélo ou marche facile, 15–25 min selon ta récupération.' : 'Marche ou cardio facile, 20–35 min.') : winterComplete() ? 'Repos complet : aucune séance ni travail complémentaire prévu.' : 'Récupération, marche facultative.'}</p></section>`;
  return `${!winterComplete() ? '<section class="card"><h2>Winter Soldier · programme complet</h2><p>Les cinq séances validées du lundi au vendredi, samedi et dimanche au repos. Historique et mesures conservés.</p><button class="cta" data-a="winterAll">Activer le programme Winter Soldier</button></section>' : ''}${!winterComplete() && V.day === 4 && P?.name !== 'Winter Soldier — Explosivité et puissance' ? '<section class="card"><h2>Winter Soldier · vendredi</h2><p>6 exercices, 17 séries. Privilégie la vitesse maîtrisée, jamais l’échec. Les autres jours et ton historique restent intacts.</p><button class="cta" data-a="winterFriday">Appliquer le vendredi Winter Soldier</button></section>' : ''}${!winterComplete() && V.day === 3 && P?.name !== 'Winter Soldier — Cardio et gainage' ? '<section class="card"><h2>Winter Soldier · jeudi</h2><p>30 min de vélo, puis 5 exercices de gainage et 14 séries. Les autres jours et ton historique restent intacts.</p><button class="cta" data-a="winterThursday">Appliquer le jeudi Winter Soldier</button></section>' : ''}${!winterComplete() && V.day === 2 && P?.name !== 'Winter Soldier — Hypertrophie et force relative' ? '<section class="card"><h2>Winter Soldier · mercredi</h2><p>Hypertrophie et force relative : 10 exercices, 29 séries. Les autres jours et ton historique restent intacts.</p><button class="cta" data-a="winterWednesday">Appliquer le mercredi Winter Soldier</button></section>' : ''}${!winterComplete() && V.day === 1 && P?.name !== 'Winter Soldier — Endurance et mobilité' ? '<section class="card"><h2>Winter Soldier · mardi</h2><p>Cardio 25–40 min et mobilité. Effort modéré, tu dois pouvoir parler. Les autres jours et ton historique restent intacts.</p><button class="cta" data-a="winterTuesday">Appliquer le mardi Winter Soldier</button></section>' : ''}${!winterComplete() && V.day === 0 && P?.name !== 'Winter Soldier — Force absolue' ? '<section class="card"><h2>Winter Soldier · lundi</h2><p>Force absolue : 8 exercices, 24 séries. Les autres jours et ton historique restent intacts.</p><button class="cta" data-a="winterMonday">Appliquer le lundi Winter Soldier</button></section>' : ''}${!winterComplete() && !S.fullbody ? '<section class="card"><h2>Full Body permanent · 2 jours</h2><p>Lundi et jeudi : corps entier, 21 exercices et 57 séries par semaine. Ton historique et tes mesures restent intacts.</p><button class="cta" data-a="fullbody">Activer le Full Body</button></section>' : ''}${!S.done.length && !S.cur ? '<section class="card"><p>Bienvenue dans Sprog. Choisis un jour, démarre ta séance et valide chaque série. Pense à exporter tes données dans Réglages.</p></section>' : ''}<p class="lbl mut">${cycleLabel()}</p><h1>${n ? 'Séance ' + n + ' · ' + esc(P.name.split(' — ')[0]) : 'Jour de repos'}</h1>${S.lifetime ? '' : `<div class="bar"><i style="width:${S.toji ? (new Date() < TOJI_START ? 0 : Math.min(8,SprogData.week(TOJI_START)) / 8 * 100) : wc() / 12 * 100}%"></i></div>`}<div class="strip">${strip}</div>${card}<p class="mut small">${S.lifetime ? 'Double progression : conserve 1–3 répétitions en réserve. Commence à 2 séries par exercice si tu reprends. Allège le volume selon ta récupération.' : S.toji ? tojiTip() : TIPS.find(t => wc() <= t[0])[1]}</p>`;
}

function seance() {
  const c = S.cur;
  if (!c) { const n = MAP[V.day]; return `<h1>Séance</h1><p class="mut">Aucune séance en cours.</p>${n ? `<button class="cta" data-a="start" data-v="${n}">Commencer la séance ${n}</button>` : ''}`; }
  const P = PROGRAM[c.n - 1], [name, ns, reps, rs] = P.ex[c.i], [lo, hi] = rng(reps), last = lastLog(name);
  const sets = c.sets[c.i] = c.sets[c.i] || Array.from({ length: ns }, (_, k) => ({ kg: (last?.sets[k] || last?.sets.at(-1))?.kg ?? '', reps: '', ok: false }));
  const cur = sets.findIndex(s => !s.ok), lastEx = c.i === P.ex.length - 1;
  const rows = sets.map((s, k) => s.ok
    ? `<div class="set"><span>${k + 1}</span><span>${esc(fmt(s.kg))}</span><span>${esc(s.reps)}</span><i>✓</i></div>`
    : `<div class="set${k === cur ? ' act' : ''}"><span>${k + 1}</span><input inputmode="decimal" aria-label="Charge série ${k + 1}" maxlength="32" value="${esc(fmt(s.kg))}" data-k="${k}" data-f="kg"><input inputmode="numeric" aria-label="${exerciseUnit(name)} série ${k + 1}" placeholder="${lo}–${hi}" maxlength="32" value="${esc(s.reps)}" data-k="${k}" data-f="reps"><i></i></div>`).join('');
  const hint = last
    ? `Dernière fois : ${last.sets.map(s => kgTxt(s.kg) + s.reps).join(' · ')}. ${last.sets.every(s => s.reps >= hi) ? 'Tu avais atteint ' + hi + ' partout : augmente légèrement la charge.' : 'Atteins ' + hi + ' sur toutes les séries pour augmenter la charge.'}`
    : 'Première fois : commence léger et soigne la technique.';
  return `<div class="top"><button class="ghost" data-a="quit">‹ Quitter</button><span id="clk" class="clk">${clock(Math.floor((Date.now() - c.t0) / 1000))}</span></div>
<p class="lbl">EXERCICE ${c.i + 1} SUR ${P.ex.length}</p><h1>${esc(name)}</h1>
<p class="mut">${ns} × ${esc(reps)} · repos ${rs >= 120 ? rs / 60 + ' min' : rs + ' s'} · ${P.name === 'Winter Soldier — Explosivité et puissance' ? (['Trap bar dynamique','Presse à cuisses dynamique','Tractions explosives'].includes(name) ? 'vitesse maîtrisée, jamais l’échec' : 'mouvements contrôlés, sans douleur') : P.name === 'Winter Soldier — Cardio et gainage' ? (name.includes('(minutes)') ? 'effort modéré, tu peux parler' : 'mouvements contrôlés, sans douleur') : P.name === 'Winter Soldier — Endurance et mobilité' ? 'effort modéré, mouvements sans douleur' : S.toji && SprogData.week(TOJI_START) === 1 ? 'garde 3 reps en réserve' : 'garde 1–2 reps en réserve'}</p>
<section class="card rest"><div class="lbl mut">REPOS</div><div id="rest" class="big">${clock(S.cur.restUntil ? rest : rs)}</div><div class="bar"><i id="restbar" style="width:${rest ? rest / restMax * 100 : 0}%"></i></div></section>
<div class="sets"><div class="set hd"><span>SÉRIE</span><span>${(P.name === 'Winter Soldier — Endurance et mobilité' || P.name === 'Winter Soldier — Cardio et gainage' && name.includes('(minutes)')) ? 'CHARGE (0)' : (name === 'Tractions pronation' && P.name === 'Winter Soldier — Force absolue' || ['Tractions supination','Dips'].includes(name) && P.name === 'Winter Soldier — Hypertrophie et force relative') ? 'LEST (KG)' : name.startsWith('Tractions') ? 'ASSISTANCE (KG)' : 'CHARGE (KG)'}</span><span>${name.includes('(secondes') ? (name.includes('par côté') ? 'SEC / CÔTÉ' : 'SEC') : name.includes('(minutes)') ? 'MIN' : name.includes('(mètres)') ? (reps.includes('/ côté') ? 'M / CÔTÉ' : 'MÈTRES') : reps.includes('/ côté') ? 'REPS / CÔTÉ' : 'REPS'}</span><i></i></div>${rows}</div>
<p class="mut small">${P.name === 'Winter Soldier — Explosivité et puissance' ? (name === 'Tractions explosives' ? 'Note l’assistance en kg (0 sans assistance). Montée rapide sans balancement, arrête avant de ralentir.' : name === 'Trap bar dynamique' ? 'Charge légère à modérée, montée rapide maîtrisée et descente contrôlée ; arrête dès que la vitesse diminue.' : name === 'Presse à cuisses dynamique' ? 'Poussée rapide contrôlée, sans décoller les pieds ni verrouiller brutalement les genoux.' : name.startsWith('Step-up') ? 'Banc bas et stable, note la charge par haltère et les répétitions par jambe. Sans douleur.' : name.startsWith('Dead hang') ? 'Note la durée en secondes et 0 kg sans lest ; arrête avant de perdre la prise ou en cas de douleur.' : 'Charge modérée, mouvement contrôlé.') : P.name === 'Winter Soldier — Cardio et gainage' ? (name.includes('(minutes)') ? 'Note les minutes effectuées, charge 0. Après quelques semaines, si le cardio modéré est bien toléré, le bloc central pourra évoluer vers 6 × (30 s soutenues + 90 s faciles), sans sprint maximal.' : name.includes('(mètres)') ? 'Note la charge de l’haltère et la distance par côté. Garde le buste droit.' : name.startsWith('Extensions lombaires') ? 'Charge légère, amplitude confortable, sans hyperextension.' : name.startsWith('Relevés de jambes') ? 'Jambes tendues si possible, sans balancement. Si la récupération du mercredi est insuffisante, réduis les séries ou plie les genoux.' : 'Mouvement contrôlé, charge modérée. Travaille les deux côtés.') : P.name === 'Winter Soldier — Endurance et mobilité' ? (name.includes('(minutes)') ? 'Note la durée réellement effectuée, charge 0. Commence en bas des fourchettes et augmente progressivement. Si le genou est douloureux, privilégie le vélo.' : 'Mouvement lent, amplitude confortable et sans douleur ; note les répétitions ou secondes par côté.') : (name === 'Tractions pronation' && P.name === 'Winter Soldier — Force absolue' || ['Tractions supination','Dips'].includes(name) && P.name === 'Winter Soldier — Hypertrophie et force relative') ? 'Note le lest (0 au poids du corps). Si tu utilises une assistance, note 0 et réduis progressivement cette assistance.' : name.startsWith('Tractions') ? 'Note les kilos d’assistance (0 sans assistance). À 3 × 10 propres, réduis l’assistance du plus petit cran.' : name.includes('(mètres)') ? 'Note la charge par main et la distance parcourue en mètres. Garde une posture stable.' : hint}</p>
<button class="cta" data-a="${cur < 0 ? 'next' : 'valid'}">${cur < 0 ? (lastEx ? 'Terminer la séance' : 'Exercice suivant') : 'Valider la série ' + (cur + 1)}</button>
<div class="top"><button class="ghost" data-a="previous" ${c.i === 0 ? 'disabled' : ''}>Exercice précédent</button><button class="ghost" data-a="undo" ${sets.some(s => s.ok) ? '' : 'disabled'}>Corriger la dernière série</button></div>
<button class="ghost" data-a="skipRest">Arrêter le repos</button>
<div class="top">${cur >= 0 ? `<button class="ghost" data-a="next">${lastEx ? 'Terminer maintenant' : 'Passer à l’exercice suivant'}</button>` : '<span></span>'}<button class="ghost" data-a="drop">Abandonner</button></div>`;
}

function exerciseUnit(name) {
  return name.includes('(minutes)') ? 'min' : name.includes('(secondes') ? 's' : name.includes('(mètres)') ? 'm' : 'rép.';
}
function progressMetric(name,logs) {
  const unit = exerciseUnit(name);
  if (unit !== 'rép.' || !logs.some(l=>l.sets.some(s=>s.kg!==0))) return {unit, label:unit === 'rép.' ? 'Répétitions maximales' : 'Durée ou distance maximale',better:(v,b)=>v>b,value:l=>Math.max(...l.sets.map(s=>s.reps))};
  const assisted = name.startsWith('Tractions') && !['Tractions pronation','Tractions supination'].includes(name);
  return {unit:'kg', label:assisted?'Assistance minimale':'Charge maximale',better:assisted?(v,b)=>v<b:(v,b)=>v>b,value:l=>Math[assisted?'min':'max'](...l.sets.map(s=>s.kg))};
}
function prog() {
  const names = Object.keys(S.logs), stat = (a, b) => `<div class="card"><b class="big">${a}</b><small class="mut">${b}</small></div>`;
  if (!names.length) return `<h1>Progression</h1><button class="ghost" data-a="history">Voir l’historique des séances</button><p class="mut">Termine une séance pour voir tes courbes.</p><div class="two">${stat(S.done.length, 'séances faites')}</div>`;
  const nm = names.includes(V.ex) ? V.ex : names[0], L = S.logs[nm].slice(-100), metric = progressMetric(nm,S.logs[nm]), pts = L.map(metric.value);
  const mn = Math.min(...pts), sp = (Math.max(...pts) - mn) || 1, X = i => pts.length > 1 ? 20 + i * 310 / (pts.length - 1) : 175, Y = v => 140 - (v - mn) / sp * 100;
  let prs = 0;
  names.forEach(n => { const m = progressMetric(n,S.logs[n]); let best = null; S.logs[n].forEach(l => { const v = m.value(l); if (best === null || m.better(v,best)) { if (best !== null) prs++; best = v; } }); });
  const d = Math.round((pts.at(-1) - pts[0]) * 10) / 10;
  const svg = `<svg viewBox="0 0 350 170" role="img" aria-label="${esc(metric.label)} par séance : ${esc(nm)}"><polyline points="${pts.map((v, i) => X(i) + ',' + Y(v)).join(' ')}" fill="none" stroke="var(--ac)" stroke-width="3"/>${pts.map((v, i) => `<circle cx="${X(i)}" cy="${Y(v)}" r="5" fill="${i === pts.length - 1 ? 'var(--ac)' : 'var(--bg)'}" stroke="var(--ac)" stroke-width="3"/>`).join('')}<text x="${X(0)}" y="165">S${L[0].w}</text>${pts.length > 1 ? `<text x="${X(pts.length - 1)}" y="165">S${L.at(-1).w}</text>` : ''}</svg>`;
  return `<h1>Progression</h1><button class="ghost" data-a="history">Voir l’historique des séances</button><select aria-label="Exercice">${names.map(n => `<option${n === nm ? ' selected' : ''}>${esc(n)}</option>`).join('')}</select>
<div><b class="big">${fmt(pts.at(-1))} <small>${metric.unit}</small></b><p class="acc">${pts.length > 1 ? (d >= 0 ? '+' : '') + fmt(d) + ' ' + metric.unit + ' depuis S' + L[0].w : 'Première séance enregistrée'}</p></div>${svg}
<div class="two">${stat(prs, 'records battus')}${stat(S.done.length, 'séances faites')}</div>`;
}

function suivi() {
  const w = week(), e = S.body.find(b => b.w === w) || {};
  return `<h1>Suivi</h1><p class="mut">Semaine ${w} (${cycleLabel()}) : poids moyen, tour de taille et forme.</p>
<section class="card form"><label>Poids moyen (kg)<input id="b-kg" inputmode="decimal" value="${e.kg ? fmt(e.kg) : ''}"></label><label>Tour de taille (cm)<input id="b-cm" inputmode="decimal" value="${e.cm ? fmt(e.cm) : ''}"></label><label>Énergie / récupération (1–5)<input id="b-en" inputmode="numeric" value="${e.en || ''}"></label><button class="cta" data-a="body">Enregistrer</button></section>
<ul class="hist">${[...S.body].sort((a, b) => b.w - a.w).map(b => `<li><span>S${b.w}</span><span>${b.kg ? fmt(b.kg) + ' kg' : '—'} · ${b.cm ? fmt(b.cm) + ' cm' : '—'} · énergie ${b.en || '—'}/5</span></li>`).join('')}</ul>`;
}

function applyWinterDay(day) {
  if (S.cur || storageBlocked) return notice('Termine la séance ou règle le problème de stockage avant de modifier le programme.');
  const program = JSON.parse(JSON.stringify(PROGRAM)), schedule = [...MAP];
  const others = schedule.filter((_,i)=>i!==day);
  let n = schedule[day];
  if (!n || others.includes(n)) n = program.findIndex((_,i)=>!others.includes(i+1))+1 || program.length+1;
  if (n > 7) return notice('Aucun modèle libre pour cette journée.');
  if (!confirm('Appliquer cette séance Winter Soldier ? Les autres jours, les mesures et l’historique sont conservés.')) return;
  program[n-1] = WINTER_PROGRAM[day]; schedule[day] = n;
  const next = SprogData.validate({...S,program,schedule},DEFAULT_PROGRAM);
  Object.assign(S,next); syncRest(); V.day = day; V.tab = 'home';
  const saved = save(); render(); notice(saved ? 'Séance Winter Soldier enregistrée.' : 'Programme en mémoire uniquement. Exporte une sauvegarde.');
}
const act = {
  winterAll() {
    if (S.cur || storageBlocked) return notice('Termine la séance ou règle le problème de stockage avant de changer de programme.');
    if (!confirm('Activer les cinq séances Winter Soldier et mettre le samedi et le dimanche au repos ? Les modèles actuels seront remplacés ; historique et mesures conservés.')) return;
    const next = SprogData.validate({...S,program:WINTER_PROGRAM,schedule:WINTER_SCHEDULE,winter:true,fullbody:false,lifetime:true,toji:false},DEFAULT_PROGRAM);
    Object.assign(S,next); syncRest(); V.day = today(); V.tab = 'home';
    const saved = save(); render(); notice(saved ? 'Programme Winter Soldier activé.' : 'Programme en mémoire uniquement. Exporte une sauvegarde.');
  },
  winterMonday() { applyWinterDay(0); },
  winterTuesday() { applyWinterDay(1); },
  winterWednesday() { applyWinterDay(2); },
  winterThursday() { applyWinterDay(3); },
  winterFriday() { applyWinterDay(4); },
  fullbody() {
    if (S.cur || storageBlocked) return notice('Termine la séance ou règle le problème de stockage avant de changer de programme.');
    if (!confirm('Activer le Full Body sur deux jours et remplacer tes modèles et ton planning ? Historique et mesures conservés.')) return;
    S.program = SprogData.validateProgram(FULLBODY_PROGRAM);
    S.schedule = [...FULLBODY_SCHEDULE];
    S.fullbody = true; S.lifetime = true; S.toji = false; S.winter = false;
    syncRest(); V.day = today(); V.tab = 'home';
    const saved = save(); render(); notice(saved ? 'Full Body activé.' : 'Programme en mémoire uniquement. Exporte une sauvegarde.');
  },
  lifetime() {
    if (S.cur || storageBlocked) return notice('Termine la séance ou règle le problème de stockage avant de changer de programme.');
    if (!confirm('Activer le programme permanent et remplacer tes modèles et ton planning ? Historique et mesures conservés.')) return;
    S.program = SprogData.validateProgram(LIFETIME_PROGRAM);
    S.schedule = [...LIFETIME_SCHEDULE];
    S.lifetime = true; S.toji = false; S.fullbody = false; S.winter = false;
    syncRest(); V.day = today(); V.tab = 'home';
    const saved = save(); render(); notice(saved ? 'Programme permanent activé.' : 'Programme en mémoire uniquement. Exporte une sauvegarde.');
  },
  toji() {
    if (S.cur || storageBlocked) return notice('Termine la séance ou règle le problème de stockage avant de changer de programme.');
    if (!confirm('Activer le cycle Toji et remplacer tes modèles et ton planning ? Ton historique et tes mesures seront conservés.')) return;
    S.program = SprogData.validateProgram(TOJI_PROGRAM);
    S.schedule = [...TOJI_SCHEDULE];
    S.toji = true; S.lifetime = false; S.fullbody = false; S.winter = false;
    syncRest();
    V.day = new Date() < TOJI_START ? 0 : today();
    save(); render();
  },
  day(v) { if (Number.isInteger(+v) && +v >= 0 && +v < 7) { V.day = +v; render(); } },
  start(v) {
    if (!Number.isInteger(+v) || +v < 1 || +v > PROGRAM.length) return notice('Séance inconnue.');
    if (S.cur && S.cur.n !== +v && !confirm('Une séance est déjà en cours. La remplacer par la séance ' + v + ' ?')) return;
    if (storageBlocked) return notice('Restaure ou réinitialise les données dans Réglages avant de commencer.');
    if (!S.cur || S.cur.n !== +v) { clearRest(); S.cur = { n: +v, i: 0, sets: {}, t0: Date.now(), restUntil: 0, restMax: 1 }; } V.tab = 'seance'; save(); render(); },
  quit() { V.tab = 'home'; render(); },
  drop() { if (confirm('Abandonner la séance en cours ?')) { clearRest(); S.cur = null; V.tab = 'home'; save(); render(); } },
  valid() {
    const c = S.cur; if (!c) return;
    const x = c.sets[c.i].find(y => !y.ok); if (!x) return;
    try {
      const reps = SprogData.parseNumber(x.reps, 1, 1000, true);
      const kg = SprogData.parseNumber(x.kg, 0, 2000, false, true);
      Object.assign(x, {kg, reps, ok:true});
    } catch (error) { return notice(error.message); }
    rest = restMax = PROGRAM[c.n - 1].ex[c.i][3];
    c.restUntil = Date.now() + rest * 1000; c.restMax = restMax;
    const saved = save(); render(); notice(saved ? 'Série enregistrée.' : 'Série en mémoire uniquement. Exporte une sauvegarde.');
  },
  next() {
    const c = S.cur; if (!c) return;
    const P = PROGRAM[c.n - 1];
    if ((c.sets[c.i] || []).some(s => !s.ok) && !confirm('Continuer sans enregistrer les séries non validées ?')) return;
    clearRest();
    if (c.i < P.ex.length - 1) { c.i++; save(); return render(); }
    if (!Object.values(c.sets).some(rows => rows.some(s => s.ok))) return notice('Valide au moins une série ou abandonne cette séance.');
    const d = new Date().toISOString();
    P.ex.forEach((e, i) => { const ss = (c.sets[i] || []).filter(s => s.ok); if (ss.length) (S.logs[e[0]] = S.logs[e[0]] || []).push({ d, w: week(), sets: ss.map(s => ({ kg: s.kg, reps: s.reps })) }); });
    S.done.push({ w: week(), n: c.n, name:P.name, d }); S.cur = null; V.tab = 'home'; save(); render();
  },
  body() {
    const w = week(); let entry;
    try {
      entry = {w, kg:SprogData.parseNumber($('#b-kg').value, 1, 500, false, true),
        cm:SprogData.parseNumber($('#b-cm').value, 1, 300, false, true),
        en:SprogData.parseNumber($('#b-en').value, 1, 5, true, true)};
    } catch (error) { return notice(error.message); }
    if (!entry.kg && !entry.cm && !entry.en) return notice('Renseigne au moins une mesure.');
    S.body = S.body.filter(b => b.w !== w); S.body.push(entry); const saved = save(); render();
    notice(saved ? 'Mesures enregistrées.' : 'Mesures en mémoire uniquement.');
  }
};

function complement() {
  if (winterComplete()) return '<h1>Travail complémentaire</h1><section class="card"><h2>Winter Soldier</h2><p>Aucun travail complémentaire obligatoire. Le samedi et le dimanche sont des jours de repos complet.</p><p>Les cinq séances incluent déjà la force, le cardio, la mobilité, le gainage et l’explosivité. Reprise progressive : commence en bas des fourchettes et allège si la fatigue persiste.</p></section>';
  if (S.fullbody || !S.lifetime) return `<h1>Travail complémentaire</h1><p class="mut">${S.fullbody?'Accessoires du Full Body.':'Accessoires du nouveau Full Body, à activer dans Programme.'} À réaliser après la séance ou à domicile selon le matériel et la récupération. Deux séries par exercice ; alterne les accessoires d’une semaine à l’autre si nécessaire. Pas besoin d’ajouter des déplacements à la salle.</p>
  ${FULLBODY_COMPLEMENTARY.map((d,i)=>`<section class="card"><h2>${esc(d.day)}${S.fullbody? ' · '+esc(['Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi','Dimanche'][MAP.indexOf(i+1)] || 'Jour libre'):''}</h2><ul>${d.ex.map(e=>`<li><div><b>${esc(e[0])}</b><p class="small mut">${esc(e[2])}</p></div><span class="mut">${esc(e[1])}</span></li>`).join('')}</ul></section>`).join('')}
  <section class="card"><h2>Les autres jours</h2><p>Repos musculaire, marche ou vélo modéré. Commence par 10–15 min selon ta condition, puis augmente progressivement. Mobilité douce 5–10 min : chevilles, hanches, rachis thoracique, épaules et poignets.</p></section>
  <section class="card"><h2>Règles pour durer</h2><p>Reprise : 2 séries par exercice, RIR 3. Progression : 1–3 répétitions en réserve ; augmente la charge lorsque toutes les séries atteignent le haut de la fourchette avec une bonne technique. Garde des jours de récupération entre les deux séances.</p><p>Repos : 2–3 min sur les mouvements polyarticulaires, 1–2 min en isolation. Allège les séries en cas de fatigue persistante ; ne force pas sur une douleur articulaire, notamment aux genoux.</p></section>`;
  return `<h1>Travail complémentaire</h1><p class="mut">À faire après la séance ou séparément, selon ta récupération. Ces blocs sont facultatifs si la fatigue est élevée.</p>
  ${COMPLEMENTARY.map((d,i)=>`<section class="card"><h2>${esc(d.day)}${i===today()?' · Aujourd’hui':''}</h2>${d.ex.length?'<ul>'+d.ex.map(e=>`<li><div><b>${esc(e[0])}</b><p class="small mut">${esc(e[2])}</p></div><span class="mut">${esc(e[1])}</span></li>`).join('')+'</ul>':'<p>Repos musculaire.</p>'}<p><b>Cardio :</b> ${esc(d.cardio)}</p></section>`).join('')}
  <section class="card"><h2>Mobilité quotidienne · 5–10 min</h2><p>Chevilles, hanches, rachis thoracique, épaules et poignets : mouvements lents et confortables.</p><p>Commence le cardio par 10–15 min si nécessaire et augmente progressivement. Intensité modérée : tu peux encore parler.</p></section>
  <section class="card"><h2>Règles pour durer</h2><p>Reprise : 2 séries par exercice, RIR 3. Progression : RIR 2 sur les polyarticulaires, 1–2 sur l’isolation ; monte la charge seulement lorsque toutes les séries atteignent le haut de la fourchette avec une technique propre.</p><p>Repos : 3–4 min lourd, 2–3 min polyarticulaire, 1–2 min isolation, 45–90 s petits muscles. Maintien : −25 à −40 % des séries selon fatigue. Deload : 5–7 jours, moitié des séries, charge allégée, RIR 4–5.</p><p>Dors idéalement 7–9 h. Ne force pas sur une douleur persistante, notamment aux genoux ; demande un avis professionnel si nécessaire. Pour le cou, évite les charges importantes et les ponts cervicaux.</p></section>`;
}
const views = { home, seance, prog, suivi, settings, history, editor, complement };
function render() {
  document.body?.setAttribute('data-theme', S.theme);
  $('#app').innerHTML = views[V.tab]();
  document.querySelectorAll('nav button').forEach(b => {
    b.classList.toggle('on', b.dataset.t === V.tab);
    if (b.dataset.t === V.tab) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
  });
  const heading = $('#app h1');
  if (heading) { heading.tabIndex = -1; heading.focus({preventScroll:true}); }
}
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b) act[b.dataset.a]?.(b.dataset.v); });
document.addEventListener('input', e => { const t = e.target; if (t.dataset.f && S.cur) { S.cur.sets[S.cur.i][t.dataset.k][t.dataset.f] = t.value.slice(0, 32); save(); } });
document.addEventListener('change', e => { if (V.tab === 'prog' && e.target.matches('select')) { V.ex = e.target.value; render(); } });
document.querySelectorAll('nav button').forEach(b => b.onclick = () => { if (!leaveEditor()) return; V.tab = b.dataset.t; render(); });
function tick() {
  const previous = rest; rest = SprogData.remaining(S.cur?.restUntil || 0);
  if (previous > 0 && !rest) { if (typeof navigator.vibrate === 'function') { try { navigator.vibrate(400); } catch {} } notice('Repos terminé.'); }
  if (V.tab === 'seance' && S.cur) {
    $('#clk').textContent = clock(Math.max(0, Math.floor((Date.now() - S.cur.t0) / 1000)));
    $('#rest').textContent = clock(S.cur.restUntil ? rest : PROGRAM[S.cur.n - 1].ex[S.cur.i][3]);
    $('#restbar').style.width = Math.min(100, rest / restMax * 100) + '%';
  }
}
setInterval(tick, 1000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) tick(); });

async function download(filename, content, type = 'application/json') {
  if (window.NativeBridge?.isNative) { await window.NativeBridge.exportFile(content); return; }
  const url = URL.createObjectURL(new Blob([content], {type}));
  const a = document.createElement('a'); a.href = url; a.download = filename;
  document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 30000);
}
function settings() {
  return '<h1>Réglages</h1><section class="card form"><h2>Mon application</h2><button class="cta" data-a="editProgram">Personnaliser le programme</button><button class="ghost" data-a="theme">Changer le thème clair / sombre</button></section><section class="card"><h2>Installation</h2><p>' + (window.NativeBridge?.isNative ? 'Version Android déjà installée. Les données sont propres à cette application ; utilise export/import pour les transférer. ' : '') + 'Android : utilise le menu du navigateur puis « Installer l’application ». Sur iPhone : ouvre Sprog dans Safari, puis Partager → Sur l’écran d’accueil.</p><button class="cta" data-a="install"' + (installPrompt ? '' : ' disabled') + '>Installer Sprog</button><p class="small mut">Le mode hors ligne devient disponible après le premier chargement complet en ligne. Le repos reprend à la bonne heure après une veille ; aucune alarme n’est garantie lorsque l’application est fermée.</p></section>' +
    '<section class="card form"><h2>Mes données</h2><p>Les séances et mesures restent dans ce navigateur. Une suppression des données du site ou un changement de téléphone peut les effacer. Exporte régulièrement une copie.</p><button class="cta" data-a="export">Exporter une sauvegarde</button><label>Restaurer une sauvegarde JSON (5 Mo maximum)<input id="import-file" type="file" accept=".json,application/json"></label><button class="ghost" data-a="raw">Exporter les données brutes sauvegardées</button><button class="ghost" data-a="recover">Restaurer la copie avant import</button><button class="ghost danger" data-a="reset">Effacer toutes mes données</button></section>' +
    '<section class="card"><h2>Confidentialité</h2><p>Aucun compte, publicité, outil d’analyse ou envoi de tes mesures à un serveur n’est intégré. Les données locales et les exports ne sont pas chiffrés par Sprog : protège ton appareil et tes fichiers. L’hébergeur reçoit les requêtes nécessaires au chargement du site.</p><p><a href="privacy.html">Lire les informations de confidentialité</a></p></section>' +
    '<section class="card"><h2>Aide</h2><p>Une charge vide correspond à 0 kg (poids du corps). Seules les séries validées sont ajoutées à l’historique. « Quitter » garde la séance en cours ; « Abandonner » la supprime.</p><p><a href="https://github.com/Agassin/Sprog/issues" target="_blank" rel="noopener noreferrer">Signaler un problème</a> — n’inclus pas de données personnelles dans un signalement public.</p><p class="small mut">Sprog 3.0 · stockage local · programme personnalisable</p></section>';
}
function history() {
  const sessions = [...S.done].reverse().slice(0, historyLimit);
  return '<h1>Historique</h1>' + (sessions.length ? sessions.map(d => {
    const entries = Object.entries(S.logs).flatMap(([name, logs]) => logs.filter(l => l.d === d.d).map(l =>
      '<li><span>' + esc(name) + '</span><span>' + l.sets.map(s => esc(kgTxt(s.kg) + s.reps + ' ' + exerciseUnit(name))).join(' · ') + '</span></li>')).join('');
    return '<details class="card"><summary>' + esc(new Date(d.d).toLocaleDateString('fr-FR')) + ' · ' + esc(d.name || DEFAULT_PROGRAM[d.n - 1].name) + ' · S' + d.w + '</summary><ul>' + entries + '</ul><button class="ghost danger" data-a="deleteSession" data-v="' + esc(d.d) + '">Supprimer cette séance</button></details>';
  }).join('') : '<p class="mut">Aucune séance terminée pour le moment.</p>') + (S.done.length > historyLimit ? '<button class="cta" data-a="moreHistory">Afficher 20 séances supplémentaires</button>' : '') + '<button class="ghost" data-a="backProgress">Retour à la progression</button>';
}
Object.assign(act, {
  previous() { if (S.cur?.i > 0) { clearRest(); S.cur.i--; save(); render(); } },
  undo() {
    if (!S.cur) return;
    const rows = S.cur.sets[S.cur.i], index = rows.map(s => s.ok).lastIndexOf(true);
    if (index >= 0) { rows[index].ok = false; clearRest(); save(); render(); notice('Série modifiable.'); }
  },
  skipRest() { clearRest(); save(); render(); },
  history() { historyLimit = 20; V.tab = 'history'; render(); },
  backProgress() { V.tab = 'prog'; render(); },
  async export() {
    try { await download('sprog-' + new Date().toISOString().slice(0, 10) + '.json', JSON.stringify({app:'Sprog', version:3, exportedAt:new Date().toISOString(), data:S}, null, 2));
    notice('Export préparé. Conserve le fichier dans un endroit privé.'); } catch { notice('Export impossible ou partage annulé. Réessaie sans fermer l’application.'); }
  },
  async raw() {
    try {
      const raw = storage.getItem(KEY); if (raw === null) return notice('Aucune donnée sauvegardée.');
      await download('sprog-donnees-brutes.json', raw); notice('Export brut préparé.');
    } catch { notice('Le navigateur refuse l’accès au stockage.'); }
  },
  recover() {
    try {
      const raw = storage.getItem(KEY + '-avant-import');
      if (!raw) return notice('Aucune copie avant import disponible.');
      const next = SprogData.validate(JSON.parse(raw), DEFAULT_PROGRAM);
      if (!confirm('Remplacer les données actuelles par la copie avant import ? Exporte d’abord les données actuelles si nécessaire.')) return;
      storage.setItem(KEY, JSON.stringify(next));
      Object.assign(S, next); storageBlocked = false; syncRest(); render(); $('#storage-warning').hidden = true;
      notice('Copie restaurée.');
    } catch { notice('Copie illisible ou stockage indisponible. Aucune donnée remplacée.'); }
  },
  async reset() {
    if (!confirm('Effacer toutes les séances, mesures et copies locales de Sprog ? Cette action est irréversible. Exporte une sauvegarde avant de continuer.')) return;
    const next = SprogData.fresh();
    try {
      if (window.NativeBridge?.isNative) await window.NativeBridge.clearExports();
      storage.removeItem(KEY + '-avant-import'); storage.removeItem(KEY + '-corrompu');
      storage.setItem(KEY, JSON.stringify(next));
    } catch { return notice('Effacement incomplet : utilise les réglages de ton navigateur pour supprimer les données du site.'); }
    Object.assign(S, next); storageBlocked = false; syncRest(); $('#storage-warning').hidden = true; render(); notice('Données effacées.');
  },
  async install() {
    if (!installPrompt) return;
    await installPrompt.prompt(); await installPrompt.userChoice; installPrompt = null; render();
  },
  update() {
    if (S.cur) return notice('Termine ou abandonne la séance avant la mise à jour.');
    if (!save()) return;
    if (waitingWorker) { updating = true; waitingWorker.postMessage({type:'SKIP_WAITING'}); }
  }
});
function syncRest() { PROGRAM = S.program || DEFAULT_PROGRAM; MAP.splice(0, 7, ...S.schedule); rest = SprogData.remaining(S.cur?.restUntil || 0); restMax = S.cur?.restMax || 1; }
async function importFile(file) {
  if (!file) return;
  try {
    if (file.size > 5 * 1024 * 1024) throw new Error('Fichier trop volumineux (maximum 5 Mo).');
    const parsed = JSON.parse(await file.text());
    if (parsed.app !== undefined && (parsed.app !== 'Sprog' || ![2,3].includes(parsed.version))) throw new Error('Format de sauvegarde non pris en charge.');
    const next = SprogData.validate(parsed.app === 'Sprog' ? parsed.data : parsed, DEFAULT_PROGRAM);
    if (!confirm('Remplacer toutes les données par cette sauvegarde ? Les données actuellement enregistrées seront conservées dans une copie avant import.')) return;
    const previous = storage.getItem(KEY);
    if (previous !== null) storage.setItem(KEY + '-avant-import', previous);
    storage.setItem(KEY, JSON.stringify(next));
    Object.assign(S, next); storageBlocked = false; syncRest(); $('#storage-warning').hidden = true; render(); notice('Sauvegarde restaurée.');
  } catch (error) { notice('Import refusé : ' + error.message); }
}
document.addEventListener('change', e => { if (e.target.id === 'import-file') { importFile(e.target.files[0]); e.target.value = ''; } });
let installPrompt = null, waitingWorker = null, updating = false;
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); installPrompt = e; if (V.tab === 'settings') render(); });
window.addEventListener('appinstalled', () => { installPrompt = null; notice('Sprog est installé.'); });
function networkStatus() { $('#network').hidden = navigator.onLine; }
window.addEventListener('online', networkStatus); window.addEventListener('offline', networkStatus); networkStatus();
if ('serviceWorker' in navigator && !window.NativeBridge?.isNative) {
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (updating) location.reload(); });
  navigator.serviceWorker.register('sw.js').then(registration => {
    function offer() { if (registration.waiting && navigator.serviceWorker.controller) { waitingWorker = registration.waiting; $('#update-banner').hidden = false; } }
    offer();
    registration.addEventListener('updatefound', () => {
      const worker = registration.installing;
      worker?.addEventListener('statechange', () => { if (worker.state === 'installed') offer(); });
    });
  }).catch(() => notice('Le mode hors ligne n’a pas pu être activé. Réessaie en ligne sur une connexion HTTPS.'));
}
window.addEventListener('storage', e => {
  if (e.key === KEY) { storageBlocked = true; storageWarning('Les données ont changé dans une autre fenêtre. Exporte tes changements si nécessaire, puis recharge pour éviter de les écraser.'); }
});
let programDraft = null, editorSession = 0, editorDirty = false;
function leaveEditor() {
  if (V.tab === 'editor' && editorDirty && !confirm('Quitter sans enregistrer les modifications du programme ?')) return false;
  editorDirty = false; return true;
}
function editor() {
  const p = programDraft.program[editorSession];
  const days = ['Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi','Dimanche'];
  return `<h1>Mon programme</h1><p class="mut">Personnalise tes modèles de séance et choisis tes jours. Renommer un exercice crée une nouvelle courbe ; son ancien historique reste accessible.</p>
<section class="card form"><h2>Planning</h2>${days.map((day,i) => `<label>${day}<select data-schedule="${i}">${Array.from({length:programDraft.program.length+1},(_,n)=>n).map(n => `<option value="${n}" ${programDraft.schedule[i] === n ? 'selected' : ''}>${n ? 'Séance '+n : 'Repos'}</option>`).join('')}</select></label>`).join('')}</section>
<label class="form">Séance à modifier<select id="editor-session">${programDraft.program.map((p,i) => `<option value="${i}" ${i === editorSession ? 'selected' : ''}>${i+1} · ${esc(p.name)}</option>`).join('')}</select></label>
<section class="card form"><label>Nom de la séance<input data-edit="name" maxlength="120" value="${esc(p.name)}"></label><label>Durée indicative<input data-edit="dur" maxlength="40" value="${esc(p.dur)}"></label></section>
${p.ex.map((e,i) => `<section class="card form"><h2>Exercice ${i+1}</h2><label>Nom<input data-ex="${i}" data-col="0" maxlength="120" value="${esc(e[0])}"></label><label>Séries (1–10)<input data-ex="${i}" data-col="1" inputmode="numeric" value="${esc(e[1])}"></label><label>Répétitions (ex. 8–12)<input data-ex="${i}" data-col="2" maxlength="30" value="${esc(e[2])}"></label><label>Repos en secondes<input data-ex="${i}" data-col="3" inputmode="numeric" value="${esc(e[3])}"></label><div class="top"><button class="ghost" data-a="moveExercise" data-v="${i}" ${i ? '' : 'disabled'}>Monter</button><button class="ghost danger" data-a="removeExercise" data-v="${i}" ${p.ex.length > 1 ? '' : 'disabled'}>Supprimer</button></div></section>`).join('')}
<button class="ghost" data-a="addExercise" ${p.ex.length >= 30 ? 'disabled' : ''}>Ajouter un exercice</button><button class="cta" data-a="saveProgram">Enregistrer le programme</button><button class="ghost" data-a="cancelEditor">Annuler</button><button class="ghost danger" data-a="defaultProgram">Revenir au programme initial</button>`;
}
Object.assign(act, {
  editProgram() {
    if (S.cur) return notice('Termine ou abandonne la séance en cours avant de modifier le programme.');
    if (storageBlocked) return notice('Restaure tes données dans Réglages avant de modifier le programme.');
    programDraft = {program:JSON.parse(JSON.stringify(PROGRAM)), schedule:[...MAP]};
    editorSession = 0; editorDirty = false; V.tab = 'editor'; render();
  },
  saveProgram() {
    if (S.cur || storageBlocked) return notice('Termine la séance ou règle le problème de stockage avant de modifier le programme.');
    try {
      const next = SprogData.validate({...S, program:programDraft.program, schedule:programDraft.schedule}, DEFAULT_PROGRAM);
      Object.assign(S,next); syncRest(); editorDirty = false; V.tab = 'home';
      const saved = save(); render(); notice(saved ? 'Programme enregistré.' : 'Programme en mémoire uniquement. Exporte une sauvegarde.');
    } catch(error) { notice(error.message); }
  },
  addExercise() { const ex = programDraft.program[editorSession].ex; if (ex.length < 30) { ex.push(['Nouvel exercice',3,'8–12',90]); editorDirty = true; render(); } },
  removeExercise(v) { const ex = programDraft.program[editorSession].ex; if (ex.length > 1 && confirm('Supprimer cet exercice du programme ? Son historique sera conservé.')) { ex.splice(+v,1); editorDirty = true; render(); } },
  moveExercise(v) { const i = +v, ex = programDraft.program[editorSession].ex; if (i > 0) { [ex[i-1],ex[i]]=[ex[i],ex[i-1]]; editorDirty = true; render(); } },
  cancelEditor() { if (leaveEditor()) {V.tab = 'settings';render();} },
  defaultProgram() { if (confirm('Remplacer le brouillon par le programme et le planning initiaux ?')) {programDraft={program:JSON.parse(JSON.stringify(winterComplete() ? WINTER_PROGRAM : S.fullbody ? FULLBODY_PROGRAM : S.lifetime ? LIFETIME_PROGRAM : S.toji ? TOJI_PROGRAM : DEFAULT_PROGRAM)),schedule:winterComplete() ? [...WINTER_SCHEDULE] : S.fullbody ? [...FULLBODY_SCHEDULE] : S.lifetime ? [...LIFETIME_SCHEDULE] : S.toji ? [...TOJI_SCHEDULE] : [1,2,3,0,4,5,0]};editorDirty=true;render();} },
  theme() { S.theme = S.theme === 'dark' ? 'light' : 'dark'; save(); render(); },
  moreHistory() {historyLimit += 20; render();},
  deleteSession(d) {
    if (!confirm('Supprimer cette séance et ses séries de l’historique ?')) return;
    S.done = S.done.filter(x => x.d !== d);
    for (const name of Object.keys(S.logs)) {S.logs[name] = S.logs[name].filter(x => x.d !== d);if (!S.logs[name].length) delete S.logs[name];}
    save(); render();
  }
});
document.addEventListener('input', e => {
  if (V.tab !== 'editor' || !programDraft) return;
  const t = e.target, p = programDraft.program[editorSession];
  if (t.dataset.edit) {p[t.dataset.edit]=t.value;editorDirty=true;}
  if (t.dataset.ex !== undefined) { const col = +t.dataset.col; p.ex[+t.dataset.ex][col] = [1,3].includes(col) ? Number(t.value) : t.value;editorDirty=true; }
});
document.addEventListener('change', e => {
  if (V.tab !== 'editor' || !programDraft) return;
  if (e.target.id === 'editor-session') {editorSession=+e.target.value;render();}
  if (e.target.dataset.schedule !== undefined) {programDraft.schedule[+e.target.dataset.schedule]=+e.target.value;editorDirty=true;}
});
window.addEventListener('beforeunload', e => {if (editorDirty) {e.preventDefault();e.returnValue='';}});

window.addEventListener('sprog-back', () => { if (!leaveEditor()) return; if (V.tab !== 'home') {V.tab='home';render();} else window.NativeBridge?.minimize(); });
let historyLimit = 20;
render();
if (storageBlocked) storageWarning('Données illisibles ou stockage indisponible. Les données originales sont préservées. Ouvre Réglages pour exporter les données brutes ou restaurer une sauvegarde.');
