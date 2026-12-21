/* ═══════════════════════════════════════════════════════════════
   GTA VI PLATINO TRACKER — CORE ENGINE (v7)
   - 55 Trofei ufficiali in italiano divisi per Cap 1-5, Post-Game & Extra
   - Spunta verde SEMPRE VISIBILE (nessun trofeo nascosto!)
   - Contatori/slider modificabili 1, 2, 3, 4, 5...
   - Integrato 1:1 con Mappa Ultra-HD OpenLayers (6.221 punti + 2.870 foto!)
   - 18 Set Carte Collezionabili con coordinate esatte casa per casa + foto reali!
═══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  const STORAGE_KEY = 'gta6_platino_state_v1';
  const TROPHIES = window.GTA6_TROPHIES || [];
  const CHECKLIST_100 = window.GTA6_CHECKLIST_100 || [];

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const s = JSON.parse(raw);
        return {
          done: s.done || {},
          prog: s.prog || {},
          sub: s.sub || {},
          notes: s.notes || {},
          cards: s.cards || {},
          mapFound: s.mapFound || {},
          chk100: s.chk100 || {}
        };
      }
    } catch (e) {}
    return { done: {}, prog: {}, sub: {}, notes: {}, cards: {}, mapFound: {}, chk100: {} };
  }

  let state = loadState();
  window.GTA6_STATE = state;

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
  }
  window.GTA6_SAVE_STATE = saveState;

  let currentChapter = 'all';
  let currentSearch = '';
  let openCardSets = new Set(['card-backyard-wrestling']);
  let activeModalTrophyId = null;
  let hdCardSets = []; // 18 set reali estratti da leonida-hd-data.json!

  const CHAPTER_INFO = {
    all:   { title: 'Tutti i 55 Trofei in Ordine Cronologico', desc: '1 Platino • 2 Oro • 6 Argento • 46 Bronzo — Nessun trofeo nascosto quando spuntato!' },
    '1':   { title: 'Capitolo 1 — Leonida Keys & Mariana County', desc: 'Primi trofei di storia + attività ed Easter Egg accessibili già dal Cap. 1.' },
    '2':   { title: 'Capitolo 2 — Kelly County & Lummox County', desc: 'Sblocchi il gioco in coppia, le cacce di Bret Vogel e le missioni di Billy.' },
    '3':   { title: 'Capitolo 3 — Vice City: L’Ascesa Criminale', desc: 'Garage, Scooter Bros, Snap Gun, Key Cloner, Randy, Andy, Tyrone e Il colpo del cartello.' },
    '4':   { title: 'Capitolo 4 — Ocean Beach & I Grandi Colpi', desc: 'Ultima chiamata al VCIA, Portavalori e gli 8 Caveau Bancari (Argento).' },
    '5':   { title: 'Capitolo 5 — Il Gran Finale della Storia', desc: 'Operazione Savage Glory e la missione conclusiva della storia (Oro).' },
    post:  { title: 'Post-Game — Free-Roam, 100% & Platino', desc: 'Esplorazione totale, Collezionabili, Poligoni, Droni, Acrobazie, Una lunga strada e Platino!' },
    extra: { title: '⭐ Extra — Fattibili in Qualsiasi Capitolo', desc: 'Tutti i trofei liberi/cumulativi presenti anche nei rispettivi capitoli di sblocco (stato sincronizzato!).' }
  };

  let toastTimer;
  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 2200);
  }

  function updateGlobalStats() {
    let totalDone = 0;
    const tiers = { Platino: [0, 0], Oro: [0, 0], Argento: [0, 0], Bronzo: [0, 0] };
    TROPHIES.forEach(t => {
      tiers[t.tier][1]++;
      if (state.done[t.id]) {
        totalDone++;
        tiers[t.tier][0]++;
      }
    });
    const pct = Math.round((totalDone / TROPHIES.length) * 100);
    document.getElementById('globalCount').textContent = `${totalDone}/${TROPHIES.length}`;
    document.getElementById('globalPct').textContent = `${pct}%`;
    document.getElementById('globalBar').style.width = `${pct}%`;
    document.getElementById('cntPlat').textContent = `🏆 ${tiers.Platino[0]}/${tiers.Platino[1]}`;
    document.getElementById('cntGold').textContent = `🥇 ${tiers.Oro[0]}/${tiers.Oro[1]}`;
    document.getElementById('cntSilv').textContent = `🥈 ${tiers.Argento[0]}/${tiers.Argento[1]}`;
    document.getElementById('cntBron').textContent = `🥉 ${tiers.Bronzo[0]}/${tiers.Bronzo[1]}`;
  }

  function checkAutoPlatinum() {
    const othersDone = TROPHIES.filter(t => t.id !== 't55').every(t => state.done[t.id]);
    if (othersDone && !state.done['t55']) {
      state.done['t55'] = true;
      saveState();
      showToast('🏆 PLATINO SBLOCCATO: Il vizio ha un prezzo!');
    }
  }

  function toggleTrophyDone(id) {
    const t = TROPHIES.find(x => x.id === id);
    if (!t) return;
    state.done[id] = !state.done[id];
    if (state.done[id] && t.progress && (state.prog[id] || 0) < t.progress.target) {
      state.prog[id] = t.progress.target;
    }
    saveState();
    checkAutoPlatinum();
    updateGlobalStats();
    renderTrophies();
    if (activeModalTrophyId === id) renderModalContent(t);
    const displayName = t.it || t.en;
    showToast(state.done[id] ? `✅ Completato: ${displayName}` : `↩ Rimesso da fare: ${displayName}`);
  }

  function setTrophyProgress(id, value) {
    const t = TROPHIES.find(x => x.id === id);
    if (!t || !t.progress) return;
    const clamped = Math.max(0, Math.min(t.progress.target, Number(value) || 0));
    state.prog[id] = clamped;
    if (clamped >= t.progress.target) {
      state.done[id] = true;
      checkAutoPlatinum();
    } else if (state.done[id] && clamped < t.progress.target) {
      state.done[id] = false;
    }
    saveState();
    updateGlobalStats();

    const card = document.querySelector(`.trophy-card[data-id="${id}"]`);
    if (card) {
      card.classList.toggle('done', !!state.done[id]);
      const valEl = card.querySelector('.stepper-val');
      if (valEl) valEl.textContent = `${clamped} / ${t.progress.target} ${t.progress.unit}`;
      const sl = card.querySelector('.step-slider');
      if (sl && Number(sl.value) !== clamped) sl.value = clamped;
      const donePill = card.querySelector('.t-done-pill');
      if (state.done[id] && !donePill) {
        card.querySelector('.tc-badges').insertAdjacentHTML('beforeend', '<span class="t-done-pill">✓ FATTO</span>');
      } else if (!state.done[id] && donePill) {
        donePill.remove();
      }
    }
    if (activeModalTrophyId === id) {
      const mVal = document.getElementById('modalProgVal');
      const mSl = document.getElementById('modalProgSlider');
      if (mVal) mVal.textContent = `${clamped} / ${t.progress.target} ${t.progress.unit}`;
      if (mSl && Number(mSl.value) !== clamped) mSl.value = clamped;
      updateModalCheckButton(t);
    }
  }

  const UNLOCK_CH = {
    t39:'1', t40:'1', t41:'1', t42:'1', t43:'2', t44:'1', t45:'1', t46:'1',
    t47:'1', t48:'2', t49:'1', t50:'1', t51:'1', t52:'1', t53:'1'
  };
  function matchesChapter(t, chap) {
    if (chap === 'all') return true;
    if (chap === 'extra') return !!t.isExtra;
    if (chap === 'post') return t.primaryChapter === 'post';
    return t.primaryChapter === chap || UNLOCK_CH[t.id] === chap;
  }

  function updateChapterBadges() {
    document.querySelectorAll('#chapterTabs .chap-pill').forEach(btn => {
      const ch = btn.dataset.chap;
      const cnt = TROPHIES.filter(t => matchesChapter(t, ch)).length;
      const badge = btn.querySelector('.badge');
      if (badge) badge.textContent = cnt;
    });
  }

  function getFilteredTrophies() {
    let list = TROPHIES.filter(t => matchesChapter(t, currentChapter));
    if (currentSearch.trim()) {
      const q = currentSearch.trim().toLowerCase();
      list = list.filter(t =>
        (t.it && t.it.toLowerCase().includes(q)) ||
        t.en.toLowerCase().includes(q) ||
        t.where.toLowerCase().includes(q) ||
        t.shortDesc.toLowerCase().includes(q) ||
        t.howTo.toLowerCase().includes(q) ||
        t.chapterLabel.toLowerCase().includes(q) ||
        t.character.toLowerCase().includes(q)
      );
    }
    return list;
  }

  function renderTrophies() {
    const list = getFilteredTrophies();
    const doneInView = list.filter(t => state.done[t.id]).length;
    const info = CHAPTER_INFO[currentChapter] || CHAPTER_INFO.all;

    document.getElementById('chapterBanner').innerHTML = `
      <div>
        <h2>${info.title}</h2>
        <p>${info.desc}</p>
      </div>
      <div class="cb-right">${doneInView}/${list.length} ✓</div>
    `;

    const container = document.getElementById('trophyList');
    if (!list.length) {
      container.innerHTML = `<div class="info-card"><p>Nessun trofeo trovato per "<strong>${escapeHtml(currentSearch)}</strong>".</p></div>`;
      return;
    }

    container.innerHTML = list.map(t => {
      const isDone = !!state.done[t.id];
      const curVal = state.prog[t.id] || 0;
      const mainTitle = t.it || t.en;
      const extraBadge = t.isExtra ? `<span class="t-extra-tag">⭐ Extra</span>` : '';
      const doneBadge = isDone ? `<span class="t-done-pill">✓ FATTO</span>` : '';

      let stepperHtml = '';
      if (t.progress) {
        const { target, unit, step } = t.progress;
        const mid = Math.round(target / 2);
        stepperHtml = `
          <div class="card-stepper" data-stop="1">
            <div class="stepper-header">
              <span>Avanzamento modificabile</span>
              <span class="stepper-val">${curVal} / ${target} ${escapeHtml(unit)}</span>
            </div>
            <div class="stepper-controls">
              <button class="step-btn" data-action="dec" data-id="${t.id}" aria-label="Diminuisci">−</button>
              <input type="range" class="step-slider" data-id="${t.id}" min="0" max="${target}" step="${step}" value="${curVal}" />
              <button class="step-btn" data-action="inc" data-id="${t.id}" aria-label="Aumenta">+</button>
            </div>
            <div class="step-ticks"><span>0</span><span>${mid}</span><span>${target}</span></div>
          </div>
        `;
      }

      return `
        <article class="trophy-card tier-${t.tier} ${isDone ? 'done' : ''}" data-id="${t.id}">
          <div class="tc-top" data-open="${t.id}">
            <button class="check-btn" data-check="${t.id}" aria-label="Spunta trofeo">✓</button>
            <div class="tc-info">
              <div class="tc-badges">
                <span class="t-num">#${String(t.num).padStart(2, '0')}</span>
                <span class="t-tier ${t.tier}">${t.tier}</span>
                <span class="t-tag">${t.type}</span>
                ${extraBadge}
                ${doneBadge}
              </div>
              <h3 class="tc-title">${escapeHtml(mainTitle)}</h3>
              <p class="tc-desc">${escapeHtml(t.shortDesc)}</p>
              <div class="tc-meta-line">
                <span>📅 ${escapeHtml(t.chapterLabel)}</span>
                <span class="loc">📍 ${escapeHtml(t.where)}</span>
              </div>
            </div>
            <span class="tc-open-ico">›</span>
          </div>
          ${stepperHtml}
        </article>
      `;
    }).join('');
  }

  document.getElementById('trophyList').addEventListener('click', (e) => {
    const chk = e.target.closest('[data-check]');
    if (chk) { e.stopPropagation(); toggleTrophyDone(chk.dataset.check); return; }
    const stepBtn = e.target.closest('.step-btn');
    if (stepBtn) {
      e.stopPropagation();
      const id = stepBtn.dataset.id;
      const t = TROPHIES.find(x => x.id === id);
      if (!t || !t.progress) return;
      const delta = stepBtn.dataset.action === 'inc' ? t.progress.step : -t.progress.step;
      setTrophyProgress(id, (state.prog[id] || 0) + delta);
      return;
    }
    if (e.target.closest('[data-stop]')) return;
    const openEl = e.target.closest('[data-open]');
    if (openEl) openTrophyModal(openEl.dataset.open);
  });

  document.getElementById('trophyList').addEventListener('input', (e) => {
    if (e.target.classList.contains('step-slider')) {
      setTrophyProgress(e.target.dataset.id, e.target.value);
    }
  });

  // ── TROPHY DETAIL MODAL + MINIMAPPA ULTRA-HD OPENLAYERS ──
  function updateModalCheckButton(t) {
    const btn = document.getElementById('modalCheckBtn');
    const lbl = document.getElementById('modalCheckLabel');
    const isDone = !!state.done[t.id];
    btn.classList.toggle('is-done', isDone);
    lbl.textContent = isDone ? 'Completato ✓' : 'Spunta fatto';
  }

  function openTrophyModal(id) {
    const t = TROPHIES.find(x => x.id === id);
    if (!t) return;
    activeModalTrophyId = id;
    renderModalContent(t);
    document.getElementById('trophyModalBackdrop').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => {
      if (window.GTA6_HD_MAP) window.GTA6_HD_MAP.mountTrophyMinimap(t.id);
    });
  }

  function closeTrophyModal() {
    document.getElementById('trophyModalBackdrop').classList.add('hidden');
    document.body.style.overflow = '';
    activeModalTrophyId = null;
  }

  function renderModalContent(t) {
    document.getElementById('modalBadges').innerHTML = `
      <span class="t-num">#${String(t.num).padStart(2, '0')}</span>
      <span class="t-tier ${t.tier}">${t.tier}</span>
      <span class="t-tag">${t.type}</span>
      ${t.isExtra ? '<span class="t-extra-tag">⭐ Anche in Extra</span>' : ''}
    `;
    document.getElementById('modalTitle').textContent = t.it || t.en;
    document.getElementById('modalSubtitle').textContent = t.shortDesc;
    updateModalCheckButton(t);

    document.getElementById('modalMeta').innerHTML = `
      <div class="mm-box"><label>Capitolo / Timing</label><span>${escapeHtml(t.chapterLabel)}</span></div>
      <div class="mm-box"><label>Personaggio</label><span>${escapeHtml(t.character)}</span></div>
      <div class="mm-box full"><label>Dove farlo</label><span>📍 ${escapeHtml(t.where)}</span></div>
    `;

    const progSec = document.getElementById('modalProgressSection');
    if (t.progress) {
      const curVal = state.prog[t.id] || 0;
      const { target, unit, step } = t.progress;
      progSec.classList.remove('hidden');
      progSec.innerHTML = `
        <h4>📊 Modifica Progresso (1, 2, 3…)</h4>
        <div class="stepper-header">
          <span>Trascina o usa − / +</span>
          <span class="stepper-val" id="modalProgVal">${curVal} / ${target} ${escapeHtml(unit)}</span>
        </div>
        <div class="stepper-controls">
          <button class="step-btn" id="modalDecBtn">−</button>
          <input type="range" class="step-slider" id="modalProgSlider" min="0" max="${target}" step="${step}" value="${curVal}" />
          <button class="step-btn" id="modalIncBtn">+</button>
        </div>
      `;
      document.getElementById('modalDecBtn').onclick = () => setTrophyProgress(t.id, (state.prog[t.id] || 0) - step);
      document.getElementById('modalIncBtn').onclick = () => setTrophyProgress(t.id, (state.prog[t.id] || 0) + step);
      document.getElementById('modalProgSlider').oninput = (ev) => setTrophyProgress(t.id, ev.target.value);
    } else {
      progSec.classList.add('hidden');
      progSec.innerHTML = '';
    }

    document.getElementById('modalHowTo').textContent = t.howTo;

    const subSec = document.getElementById('modalSubtasksSection');
    const subList = document.getElementById('modalSubtasksList');
    if (t.subtasks && t.subtasks.length) {
      subSec.classList.remove('hidden');
      const checkedMap = state.sub[t.id] || {};
      subList.innerHTML = t.subtasks.map((st, idx) => {
        const isC = !!checkedMap[idx];
        return `
          <div class="subtask-row ${isC ? 'done' : ''}" data-subidx="${idx}">
            <span class="mini-chk">✓</span>
            <span>${escapeHtml(st)}</span>
          </div>
        `;
      }).join('');
      subList.querySelectorAll('.subtask-row').forEach(row => {
        row.onclick = () => {
          const i = Number(row.dataset.subidx);
          if (!state.sub[t.id]) state.sub[t.id] = {};
          state.sub[t.id][i] = !state.sub[t.id][i];
          const doneCount = Object.values(state.sub[t.id]).filter(Boolean).length;
          if (t.progress && t.subtasks.length === t.progress.target) {
            setTrophyProgress(t.id, doneCount);
          } else {
            saveState();
          }
          renderModalContent(t);
        };
      });
    } else {
      subSec.classList.add('hidden');
      subList.innerHTML = '';
    }

    const notesEl = document.getElementById('modalNotes');
    notesEl.value = state.notes[t.id] || '';
    notesEl.oninput = () => { state.notes[t.id] = notesEl.value; saveState(); };

    document.getElementById('modalOpenFullMapBtn').onclick = () => {
      closeTrophyModal();
      switchView('map');
      if (window.GTA6_HD_MAP) window.GTA6_HD_MAP.flyToTrophy(t.id);
    };
  }

  // ── 18 SET DI CARTE COLLEZIONABILI (SINCRONIZZATI 1:1 CON LA MAPPA HD E LE FOTO!) ──
  function ensureHdCardSetsLoaded() {
    if (hdCardSets.length) return Promise.resolve(hdCardSets);
    if (!window.GTA6_HD_MAP) return Promise.resolve([]);
    return window.GTA6_HD_MAP.loadData().then(d => {
      const cardCats = d.cats.filter(c => c.g === 'cards');
      hdCardSets = cardCats.map(c => {
        const cards = d.markers.filter(m => m[1] === c._idx);
        return { id: c.id, name: c.n, icon: c.i, color: c.c, cards };
      });
      return hdCardSets;
    });
  }

  function syncCardTrophyProgress() {
    if (!hdCardSets.length) return;
    let setsDone = 0;
    hdCardSets.forEach(s => {
      if (s.cards.length && s.cards.every(c => state.mapFound[c[0]])) setsDone++;
    });
    state.prog['t46'] = Math.min(15, setsDone);
    if (setsDone >= 3) state.done['t46'] = true;
    state.chk100['c_cards'] = Math.min(15, setsDone);
    saveState();
    updateGlobalStats();
  }

  window.GTA6_ON_MARKER_TOGGLE = () => {
    syncCardTrophyProgress();
    if (document.getElementById('view-cards').classList.contains('active')) renderCardsView();
    if (document.getElementById('view-100').classList.contains('active')) renderChecklist100();
  };

  function toggleHdCard(markerId) {
    state.mapFound[markerId] = !state.mapFound[markerId];
    syncCardTrophyProgress();
    if (window.GTA6_HD_MAP) window.GTA6_HD_MAP.refreshMarkers();
    renderCardsView();
    renderChecklist100();
  }

  function renderCardsView() {
    const container = document.getElementById('cardSetsList');
    if (!hdCardSets.length) {
      container.innerHTML = `<div class="info-card"><p>Caricamento dei 18 set di carte con coordinate HD e foto…</p></div>`;
      ensureHdCardSetsLoaded().then(renderCardsView);
      return;
    }

    const q = (document.getElementById('cardSearch').value || '').trim().toLowerCase();
    let totalCards = 0, doneCards = 0, doneSets = 0;

    hdCardSets.forEach(s => {
      totalCards += s.cards.length;
      const d = s.cards.filter(c => state.mapFound[c[0]]).length;
      doneCards += d;
      if (d === s.cards.length && s.cards.length > 0) doneSets++;
    });

    document.getElementById('cardsSetsDone').textContent = `${doneSets}/${hdCardSets.length} Set`;
    document.getElementById('cardsTotalDone').textContent = `${doneCards}/${totalCards} Carte`;

    container.innerHTML = hdCardSets.map(s => {
      const matchedCards = q
        ? s.cards.filter(c => c[4].toLowerCase().includes(q) || c[5].toLowerCase().includes(q) || s.name.toLowerCase().includes(q))
        : s.cards;
      if (q && !matchedCards.length) return '';
      const dCount = s.cards.filter(c => state.mapFound[c[0]]).length;
      const isComplete = dCount === s.cards.length && s.cards.length > 0;
      const isOpen = q ? true : openCardSets.has(s.id);

      const itemsHtml = isOpen ? `
        <div class="card-set-items">
          ${matchedCards.map(c => {
            const cDone = !!state.mapFound[c[0]];
            const hasPh = (c[6] && c[6].length > 0) || !!c[7];
            return `
              <div class="card-item ${cDone ? 'done' : ''}">
                <button class="mini-chk" data-card-chk="${c[0]}">✓</button>
                <div class="ci-body">
                  <strong>${escapeHtml(c[4])} ${hasPh ? '📷' : ''}</strong>
                  <span>${escapeHtml(c[5] || 'Tocca "Casa HD" per vedere posizione esatta e fotografia sulla mappa.')}</span>
                </div>
                <button class="ci-pin-btn" data-card-jump="${c[0]}">📍 Casa HD</button>
              </div>
            `;
          }).join('')}
        </div>
      ` : '';

      return `
        <div class="card-set-box ${isComplete ? 'set-complete' : ''}">
          <div class="card-set-head" data-toggle-set="${s.id}">
            <div class="csh-left">
              ${s.icon ? `<img src="${s.icon}" style="width:24px;height:24px;object-fit:contain;flex:0 0 auto;" alt=""/>` : `<span class="set-dot" style="background:${s.color}"></span>`}
              <div>
                <h3>${escapeHtml(s.name)} ${isComplete ? '✅' : ''}</h3>
                <p>${dCount}/${s.cards.length} carte trovate</p>
              </div>
            </div>
            <div class="csh-right">
              <button class="set-map-btn" data-show-set-map="${s.id}">🗺️ Mappa HD</button>
              <span>${isOpen ? '▾' : '▸'}</span>
            </div>
          </div>
          ${itemsHtml}
        </div>
      `;
    }).join('');
  }

  document.getElementById('cardSetsList').addEventListener('click', (e) => {
    const chk = e.target.closest('[data-card-chk]');
    if (chk) { e.stopPropagation(); toggleHdCard(chk.dataset.cardChk); return; }

    const jumpBtn = e.target.closest('[data-card-jump]');
    if (jumpBtn) {
      e.stopPropagation();
      switchView('map');
      if (window.GTA6_HD_MAP) window.GTA6_HD_MAP.flyToMarker(jumpBtn.dataset.cardJump, 6.4);
      return;
    }

    const setMap = e.target.closest('[data-show-set-map]');
    if (setMap) {
      e.stopPropagation();
      switchView('map');
      if (window.GTA6_HD_MAP) window.GTA6_HD_MAP.selectCardSetOnMap(setMap.dataset.showSetMap);
      return;
    }

    const toggle = e.target.closest('[data-toggle-set]');
    if (toggle) {
      const sid = toggle.dataset.toggleSet;
      if (openCardSets.has(sid)) openCardSets.delete(sid);
      else openCardSets.add(sid);
      renderCardsView();
    }
  });

  // ── CHECKLIST 100% ('Una lunga strada') ──
  function renderChecklist100() {
    const cats = [...new Set(CHECKLIST_100.map(i => i.cat))];
    let completedItems = 0;
    CHECKLIST_100.forEach(i => {
      if ((state.chk100[i.id] || 0) >= i.target) completedItems++;
    });
    const pct = Math.round((completedItems / CHECKLIST_100.length) * 100);
    document.getElementById('chk100Pct').textContent = `${pct}%`;
    document.getElementById('chk100Count').textContent = `${completedItems}/${CHECKLIST_100.length} Voci`;

    const container = document.getElementById('checklist100Container');
    container.innerHTML = cats.map(cat => {
      const items = CHECKLIST_100.filter(i => i.cat === cat);
      return `
        <h3 class="chk-cat-title">${escapeHtml(cat)}</h3>
        ${items.map(i => {
          const val = state.chk100[i.id] || 0;
          const done = val >= i.target;
          return `
            <div class="chk100-item ${done ? 'done' : ''}" data-chk100="${i.id}">
              <div class="stepper-header">
                <span>${done ? '✅ ' : ''}${escapeHtml(i.title)}</span>
                <span class="stepper-val">${val} / ${i.target} ${escapeHtml(i.unit)}</span>
              </div>
              <div class="stepper-controls">
                <button class="step-btn" data-cact="dec" data-cid="${i.id}">−</button>
                <input type="range" class="step-slider chk100-slider" data-cid="${i.id}" min="0" max="${i.target}" step="${i.step}" value="${val}" />
                <button class="step-btn" data-cact="inc" data-cid="${i.id}">+</button>
              </div>
            </div>
          `;
        }).join('')}
      `;
    }).join('');
  }

  function setChecklist100Val(cid, value) {
    const item = CHECKLIST_100.find(x => x.id === cid);
    if (!item) return;
    const clamped = Math.max(0, Math.min(item.target, Number(value) || 0));
    state.chk100[cid] = clamped;
    const completed = CHECKLIST_100.filter(i => (state.chk100[i.id] || 0) >= i.target).length;
    const pct = Math.round((completed / CHECKLIST_100.length) * 100);
    state.prog['t54'] = pct;
    if (pct >= 100) state.done['t54'] = true;
    saveState();
    updateGlobalStats();
    const box = document.querySelector(`.chk100-item[data-chk100="${cid}"]`);
    if (box) {
      box.classList.toggle('done', clamped >= item.target);
      box.querySelector('.stepper-val').textContent = `${clamped} / ${item.target} ${item.unit}`;
      const sl = box.querySelector('.chk100-slider');
      if (sl && Number(sl.value) !== clamped) sl.value = clamped;
    }
    document.getElementById('chk100Pct').textContent = `${pct}%`;
    document.getElementById('chk100Count').textContent = `${completed}/${CHECKLIST_100.length} Voci`;
  }

  document.getElementById('checklist100Container').addEventListener('click', e => {
    const btn = e.target.closest('[data-cact]');
    if (!btn) return;
    const item = CHECKLIST_100.find(x => x.id === btn.dataset.cid);
    if (!item) return;
    setChecklist100Val(item.id, (state.chk100[item.id] || 0) + (btn.dataset.cact === 'inc' ? item.step : -item.step));
  });
  document.getElementById('checklist100Container').addEventListener('input', e => {
    if (e.target.classList.contains('chk100-slider')) {
      setChecklist100Val(e.target.dataset.cid, e.target.value);
    }
  });

  // ── NAVIGATION & CONTROLS ──
  function switchView(viewName) {
    document.body.classList.toggle('map-active', viewName === 'map');
    document.querySelectorAll('.view').forEach(v => v.classList.toggle('active', v.id === `view-${viewName}`));
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.view === viewName));
    if (viewName === 'map') {
      requestAnimationFrame(() => {
        if (window.GTA6_HD_MAP) window.GTA6_HD_MAP.initMain();
      });
    } else if (viewName === 'cards') {
      renderCardsView();
    } else if (viewName === '100') {
      renderChecklist100();
    } else {
      renderTrophies();
    }
  }

  document.querySelectorAll('.nav-btn').forEach(b => { b.onclick = () => switchView(b.dataset.view); });

  document.getElementById('chapterTabs').addEventListener('click', e => {
    const pill = e.target.closest('.chap-pill');
    if (!pill) return;
    currentChapter = pill.dataset.chap;
    document.querySelectorAll('.chap-pill').forEach(p => p.classList.toggle('active', p === pill));
    renderTrophies();
  });

  const searchInput = document.getElementById('trophySearch');
  const clearBtn = document.getElementById('clearSearchBtn');
  searchInput.addEventListener('input', () => {
    currentSearch = searchInput.value;
    clearBtn.classList.toggle('hidden', !currentSearch);
    renderTrophies();
  });
  clearBtn.onclick = () => {
    searchInput.value = ''; currentSearch = '';
    clearBtn.classList.add('hidden');
    renderTrophies();
  };

  document.getElementById('cardSearch').addEventListener('input', renderCardsView);
  document.getElementById('modalCloseBtn').onclick = closeTrophyModal;
  document.getElementById('trophyModalBackdrop').addEventListener('click', e => {
    if (e.target.id === 'trophyModalBackdrop') closeTrophyModal();
  });
  document.getElementById('modalCheckBtn').onclick = () => {
    if (activeModalTrophyId) toggleTrophyDone(activeModalTrophyId);
  };

  // Backup Export / Import / Reset
  document.getElementById('exportBtn').onclick = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `gta6-platino-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    showToast('💾 Backup scaricato!');
  };
  document.getElementById('importInput').onchange = (e) => {
    const f = e.target.files[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = () => {
      try {
        const parsed = JSON.parse(r.result);
        state = {
          done: parsed.done || {}, prog: parsed.prog || {}, sub: parsed.sub || {},
          notes: parsed.notes || {}, cards: parsed.cards || {}, mapFound: parsed.mapFound || {},
          chk100: parsed.chk100 || {}
        };
        window.GTA6_STATE = state;
        saveState();
        updateGlobalStats(); renderTrophies(); renderCardsView(); renderChecklist100();
        if (window.GTA6_HD_MAP) window.GTA6_HD_MAP.refreshMarkers();
        showToast('✅ Backup ripristinato!');
      } catch (err) {
        showToast('❌ File JSON non valido');
      }
    };
    r.readAsText(f);
  };
  document.getElementById('resetAllBtn').onclick = () => {
    if (!confirm('Vuoi davvero azzerare tutti i trofei, le carte, i punti mappa e i progressi salvati?')) return;
    state = { done: {}, prog: {}, sub: {}, notes: {}, cards: {}, mapFound: {}, chk100: {} };
    window.GTA6_STATE = state;
    saveState();
    updateGlobalStats(); renderTrophies(); renderCardsView(); renderChecklist100();
    if (window.GTA6_HD_MAP) window.GTA6_HD_MAP.refreshMarkers();
    showToast('🗑 Progressi azzerati');
  };

  function escapeHtml(s) {
    return String(s || '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }

  // Service Worker v7 (stesso URL ./sw.js così aggiorna subito!)
  if ('serviceWorker' in navigator) {
    let refreshing = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (!refreshing) {
        refreshing = true;
        window.location.reload();
      }
    });
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' })
        .then(reg => reg.update())
        .catch(() => {});
    });
  }

  // Boot!
  updateChapterBadges();
  updateGlobalStats();
  renderTrophies();
  renderChecklist100();
  // Pre-carica i 18 set di carte HD in background per il tab Carte
  ensureHdCardSetsLoaded().then(() => {
    if (document.getElementById('view-cards').classList.contains('active')) renderCardsView();
  });
})();
