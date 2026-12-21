/* ═══════════════════════════════════════════════════════════════
   GTA VI PLATINO TRACKER — CORE ENGINE
   - 55 Trofei cronologici divisi in Cap 1-5, Post-Game & Extra (sincronizzati!)
   - Spunta verde SEMPRE VISIBILE (nessun trofeo nascosto!)
   - Contatori/slider modificabili 1, 2, 3, 4, 5...
   - Minimappa per ogni trofeo + Mappa Interattiva Pinch-to-Zoom con 480 Carte
═══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  const STORAGE_KEY = 'gta6_platino_state_v1';
  const TROPHIES = window.GTA6_TROPHIES || [];
  const CARD_SETS = window.GTA6_CARD_SETS || [];
  const CHECKLIST_100 = window.GTA6_CHECKLIST_100 || [];

  // Stato persistente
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
          chk100: s.chk100 || {}
        };
      }
    } catch (e) {}
    return { done: {}, prog: {}, sub: {}, notes: {}, cards: {}, chk100: {} };
  }

  let state = loadState();
  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
  }

  let currentChapter = 'all';
  let currentSearch = '';
  let currentMapLayer = 'trophies';
  let currentCardSetFilter = 'all';
  let openCardSets = new Set(['backyard_wrestling']);
  let activeModalTrophyId = null;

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

  // ── Toast ──
  let toastTimer;
  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 2200);
  }

  // ── Header Global Stats ──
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

  // Auto-check Platinum when all other 54 are done
  function checkAutoPlatinum() {
    const othersDone = TROPHIES.filter(t => t.id !== 't55').every(t => state.done[t.id]);
    if (othersDone && !state.done['t55']) {
      state.done['t55'] = true;
      saveState();
      showToast('🏆 PLATINO SBLOCCATO: Il vizio ha un prezzo!');
    }
  }

  // Toggle Done (keeps trophy visible with green check!)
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

  // Update Progress Slider / Stepper (1, 2, 3, 4, 5...)
  function setTrophyProgress(id, value) {
    const t = TROPHIES.find(x => x.id === id);
    if (!t || !t.progress) return;
    const clamped = Math.max(0, Math.min(t.progress.target, Number(value) || 0));
    state.prog[id] = clamped;
    // Se raggiunge il target, spunta in verde automaticamente (puoi comunque modificarlo!)
    if (clamped >= t.progress.target) {
      state.done[id] = true;
      checkAutoPlatinum();
    } else if (state.done[id] && clamped < t.progress.target) {
      state.done[id] = false;
    }
    saveState();
    updateGlobalStats();

    // Aggiorna la card corrente senza ricreare lo slider mentre si trascina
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

  // Filter trophies by chapter:
  // - Tutti: all 55 in chronological order
  // - Cap 1..5: primaryChapter === cap OR unlockedFromChapter === cap (so unlockable Extra trophies appear BOTH in their chapter AND in Extra!)
  // - Post-Game: primaryChapter === 'post'
  // - Extra: all isExtra trophies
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
        t.en.toLowerCase().includes(q) ||
        (t.it && t.it.toLowerCase().includes(q)) ||
        t.where.toLowerCase().includes(q) ||
        t.shortDesc.toLowerCase().includes(q) ||
        t.howTo.toLowerCase().includes(q) ||
        t.chapterLabel.toLowerCase().includes(q) ||
        t.character.toLowerCase().includes(q)
      );
    }
    return list;
  }

  // Render Trophy List (ALL visible, never hidden when completed!)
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

  // Event delegation on Trophy List
  document.getElementById('trophyList').addEventListener('click', (e) => {
    const chk = e.target.closest('[data-check]');
    if (chk) {
      e.stopPropagation();
      toggleTrophyDone(chk.dataset.check);
      return;
    }
    const stepBtn = e.target.closest('.step-btn');
    if (stepBtn) {
      e.stopPropagation();
      const id = stepBtn.dataset.id;
      const t = TROPHIES.find(x => x.id === id);
      if (!t || !t.progress) return;
      const cur = state.prog[id] || 0;
      const delta = stepBtn.dataset.action === 'inc' ? t.progress.step : -t.progress.step;
      setTrophyProgress(id, cur + delta);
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

  // ── TROPHY DETAIL MODAL + INTERACTIVE MINIMAP ──
  let miniState = { scale: 2.2, tx: 0, ty: 0, pins: [] };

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
    // Center minimap after layout paint
    requestAnimationFrame(() => initMinimap(t));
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
    const mainTitle = t.it || t.en;
    document.getElementById('modalTitle').textContent = mainTitle;
    document.getElementById('modalSubtitle').textContent = t.shortDesc;
    updateModalCheckButton(t);

    document.getElementById('modalMeta').innerHTML = `
      <div class="mm-box"><label>Capitolo / Timing</label><span>${escapeHtml(t.chapterLabel)}</span></div>
      <div class="mm-box"><label>Personaggio</label><span>${escapeHtml(t.character)}</span></div>
      <div class="mm-box full"><label>Dove farlo</label><span>📍 ${escapeHtml(t.where)}</span></div>
    `;

    // Progress editor inside modal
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

    // Subtasks checklist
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
          // Sincronizza contatore se il numero di subtask corrisponde al target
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

    // Notes
    const notesEl = document.getElementById('modalNotes');
    notesEl.value = state.notes[t.id] || '';
    notesEl.oninput = () => {
      state.notes[t.id] = notesEl.value;
      saveState();
    };

    // Open full map button (apre la mappa ufficiale GTA6Map.io/it o quella offline se attiva)
    document.getElementById('modalOpenFullMapBtn').onclick = () => {
      const p = (t.pins && t.pins[0]) || { x: 65, y: 55 };
      closeTrophyModal();
      switchView('map');
      if (offlineMapMode) {
        setMapLayer(t.id === 't46' ? 'cards' : 'trophies');
        requestAnimationFrame(() => focusMainMapOn(p.x, p.y, 3.0, t.id));
      }
    };
  }

  function initMinimap(t) {
    const box = document.getElementById('minimapBox');
    const stage = document.getElementById('minimapStage');
    const pinsLayer = document.getElementById('minimapPins');
    const legend = document.getElementById('minimapLegend');
    const pins = t.pins || [];

    const stageW = box.clientWidth || 340;
    const stageH = stageW * (2060 / 1600);
    stage.style.width = `${stageW}px`;
    stage.style.height = `${stageH}px`;

    pinsLayer.innerHTML = pins.map((p, idx) => `
      <div class="map-pin pin-pulse" style="left:${p.x}%;top:${p.y}%;background:linear-gradient(135deg,#ff2e97,#ff7b3b);" data-pidx="${idx}">${idx + 1}</div>
    `).join('');

    legend.innerHTML = pins.map((p, idx) => `
      <div class="ml-item" data-focus-mini="${idx}">
        <span class="ml-dot"></span>
        <div><strong>${idx + 1}. ${escapeHtml(p.name)}</strong><br/><span>${escapeHtml(p.info)}</span></div>
      </div>
    `).join('');

    miniState = { scale: pins.length > 3 ? 1.55 : 2.35, tx: 0, ty: 0, stageW, stageH, pins };
    const first = pins[0] || { x: 60, y: 55 };
    centerMinimap(first.x, first.y);

    legend.querySelectorAll('[data-focus-mini]').forEach(el => {
      el.onclick = () => {
        const p = pins[Number(el.dataset.focusMini)];
        if (p) {
          miniState.scale = 2.6;
          centerMinimap(p.x, p.y);
        }
      };
    });
  }

  function centerMinimap(pxPct, pyPct) {
    const box = document.getElementById('minimapBox');
    const bw = box.clientWidth || 340;
    const bh = box.clientHeight || 220;
    const targetX = (pxPct / 100) * miniState.stageW * miniState.scale;
    const targetY = (pyPct / 100) * miniState.stageH * miniState.scale;
    miniState.tx = bw / 2 - targetX;
    miniState.ty = bh / 2 - targetY;
    applyMinimapTransform();
  }

  function applyMinimapTransform() {
    const stage = document.getElementById('minimapStage');
    const box = document.getElementById('minimapBox');
    const bw = box.clientWidth || 340;
    const bh = box.clientHeight || 220;
    const maxW = miniState.stageW * miniState.scale;
    const maxH = miniState.stageH * miniState.scale;
    miniState.tx = Math.min(0, Math.max(bw - maxW, miniState.tx));
    miniState.ty = Math.min(0, Math.max(bh - maxH, miniState.ty));
    stage.style.transform = `translate3d(${miniState.tx}px, ${miniState.ty}px, 0) scale(${miniState.scale})`;
  }

  // Drag on minimap
  (function setupMinimapDrag() {
    const box = document.getElementById('minimapBox');
    let dragging = false, sx = 0, sy = 0, stx = 0, sty = 0;
    box.addEventListener('pointerdown', e => {
      if (e.target.tagName === 'BUTTON') return;
      dragging = true; sx = e.clientX; sy = e.clientY; stx = miniState.tx; sty = miniState.ty;
      box.setPointerCapture(e.pointerId);
    });
    box.addEventListener('pointermove', e => {
      if (!dragging) return;
      miniState.tx = stx + (e.clientX - sx);
      miniState.ty = sty + (e.clientY - sy);
      applyMinimapTransform();
    });
    box.addEventListener('pointerup', () => { dragging = false; });
    document.getElementById('miniZoomIn').onclick = () => {
      miniState.scale = Math.min(4.5, miniState.scale * 1.35);
      const p = miniState.pins[0] || { x: 60, y: 55 };
      centerMinimap(p.x, p.y);
    };
    document.getElementById('miniZoomOut').onclick = () => {
      miniState.scale = Math.max(1.0, miniState.scale / 1.35);
      const p = miniState.pins[0] || { x: 60, y: 55 };
      centerMinimap(p.x, p.y);
    };
  })();

  // ── INTERACTIVE FULL LEONIDA MAP (PINCH-TO-ZOOM + PAN + 480 CARDS) ──
  const mapCtrl = { scale: 1.0, tx: 0, ty: 0, baseW: 360, baseH: 464, initialized: false };

  function initMainMapGeometry(resetPos = true) {
    const vp = document.getElementById('mapViewport');
    const stage = document.getElementById('mapStage');
    const vw = vp.clientWidth || 360;
    const vh = vp.clientHeight || 460;
    mapCtrl.baseW = vw;
    mapCtrl.baseH = vw * (2060 / 1600);
    stage.style.width = `${mapCtrl.baseW}px`;
    stage.style.height = `${mapCtrl.baseH}px`;
    if (resetPos || !mapCtrl.initialized) {
      mapCtrl.scale = Math.max(1.0, vh / mapCtrl.baseH);
      mapCtrl.tx = (vw - mapCtrl.baseW * mapCtrl.scale) / 2;
      mapCtrl.ty = (vh - mapCtrl.baseH * mapCtrl.scale) / 2;
      mapCtrl.initialized = true;
    }
    applyMainMapTransform();
  }

  function applyMainMapTransform() {
    const vp = document.getElementById('mapViewport');
    const stage = document.getElementById('mapStage');
    const vw = vp.clientWidth || 360;
    const vh = vp.clientHeight || 460;
    const sw = mapCtrl.baseW * mapCtrl.scale;
    const sh = mapCtrl.baseH * mapCtrl.scale;
    if (sw <= vw) mapCtrl.tx = (vw - sw) / 2;
    else mapCtrl.tx = Math.min(0, Math.max(vw - sw, mapCtrl.tx));
    if (sh <= vh) mapCtrl.ty = (vh - sh) / 2;
    else mapCtrl.ty = Math.min(0, Math.max(vh - sh, mapCtrl.ty));
    stage.style.transform = `translate3d(${mapCtrl.tx}px, ${mapCtrl.ty}px, 0) scale(${mapCtrl.scale})`;
    document.getElementById('zoomBadge').textContent = `${mapCtrl.scale.toFixed(1)}×`;
    // Keep pins readable when zoomed in deeply
    const inv = 1 / Math.pow(mapCtrl.scale, 0.55);
    stage.style.setProperty('--pin-scale', inv.toFixed(3));
  }

  function focusMainMapOn(xPct, yPct, zoom = 3.2, highlightId = null) {
    if (!mapCtrl.initialized) initMainMapGeometry(true);
    const vp = document.getElementById('mapViewport');
    const vw = vp.clientWidth || 360;
    const vh = vp.clientHeight || 460;
    mapCtrl.scale = Math.min(6.0, Math.max(1.0, zoom));
    mapCtrl.tx = vw / 2 - (xPct / 100) * mapCtrl.baseW * mapCtrl.scale;
    mapCtrl.ty = vh / 2 - (yPct / 100) * mapCtrl.baseH * mapCtrl.scale;
    applyMainMapTransform();
    if (highlightId) {
      document.querySelectorAll('#mapPinsLayer .pin-pulse').forEach(el => el.classList.remove('pin-pulse'));
      const target = document.querySelector(`#mapPinsLayer [data-ref="${highlightId}"]`);
      if (target) {
        target.classList.add('pin-pulse');
        target.click();
      }
    }
  }

  function setMapLayer(layer) {
    currentMapLayer = layer;
    document.querySelectorAll('#mapFilters .mf-pill').forEach(b => b.classList.toggle('active', b.dataset.layer === layer));
    document.getElementById('mapCardSetRow').classList.toggle('hidden', layer !== 'cards' && layer !== 'all');
    renderMainMapPins();
  }

  function renderMainMapPins() {
    const layer = document.getElementById('mapPinsLayer');
    const pinsHtml = [];

    const CAT_COLORS = {
      story: '#ff2e97', side: '#a855f7', heist: '#fbbf24',
      meditation: '#22c55e', drone: '#00e5ff', gang: '#ef4444',
      activity: '#f97316', collectible: '#38bdf8', misc: '#ec4899'
    };

    // Trophy pins
    if (currentMapLayer !== 'cards') {
      TROPHIES.forEach(t => {
        const isDone = !!state.done[t.id];
        (t.pins || []).forEach((p, idx) => {
          const ok =
            currentMapLayer === 'all' ||
            currentMapLayer === 'trophies' ||
            (currentMapLayer === 'heist' && (p.cat === 'heist' || p.cat === 'gang')) ||
            (currentMapLayer === 'meditation' && p.cat === 'meditation') ||
            (currentMapLayer === 'drone' && p.cat === 'drone');
          if (!ok) return;
          const col = CAT_COLORS[p.cat] || '#ff2e97';
          pinsHtml.push(
            `<button class="map-pin ${isDone ? 'pin-done' : ''}" style="left:${p.x}%;top:${p.y}%;background:${col};transform:translate(-50%,-50%) scale(var(--pin-scale,1));" data-ptype="trophy" data-ref="${t.id}" data-pidx="${idx}" title="${escapeHtml(p.name)}">${isDone ? '✓' : t.num}</button>`
          );
        });
      });
    }

    // Collectible Cards pins (ALL 480+ cards!)
    if (currentMapLayer === 'cards' || currentMapLayer === 'all') {
      CARD_SETS.forEach(s => {
        if (currentCardSetFilter !== 'all' && s.id !== currentCardSetFilter) return;
        s.cards.forEach((c, idx) => {
          const isDone = !!state.cards[c.id];
          pinsHtml.push(
            `<button class="map-pin pin-card ${isDone ? 'pin-done' : ''}" style="left:${c.x}%;top:${c.y}%;background:${s.color};transform:translate(-50%,-50%) scale(var(--pin-scale,1));" data-ptype="card" data-set="${s.id}" data-ref="${c.id}" data-cidx="${idx}" title="${escapeHtml(c.n)}">${isDone ? '✓' : '♦'}</button>`
          );
        });
      });
    }

    layer.innerHTML = pinsHtml.join('');
  }

  // Click on Main Map Pins
  document.getElementById('mapPinsLayer').addEventListener('click', (e) => {
    const pin = e.target.closest('.map-pin');
    if (!pin) return;
    e.stopPropagation();
    const popup = document.getElementById('mapPopup');
    const tagEl = document.getElementById('mapPopupTag');
    const titleEl = document.getElementById('mapPopupTitle');
    const descEl = document.getElementById('mapPopupDesc');
    const actEl = document.getElementById('mapPopupActions');

    if (pin.dataset.ptype === 'trophy') {
      const t = TROPHIES.find(x => x.id === pin.dataset.ref);
      const p = t.pins[Number(pin.dataset.pidx)];
      const isDone = !!state.done[t.id];
      tagEl.textContent = `TROFEO #${String(t.num).padStart(2, '0')} • ${t.tier.toUpperCase()} • ${t.chapterLabel}`;
      titleEl.textContent = p.name;
      descEl.textContent = `${p.info} — ${t.shortDesc}`;
      actEl.innerHTML = `
        <button class="popup-btn done-btn ${isDone ? 'is-done' : ''}" id="popToggleTrophy">${isDone ? '✓ Completato' : 'Spunta Trofeo'}</button>
        <button class="popup-btn" id="popOpenTrophy">Apri Guida Completa ›</button>
      `;
      document.getElementById('popToggleTrophy').onclick = () => {
        toggleTrophyDone(t.id);
        renderMainMapPins();
        popup.classList.add('hidden');
      };
      document.getElementById('popOpenTrophy').onclick = () => {
        popup.classList.add('hidden');
        openTrophyModal(t.id);
      };
    } else {
      const setObj = CARD_SETS.find(s => s.id === pin.dataset.set);
      const card = setObj.cards[Number(pin.dataset.cidx)];
      const isDone = !!state.cards[card.id];
      tagEl.textContent = `CARTA COLLEZIONABILE • ${setObj.name.toUpperCase()} • ${card.c}`;
      titleEl.textContent = card.n;
      descEl.textContent = card.d;
      actEl.innerHTML = `
        <button class="popup-btn done-btn ${isDone ? 'is-done' : ''}" id="popToggleCard">${isDone ? '✓ Carta Raccolta' : 'Spunta Raccolta'}</button>
      `;
      document.getElementById('popToggleCard').onclick = () => {
        toggleCardDone(card.id, setObj.id);
        renderMainMapPins();
        const nowDone = !!state.cards[card.id];
        const btn = document.getElementById('popToggleCard');
        btn.classList.toggle('is-done', nowDone);
        btn.textContent = nowDone ? '✓ Carta Raccolta' : 'Spunta Raccolta';
      };
    }
    popup.classList.remove('hidden');
  });

  // Main Map Touch Pinch-to-Zoom + Pan + Wheel Zoom
  (function setupMainMapGestures() {
    const vp = document.getElementById('mapViewport');
    let pointers = new Map();
    let lastDist = 0;
    let panStart = null;

    function zoomAround(cx, cy, newScale) {
      const rect = vp.getBoundingClientRect();
      const px = cx - rect.left;
      const py = cy - rect.top;
      const clamped = Math.max(1.0, Math.min(6.5, newScale));
      const ratio = clamped / mapCtrl.scale;
      mapCtrl.tx = px - (px - mapCtrl.tx) * ratio;
      mapCtrl.ty = py - (py - mapCtrl.ty) * ratio;
      mapCtrl.scale = clamped;
      applyMainMapTransform();
    }

    vp.addEventListener('pointerdown', e => {
      if (e.target.closest('.map-zoom-controls') || e.target.closest('.map-popup') || e.target.closest('.map-pin')) return;
      vp.setPointerCapture(e.pointerId);
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pointers.size === 1) {
        panStart = { x: e.clientX, y: e.clientY, tx: mapCtrl.tx, ty: mapCtrl.ty };
      } else if (pointers.size === 2) {
        const pts = Array.from(pointers.values());
        lastDist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
        panStart = null;
      }
    });

    vp.addEventListener('pointermove', e => {
      if (!pointers.has(e.pointerId)) return;
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pointers.size === 1 && panStart) {
        mapCtrl.tx = panStart.tx + (e.clientX - panStart.x);
        mapCtrl.ty = panStart.ty + (e.clientY - panStart.y);
        applyMainMapTransform();
      } else if (pointers.size === 2) {
        const pts = Array.from(pointers.values());
        const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
        const mx = (pts[0].x + pts[1].x) / 2;
        const my = (pts[0].y + pts[1].y) / 2;
        if (lastDist > 0) zoomAround(mx, my, mapCtrl.scale * (dist / lastDist));
        lastDist = dist;
      }
    });

    const endPtr = e => {
      pointers.delete(e.pointerId);
      if (pointers.size < 2) lastDist = 0;
      if (pointers.size === 1) {
        const p = Array.from(pointers.values())[0];
        panStart = { x: p.x, y: p.y, tx: mapCtrl.tx, ty: mapCtrl.ty };
      } else panStart = null;
    };
    vp.addEventListener('pointerup', endPtr);
    vp.addEventListener('pointercancel', endPtr);

    vp.addEventListener('wheel', e => {
      e.preventDefault();
      const factor = e.deltaY < 0 ? 1.18 : 0.85;
      zoomAround(e.clientX, e.clientY, mapCtrl.scale * factor);
    }, { passive: false });

    document.getElementById('zoomInBtn').onclick = () => {
      const r = vp.getBoundingClientRect();
      zoomAround(r.left + r.width / 2, r.top + r.height / 2, mapCtrl.scale * 1.4);
    };
    document.getElementById('zoomOutBtn').onclick = () => {
      const r = vp.getBoundingClientRect();
      zoomAround(r.left + r.width / 2, r.top + r.height / 2, mapCtrl.scale / 1.4);
    };
    document.getElementById('zoomResetBtn').onclick = () => initMainMapGeometry(true);
    document.getElementById('mapPopupClose').onclick = () => document.getElementById('mapPopup').classList.add('hidden');
  })();

  // ── 480 COLLECTIBLE CARDS SECTION ──
  function toggleCardDone(cardId, setId) {
    state.cards[cardId] = !state.cards[cardId];
    // Ricalcola set completati e sincronizza automaticamente con #46 Don't Touch My Deck & Checklist 100%!
    let setsDone = 0;
    CARD_SETS.forEach(s => {
      if (s.cards.length && s.cards.every(c => state.cards[c.id])) setsDone++;
    });
    state.prog['t46'] = Math.min(15, setsDone);
    if (setsDone >= 3) state.done['t46'] = true;
    state.chk100['c_cards'] = Math.min(15, setsDone);
    saveState();
    updateGlobalStats();
    renderCardsView();
    renderChecklist100();
  }

  function populateCardSetDropdown() {
    const sel = document.getElementById('mapCardSetSelect');
    sel.innerHTML = `<option value="all">Tutti i 18 Set (481 carte)</option>` +
      CARD_SETS.map(s => `<option value="${s.id}">${escapeHtml(s.name)} (${s.cards.length} carte)</option>`).join('');
    sel.onchange = () => {
      currentCardSetFilter = sel.value;
      renderMainMapPins();
    };
  }

  function renderCardsView() {
    const q = (document.getElementById('cardSearch').value || '').trim().toLowerCase();
    let totalCards = 0, doneCards = 0, doneSets = 0;

    CARD_SETS.forEach(s => {
      totalCards += s.cards.length;
      const d = s.cards.filter(c => state.cards[c.id]).length;
      doneCards += d;
      if (d === s.cards.length && s.cards.length > 0) doneSets++;
    });

    document.getElementById('cardsSetsDone').textContent = `${doneSets}/${CARD_SETS.length} Set`;
    document.getElementById('cardsTotalDone').textContent = `${doneCards}/${totalCards} Carte`;

    const container = document.getElementById('cardSetsList');
    container.innerHTML = CARD_SETS.map(s => {
      const matchedCards = q
        ? s.cards.filter(c => c.n.toLowerCase().includes(q) || c.d.toLowerCase().includes(q) || c.c.toLowerCase().includes(q) || s.name.toLowerCase().includes(q))
        : s.cards;
      if (q && !matchedCards.length) return '';
      const dCount = s.cards.filter(c => state.cards[c.id]).length;
      const isComplete = dCount === s.cards.length && s.cards.length > 0;
      const isOpen = q ? true : openCardSets.has(s.id);

      const itemsHtml = isOpen ? `
        <div class="card-set-items">
          ${matchedCards.map(c => {
            const cDone = !!state.cards[c.id];
            return `
              <div class="card-item ${cDone ? 'done' : ''}">
                <button class="mini-chk" data-card-chk="${c.id}" data-set="${s.id}">✓</button>
                <div class="ci-body">
                  <strong>${escapeHtml(c.n)}</strong>
                  <span>${escapeHtml(c.d)}</span>
                </div>
                <button class="ci-pin-btn" data-card-map="${c.id}" data-set="${s.id}" data-x="${c.x}" data-y="${c.y}">📍 Mappa</button>
              </div>
            `;
          }).join('')}
        </div>
      ` : '';

      return `
        <div class="card-set-box ${isComplete ? 'set-complete' : ''}">
          <div class="card-set-head" data-toggle-set="${s.id}">
            <div class="csh-left">
              <span class="set-dot" style="background:${s.color}"></span>
              <div>
                <h3>${escapeHtml(s.name)} ${isComplete ? '✅' : ''}</h3>
                <p>${dCount}/${s.cards.length} carte raccolte</p>
              </div>
            </div>
            <div class="csh-right">
              <button class="set-map-btn" data-show-set-map="${s.id}">🗺️ Mappa</button>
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
    if (chk) {
      e.stopPropagation();
      toggleCardDone(chk.dataset.cardChk, chk.dataset.set);
      return;
    }
    const cardMap = e.target.closest('[data-card-map]');
    if (cardMap) {
      e.stopPropagation();
      currentCardSetFilter = cardMap.dataset.set;
      document.getElementById('mapCardSetSelect').value = currentCardSetFilter;
      switchView('map');
      if (offlineMapMode) {
        setMapLayer('cards');
        requestAnimationFrame(() => focusMainMapOn(Number(cardMap.dataset.x), Number(cardMap.dataset.y), 4.0, cardMap.dataset.cardMap));
      }
      return;
    }
    const setMap = e.target.closest('[data-show-set-map]');
    if (setMap) {
      e.stopPropagation();
      currentCardSetFilter = setMap.dataset.showSetMap;
      document.getElementById('mapCardSetSelect').value = currentCardSetFilter;
      switchView('map');
      if (offlineMapMode) {
        setMapLayer('cards');
        requestAnimationFrame(() => initMainMapGeometry(true));
      }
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

  // ── CHECKLIST 100% ('A Long Road') ──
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
    // Sync percentage to #54 A Long Road
    const completed = CHECKLIST_100.filter(i => (state.chk100[i.id] || 0) >= i.target).length;
    const pct = Math.round((completed / CHECKLIST_100.length) * 100);
    state.prog['t54'] = pct;
    if (pct >= 100) state.done['t54'] = true;
    saveState();
    updateGlobalStats();
    // Lightweight DOM update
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
    const cur = state.chk100[item.id] || 0;
    setChecklist100Val(item.id, cur + (btn.dataset.cact === 'inc' ? item.step : -item.step));
  });
  document.getElementById('checklist100Container').addEventListener('input', e => {
    if (e.target.classList.contains('chk100-slider')) {
      setChecklist100Val(e.target.dataset.cid, e.target.value);
    }
  });

  // ── EMBED MAPPA UFFICIALE GTA6MAP.IO/IT + TOGGLE OFFLINE + FULLSCREEN ──
  let offlineMapMode = false;
  let extMapLoaded = false;

  function ensureExtMapLoaded() {
    const iframe = document.getElementById('gta6MapFrame');
    const loader = document.getElementById('extMapLoader');
    if (!iframe) return;
    if (!extMapLoaded) {
      extMapLoaded = true;
      iframe.addEventListener('load', () => {
        if (loader) loader.classList.add('hidden');
      }, { once: true });
      iframe.src = iframe.dataset.src;
      // Fallback hide loader dopo 5s nel caso load event tardi
      setTimeout(() => { if (loader) loader.classList.add('hidden'); }, 5000);
    }
  }

  function setOfflineMapMode(isOffline) {
    offlineMapMode = isOffline;
    document.getElementById('extMapWrap').classList.toggle('hidden', isOffline);
    document.getElementById('offlineMapWrap').classList.toggle('hidden', !isOffline);
    const btn = document.getElementById('mapModeToggleBtn');
    btn.classList.toggle('active', isOffline);
    btn.textContent = isOffline ? '🗺️ GTA6Map.io' : '📡 Offline';
    document.getElementById('mapFullscreenBtn').classList.toggle('hidden', isOffline);
    if (isOffline) {
      requestAnimationFrame(() => {
        initMainMapGeometry(!mapCtrl.initialized);
        renderMainMapPins();
      });
    } else {
      ensureExtMapLoaded();
    }
  }

  document.getElementById('mapModeToggleBtn').onclick = () => setOfflineMapMode(!offlineMapMode);
  document.getElementById('mapFullscreenBtn').onclick = () => {
    document.getElementById('extMapWrap').classList.add('is-fullscreen');
    document.getElementById('exitFsBtn').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  };
  document.getElementById('exitFsBtn').onclick = () => {
    document.getElementById('extMapWrap').classList.remove('is-fullscreen');
    document.getElementById('exitFsBtn').classList.add('hidden');
    document.body.style.overflow = '';
  };

  // ── NAVIGATION & CONTROLS ──
  function switchView(viewName) {
    document.body.classList.toggle('map-active', viewName === 'map');
    document.querySelectorAll('.view').forEach(v => v.classList.toggle('active', v.id === `view-${viewName}`));
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.view === viewName));
    if (viewName === 'map') {
      if (!offlineMapMode) {
        ensureExtMapLoaded();
      } else {
        requestAnimationFrame(() => {
          initMainMapGeometry(!mapCtrl.initialized);
          renderMainMapPins();
        });
      }
    } else if (viewName === 'cards') {
      renderCardsView();
    } else if (viewName === '100') {
      renderChecklist100();
    } else {
      renderTrophies();
    }
  }

  document.querySelectorAll('.nav-btn').forEach(b => {
    b.onclick = () => switchView(b.dataset.view);
  });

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

  document.getElementById('mapFilters').addEventListener('click', e => {
    const pill = e.target.closest('.mf-pill');
    if (pill) setMapLayer(pill.dataset.layer);
  });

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
          notes: parsed.notes || {}, cards: parsed.cards || {}, chk100: parsed.chk100 || {}
        };
        saveState();
        updateGlobalStats(); renderTrophies(); renderCardsView(); renderChecklist100();
        showToast('✅ Backup ripristinato!');
      } catch (err) {
        showToast('❌ File JSON non valido');
      }
    };
    r.readAsText(f);
  };
  document.getElementById('resetAllBtn').onclick = () => {
    if (!confirm('Vuoi davvero azzerare tutti i trofei, le carte e i progressi salvati?')) return;
    state = { done: {}, prog: {}, sub: {}, notes: {}, cards: {}, chk100: {} };
    saveState();
    updateGlobalStats(); renderTrophies(); renderCardsView(); renderChecklist100();
    showToast('🗑 Progressi azzerati');
  };

  function escapeHtml(s) {
    return String(s || '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }

  // Register Service Worker for Offline PWA (stesso URL ./sw.js così sostituisce v1 immediatamente!)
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
  populateCardSetDropdown();
  updateGlobalStats();
  renderTrophies();
  renderCardsView();
  renderChecklist100();
})();
