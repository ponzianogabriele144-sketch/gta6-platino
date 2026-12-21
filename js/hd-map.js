/* ═══════════════════════════════════════════════════════════════
   GTA VI — MOTORE MAPPA ULTRA-HD (OpenLayers 16.384×16.384)
   - Zoom nativo z=0..6 (fino a 7.5) con tile HD casa per casa!
   - Tutti i 6.221 punti ufficiali in 104 categorie (11 gruppi) in italiano
   - Tutte le 2.870+ fotografie reali in-game + 1.186 immagini carte/oggetti + Lightbox 1060px HD
   - Spunta verde "Trovato" su ogni singolo punto (salvata in localStorage)
   - Minimappa Ultra-HD condivisa anche dentro ogni singolo trofeo!
═══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  const H0 = 16384;
  const EXTENT = [-12032, -10112, 5120, 12032];
  const RESOLUTIONS = [32, 16, 8, 4, 2, 1, 0.5]; // z = 0..6
  const TILE_URL = 'https://tile.gta6map.io/day-20261119/{z}/{x}/{y}.jpg';

  // Preset rapidi di categorie per navigazione immediata
  const PRESETS = {
    main: [
      'safehouse', 'garage', 'big-bank', 'bank', 'payday-loan', 'gang-operation',
      'kitty-litter-lab', 'fence', 'meditation', 'shooting-range', 'drone-race',
      'kenton-treasure', 'underwater-discovery', 'unique-animal', 'easter-egg',
      'vehicle-request-randy'
    ],
    loot: ['yellow-loot-box', 'safe', 'scoop-container', 'smash-n-grab', 'gold-doubloon', 'luxury-watch'],
    cards: [
      'card-nine1nine', 'card-jack-of-hearts', 'card-delights', 'card-vice-city-flamingos',
      'card-vice-city-narcos', 'card-vice-city-manatees', 'card-vice-city-club-de-futbol',
      'card-liberty-city-swingers', 'card-liberty-city-penetrators', 'card-liberty-city-wrath',
      'card-los-santos-corkers', 'card-los-santos-panic', 'card-los-santos-pounders',
      'card-backyard-wrestling', 'card-americas-next-top-hooker', 'card-legends-of-ratface',
      'card-right-wing', 'card-ed-comics'
    ],
    robberies: ['big-bank', 'bank', 'payday-loan', 'smash-n-grab', 'gang-operation', 'kitty-litter-lab', 'fence', 'safe', 'atm'],
    waink: ['waink-landmark', 'waink-sculpture', 'waink-curiosity', 'peewee-billboard', 'noflusher-tag', 'cocaine-flamingo', 'mural'],
    stunts: ['stunt-jump', 'under-the-bridge', 'knife-flight', 'base-jump', 'race', 'drone-race'],
    activities: ['meditation', 'shooting-range', 'drone-race', 'race', 'arcade', 'gym', 'golf', 'pool', 'basketball', 'fishing', 'unique-animal'],
    all: null // null = tutte le 104 categorie!
  };

  // Mappatura Trofeo -> { x, y, zoom, cats, markerId } su coordinate esatte 16384×16384!
  const TROPHY_HD_FOCUS = {
    t01: { x: -2354, y: -5533, z: 5.5, markerId: 'dyd5cwwe', cats: ['safehouse'] },
    t02: { x: -2900, y: -5900, z: 4.5, cats: ['fishing'] },
    t03: { x: -2354, y: -5533, z: 5.0, markerId: 'dyd5cwwe', cats: ['arcade', 'safehouse'] },
    t04: { x: 1966,  y: 668,   z: 6.2, markerId: 'mjv02j13', cats: ['bar'] },
    t05: { x: 1920,  y: 800,   z: 5.0, cats: ['bar', 'nightclub'] },
    t06: { x: -2373, y: -775,  z: 4.8, markerId: 'dq7gmvkq', cats: ['airport'] },
    t07: { x: -6119, y: -5872, z: 4.8, cats: ['airport', 'unique-weapon'] },
    t08: { x: -5354, y: 3462,  z: 5.2, markerId: 'f04y1rxb', cats: ['easter-egg', 'safehouse'] },
    t09: { x: -2400, y: -6029, z: 3.8, cats: ['safehouse'] },
    t10: { x: -5354, y: 3462,  z: 4.8, markerId: 'f04y1rxb', cats: ['safehouse'] },
    t11: { x: -6389, y: 3216,  z: 6.2, markerId: 'f0hwxnm5', cats: ['gang-operation', 'safe', 'unique-weapon'] },
    t12: { x: -3079, y: 4200,  z: 4.5, cats: ['train-station'] },
    t13: { x: 1850,  y: 900,   z: 4.2, cats: ['gym'] },
    t14: { x: -2794, y: 7373,  z: 5.0, markerId: 'sdnba6x2', cats: ['unique-animal', 'rare-animal', 'fence'] },
    t15: { x: -3020, y: 3963,  z: 6.0, markerId: 'tc8c9wgk', cats: ['gang-operation'] },
    t16: { x: -3854, y: 4977,  z: 5.5, markerId: 'dgtsvp1x', cats: ['race', 'bar'] },
    t17: { x: -259,  y: 715,   z: 3.5, cats: ['safehouse', 'garage'] },
    t18: { x: -259,  y: 715,   z: 3.2, cats: ['garage'] },
    t19: { x: -6444, y: 3284,  z: 5.5, markerId: 'z0xsmdfy', cats: ['fence', 'pay-n-spray', 'garage'] },
    t20: { x: -800,  y: 900,   z: 3.5, cats: ['kitty-litter-lab'] },
    t21: { x: -2001, y: -5712, z: 5.5, markerId: 'zh54be83', cats: ['kenton-treasure', 'underwater-discovery', 'fence'] },
    t22: { x: -676,  y: -99,   z: 6.2, markerId: 'wfmzwbrg', cats: ['smash-n-grab'] },
    t23: { x: -676,  y: 500,   z: 4.2, cats: ['smash-n-grab'] },
    t24: { x: -1293, y: 441,   z: 6.2, markerId: 'd2cppge0', cats: ['payday-loan'] },
    t25: { x: -1633, y: -1801, z: 6.2, markerId: 'gdyeg1mf', cats: ['vehicle-request-randy', 'standout-vehicle'] },
    t26: { x: -2634, y: 856,   z: 5.5, markerId: 'nk3t46x2', cats: ['vehicle-request-randy', 'fence'] },
    t27: { x: -363,  y: 3006,  z: 4.5, cats: ['safehouse', 'random-event'] },
    t28: { x: -676,  y: -99,   z: 3.8, cats: ['fence', 'big-bank', 'bank', 'payday-loan'] },
    t29: { x: -259,  y: 715,   z: 4.2, cats: ['big-bank', 'bank'] },
    t30: { x: 1953,  y: 641,   z: 4.5, cats: ['safehouse', 'bar'] },
    t31: { x: -259,  y: 715,   z: 4.0, cats: ['safehouse'] },
    t32: { x: 1490,  y: 854,   z: 4.2, cats: ['nightclub'] },
    t33: { x: -2373, y: -775,  z: 4.8, markerId: 'dq7gmvkq', cats: ['airport'] },
    t34: { x: -259,  y: 715,   z: 4.0, cats: ['big-bank', 'bank'] },
    t35: { x: -259,  y: 715,   z: 3.4, cats: ['big-bank'] },
    t36: { x: 400,   y: 800,   z: 4.0, cats: ['safehouse'] },
    t37: { x: 500,   y: 1200,  z: 4.0, cats: ['garage', 'safehouse'] },
    t38: { x: -259,  y: 715,   z: 3.2, cats: ['safehouse'] },
    t39: { x: -2500, y: 1200,  z: 1.5, cats: ['airport', 'helipad'] },
    t40: { x: -259,  y: 715,   z: 3.0, cats: ['standout-vehicle'] },
    t41: { x: -259,  y: 715,   z: 4.0, cats: ['ammu-nation-standard', 'ammu-nation-high-end', 'vehicle-mod-shop', 'tattoo'] },
    t42: { x: -259,  y: 715,   z: 2.5, cats: ['fishing', 'golf', 'pool', 'basketball', 'arcade', 'shooting-range', 'drone-race', 'race'] },
    t43: { x: -3500, y: 2500,  z: 2.0, cats: ['meditation'] },
    t44: { x: -2500, y: 1800,  z: 2.2, cats: ['gang-operation'] },
    t45: { x: -2500, y: 1500,  z: 2.2, cats: ['random-event', 'easter-egg'] },
    t46: { x: -259,  y: 715,   z: 2.5, cats: PRESETS.cards },
    t47: { x: -259,  y: 715,   z: 2.5, cats: PRESETS.waink },
    t48: { x: -2500, y: 1800,  z: 2.2, cats: ['race'] },
    t49: { x: -2500, y: 1500,  z: 2.0, cats: ['drone-race'] },
    t50: { x: -2430, y: 1408,  z: 4.8, cats: ['shooting-range'] },
    t51: { x: -259,  y: 715,   z: 2.8, cats: ['stunt-jump', 'under-the-bridge', 'knife-flight', 'base-jump'] },
    t52: { x: -2500, y: 1200,  z: 2.0, cats: ['stunt-jump', 'shooting-range', 'drone-race'] },
    t53: { x: -259,  y: 715,   z: 3.0, cats: ['gang-operation', 'big-bank'] },
    t54: { x: -2500, y: 1200,  z: 1.8, cats: PRESETS.main },
    t55: { x: 1966,  y: 668,   z: 4.2, cats: ['safehouse'] }
  };

  let hdData = null;
  let hdDataPromise = null;
  let markerById = new Map();
  let catById = new Map();
  let mainMap = null;
  let markerSource = null;
  let placeSource = null;
  let miniMap = null;
  let miniSource = null;

  let activeCats = new Set(PRESETS.main);
  let activePreset = 'main';
  let foundFilter = 'all'; // 'all' | 'unfound' | 'found'
  let photosOnly = false;
  let selectedMarkerId = null;
  let activeGalleryPhotos = [];
  let activeGalleryIdx = 0;

  const iconStyleCache = new Map();

  function getFoundMap() {
    return (window.GTA6_STATE && window.GTA6_STATE.mapFound) || {};
  }

  function toggleMarkerFound(id) {
    if (!window.GTA6_STATE) return false;
    if (!window.GTA6_STATE.mapFound) window.GTA6_STATE.mapFound = {};
    window.GTA6_STATE.mapFound[id] = !window.GTA6_STATE.mapFound[id];
    const nowFound = !!window.GTA6_STATE.mapFound[id];
    // Sincronizza se è una carta collezionabile con il tab Carte!
    if (typeof window.GTA6_ON_MARKER_TOGGLE === 'function') {
      window.GTA6_ON_MARKER_TOGGLE(id, nowFound);
    }
    if (typeof window.GTA6_SAVE_STATE === 'function') window.GTA6_SAVE_STATE();
    refreshMainMapMarkers();
    if (selectedMarkerId === id) renderMarkerDetailSheet(markerById.get(id));
    renderDrawerCategories();
    return nowFound;
  }

  function loadHdData() {
    if (hdData) return Promise.resolve(hdData);
    if (hdDataPromise) return hdDataPromise;
    hdDataPromise = fetch('./assets/leonida-hd-data.json?v=7')
      .then(r => {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      })
      .then(d => {
        hdData = d;
        markerById.clear();
        catById.clear();
        d.cats.forEach((c, idx) => {
          c._idx = idx;
          c._count = 0;
          catById.set(c.id, c);
        });
        d.markers.forEach(m => {
          const cat = d.cats[m[1]];
          if (cat) cat._count++;
          markerById.set(m[0], m);
        });
        return d;
      });
    return hdDataPromise;
  }

  function makeProjectionAndGrid() {
    const projection = new ol.proj.Projection({
      code: 'LEONIDA',
      units: 'pixels',
      extent: [-H0, -H0, H0, H0]
    });
    const tileGrid = new ol.tilegrid.TileGrid({
      origin: [-H0, H0],
      extent: EXTENT,
      tileSize: 256,
      resolutions: RESOLUTIONS
    });
    return { projection, tileGrid };
  }

  function createTileLayer(projection, tileGrid) {
    return new ol.layer.Tile({
      preload: 1,
      source: new ol.source.XYZ({
        projection,
        tileGrid,
        wrapX: false,
        url: TILE_URL,
        maxZoom: 6
      })
    });
  }

  function getMarkerStyle(feature, resolution) {
    const catIdx = feature.get('catIdx');
    const isFound = !!getFoundMap()[feature.get('mid')];
    const isSel = feature.get('mid') === selectedMarkerId;
    const hasPhoto = feature.get('hasPhoto');
    const cat = hdData.cats[catIdx];

    // Adatta dimensione icona allo zoom
    const zScale = resolution <= 1 ? 0.92 : resolution <= 2 ? 0.80 : resolution <= 4 ? 0.70 : 0.58;
    const key = `${catIdx}_${isFound ? 1 : 0}_${isSel ? 1 : 0}_${hasPhoto ? 1 : 0}_${zScale.toFixed(2)}`;
    if (iconStyleCache.has(key)) return iconStyleCache.get(key);

    const styles = [];

    // Ring / badge dietro l'icona (verde se trovato, magenta pulsante se selezionato!)
    if (isSel) {
      styles.push(new ol.style.Style({
        image: new ol.style.Circle({
          radius: 19 * zScale,
          fill: new ol.style.Fill({ color: 'rgba(255, 46, 151, 0.35)' }),
          stroke: new ol.style.Stroke({ color: '#00e5ff', width: 2.5 })
        }),
        zIndex: 99
      }));
    }

    if (cat && cat.i) {
      // Cerchio sfondo morbido per staccare bene l'icona sulle strade/case
      styles.push(new ol.style.Style({
        image: new ol.style.Circle({
          radius: 13 * zScale,
          fill: new ol.style.Fill({
            color: isFound ? 'rgba(34, 197, 94, 0.92)' : 'rgba(15, 8, 30, 0.82)'
          }),
          stroke: new ol.style.Stroke({
            color: isFound ? '#bbf7d0' : (hasPhoto ? '#00e5ff' : 'rgba(255,255,255,0.55)'),
            width: isFound ? 2.2 : 1.5
          })
        }),
        zIndex: isSel ? 100 : (isFound ? 5 : 20)
      }));
      styles.push(new ol.style.Style({
        image: new ol.style.Icon({
          src: cat.i,
          scale: 0.24 * zScale,
          opacity: isFound ? 0.52 : 1.0
        }),
        zIndex: isSel ? 101 : (isFound ? 6 : 21)
      }));
      if (isFound) {
        styles.push(new ol.style.Style({
          text: new ol.style.Text({
            text: '✓',
            font: `900 ${Math.round(13 * zScale)}px sans-serif`,
            fill: new ol.style.Fill({ color: '#052e16' }),
            stroke: new ol.style.Stroke({ color: '#dcfce7', width: 2 })
          }),
          zIndex: 25
        }));
      }
    } else {
      styles.push(new ol.style.Style({
        image: new ol.style.Circle({
          radius: 9 * zScale,
          fill: new ol.style.Fill({ color: isFound ? '#22c55e' : (cat ? cat.c : '#ff2e97') }),
          stroke: new ol.style.Stroke({ color: '#ffffff', width: 1.8 })
        }),
        text: isFound ? new ol.style.Text({
          text: '✓', font: '900 10px sans-serif', fill: new ol.style.Fill({ color: '#052e16' })
        }) : undefined,
        zIndex: isSel ? 100 : 15
      }));
    }

    iconStyleCache.set(key, styles);
    return styles;
  }

  function getPlaceStyle(feature, resolution) {
    const zMin = feature.get('z') || 0;
    const curZ = Math.log2(32 / Math.max(0.25, resolution));
    if (curZ < zMin - 0.5 || curZ > zMin + 3.2) return null;
    const isMajor = zMin < 0;
    return new ol.style.Style({
      text: new ol.style.Text({
        text: feature.get('name').toUpperCase(),
        font: isMajor ? '900 12px -apple-system, BlinkMacSystemFont, sans-serif' : '700 10.5px -apple-system, BlinkMacSystemFont, sans-serif',
        fill: new ol.style.Fill({ color: isMajor ? 'rgba(255,255,255,0.92)' : 'rgba(235,245,255,0.85)' }),
        stroke: new ol.style.Stroke({ color: 'rgba(12, 8, 28, 0.85)', width: 3 })
      })
    });
  }

  function initMainHdMap() {
    const target = document.getElementById('olMainMap');
    if (!target) return Promise.resolve();
    if (mainMap) {
      mainMap.updateSize();
      return Promise.resolve();
    }
    const loader = document.getElementById('hdMapLoader');
    if (loader) loader.classList.remove('hidden');

    return loadHdData().then(() => {
      const { projection, tileGrid } = makeProjectionAndGrid();

      // Etichette luoghi italiani
      placeSource = new ol.source.Vector({
        features: hdData.places.map(p => new ol.Feature({
          geometry: new ol.geom.Point([p.x, p.y]),
          name: p.n,
          z: p.z
        }))
      });
      const placeLayer = new ol.layer.Vector({
        source: placeSource,
        style: getPlaceStyle,
        declutter: true,
        zIndex: 2
      });

      markerSource = new ol.source.Vector();
      const markerLayer = new ol.layer.Vector({
        source: markerSource,
        style: getMarkerStyle,
        zIndex: 5
      });

      mainMap = new ol.Map({
        target,
        layers: [createTileLayer(projection, tileGrid), placeLayer, markerLayer],
        controls: [],
        view: new ol.View({
          projection,
          center: [-1600, 600],
          zoom: 2.2,
          minZoom: 0.4,
          maxZoom: 7.5,
          extent: [-13500, -11500, 6600, 13500],
          constrainResolution: false,
          smoothResolutionConstraint: true
        })
      });

      // Aggiorna badge zoom + visibilità minZoom al cambio zoom
      mainMap.getView().on('change:resolution', () => {
        const z = mainMap.getView().getZoom() || 0;
        const badge = document.getElementById('hdZoomBadge');
        if (badge) {
          const detailTag = z >= 5.5 ? ' • Dettaglio Case HD' : z >= 3.5 ? ' • Quartieri' : '';
          badge.textContent = `Zoom ${z.toFixed(1)}×${detailTag}`;
        }
      });

      // Click su qualsiasi marker -> apri scheda precisa con foto!
      mainMap.on('singleclick', (evt) => {
        const hit = mainMap.forEachFeatureAtPixel(evt.pixel, (feat, layer) => {
          if (layer === markerLayer) return feat;
          return null;
        }, { hitTolerance: 8 });
        if (hit) {
          const mid = hit.get('mid');
          const mk = markerById.get(mid);
          if (mk) {
            selectedMarkerId = mid;
            markerSource.changed();
            renderMarkerDetailSheet(mk);
          }
        } else {
          closeMarkerDetailSheet();
        }
      });

      // Cambia cursore su desktop quando passi su un marker
      mainMap.on('pointermove', (evt) => {
        if (evt.dragging) return;
        const hasHit = mainMap.hasFeatureAtPixel(evt.pixel, { layerFilter: l => l === markerLayer, hitTolerance: 6 });
        target.style.cursor = hasHit ? 'pointer' : '';
      });

      // Pulsanti Zoom + / - / Reset
      document.getElementById('hdZoomIn').onclick = () => {
        const v = mainMap.getView();
        v.animate({ zoom: Math.min(7.5, (v.getZoom() || 2) + 1), duration: 220 });
      };
      document.getElementById('hdZoomOut').onclick = () => {
        const v = mainMap.getView();
        v.animate({ zoom: Math.max(0.5, (v.getZoom() || 2) - 1), duration: 220 });
      };
      document.getElementById('hdZoomReset').onclick = () => {
        mainMap.getView().animate({ center: [-1600, 600], zoom: 2.0, duration: 300 });
      };

      refreshMainMapMarkers();
      renderDrawerCategories();
      if (loader) loader.classList.add('hidden');
    }).catch(err => {
      if (loader) loader.innerHTML = `<span>Errore caricamento mappa HD: ${err.message}</span>`;
    });
  }

  function refreshMainMapMarkers() {
    if (!markerSource || !hdData) return;
    const found = getFoundMap();
    const feats = [];
    let visibleCount = 0;

    for (let i = 0; i < hdData.markers.length; i++) {
      const m = hdData.markers[i];
      const cat = hdData.cats[m[1]];
      if (!cat || !activeCats.has(cat.id)) continue;
      const isF = !!found[m[0]];
      if (foundFilter === 'unfound' && isF) continue;
      if (foundFilter === 'found' && !isF) continue;
      const ph = m[6] || [];
      const extraImg = m[7] || '';
      const hasPhoto = ph.length > 0 || !!extraImg;
      if (photosOnly && !hasPhoto) continue;

      feats.push(new ol.Feature({
        geometry: new ol.geom.Point([m[2], m[3]]),
        mid: m[0],
        catIdx: m[1],
        hasPhoto
      }));
      visibleCount++;
    }

    markerSource.clear(true);
    markerSource.addFeatures(feats);

    const cntEl = document.getElementById('hdVisibleCount');
    if (cntEl) cntEl.textContent = `${visibleCount.toLocaleString('it-IT')} punti`;
  }

  // ── SCHEDA DETTAGLIO PUNTO + GALLERIA FOTO IN-GAME + LIGHTBOX 1060px ──
  function getMarkerPhotos(m) {
    const mid = m[0];
    const photos = [];
    // Foto reali in-game (da img.gta6map.io/photo/{id}/{hash}-560.webp e -1060.webp)
    const hashes = m[6] || [];
    hashes.forEach(h => {
      photos.push({
        thumb: `https://img.gta6map.io/photo/${mid}/${h}-560.webp`,
        full: `https://img.gta6map.io/photo/${mid}/${h}-1060.webp`,
        label: 'Foto nel gioco (tocca per HD 1060px)'
      });
    });
    // Immagine ufficiale carta / oggetto / veicolo / arma
    const extra = m[7] || '';
    if (extra) {
      photos.push({
        thumb: extra,
        full: extra,
        label: 'Immagine oggetto / carta'
      });
    }
    return photos;
  }

  function renderMarkerDetailSheet(m) {
    if (!m || !hdData) return;
    const sheet = document.getElementById('hdMarkerSheet');
    const cat = hdData.cats[m[1]];
    const isFound = !!getFoundMap()[m[0]];
    const photos = getMarkerPhotos(m);
    activeGalleryPhotos = photos;
    activeGalleryIdx = 0;

    document.getElementById('hmsCat').innerHTML = `${cat.i ? `<img src="${cat.i}" class="hms-cat-ico" alt=""/>` : ''}${escapeHtml(cat.n)}`;
    document.getElementById('hmsTitle').textContent = m[4];
    document.getElementById('hmsCoords').textContent = `X: ${m[2]}  •  Y: ${m[3]}`;
    document.getElementById('hmsDesc').textContent = m[5] || 'Punto segnalato sulla mappa HD di Leonida. Ingrandisci al massimo per vedere l’edificio esatto.';

    const galWrap = document.getElementById('hmsGallery');
    if (photos.length) {
      galWrap.classList.remove('hidden');
      updateGalleryDisplay();
    } else {
      galWrap.classList.add('hidden');
      galWrap.innerHTML = '';
    }

    const chkBtn = document.getElementById('hmsFoundBtn');
    chkBtn.classList.toggle('is-done', isFound);
    chkBtn.textContent = isFound ? '✓ Trovato / Completato' : '✓ Segna come Trovato';
    chkBtn.onclick = () => toggleMarkerFound(m[0]);

    document.getElementById('hmsZoomHouseBtn').onclick = () => {
      if (mainMap) {
        mainMap.getView().animate({ center: [m[2], m[3] - 95], zoom: 6.5, duration: 350 });
      }
    };

    sheet.classList.remove('hidden');
  }

  function updateGalleryDisplay() {
    const galWrap = document.getElementById('hmsGallery');
    if (!activeGalleryPhotos.length) return;
    const cur = activeGalleryPhotos[activeGalleryIdx];
    const multi = activeGalleryPhotos.length > 1;
    galWrap.innerHTML = `
      <div class="hms-photo-box">
        <img src="${cur.thumb}" alt="Foto luogo nel gioco" class="hms-photo-img" id="hmsMainPhoto" />
        <span class="hms-photo-zoom-hint">🔍 Tocca per ingrandire HD</span>
        ${multi ? `
          <button class="hms-gal-nav prev" id="hmsGalPrev" aria-label="Foto precedente">‹</button>
          <button class="hms-gal-nav next" id="hmsGalNext" aria-label="Foto successiva">›</button>
          <span class="hms-gal-counter">${activeGalleryIdx + 1} / ${activeGalleryPhotos.length}</span>
        ` : ''}
      </div>
    `;
    document.getElementById('hmsMainPhoto').onclick = () => openPhotoLightbox(cur.full, activeGalleryIdx);
    if (multi) {
      document.getElementById('hmsGalPrev').onclick = (e) => {
        e.stopPropagation();
        activeGalleryIdx = (activeGalleryIdx - 1 + activeGalleryPhotos.length) % activeGalleryPhotos.length;
        updateGalleryDisplay();
      };
      document.getElementById('hmsGalNext').onclick = (e) => {
        e.stopPropagation();
        activeGalleryIdx = (activeGalleryIdx + 1) % activeGalleryPhotos.length;
        updateGalleryDisplay();
      };
    }
  }

  function openPhotoLightbox(url, idx) {
    const lb = document.getElementById('photoLightbox');
    const img = document.getElementById('lightboxImg');
    const cap = document.getElementById('lightboxCaption');
    img.src = url;
    cap.textContent = `${activeGalleryPhotos.length > 1 ? `Foto ${idx + 1}/${activeGalleryPhotos.length} • ` : ''}Qualità HD Originale`;
    lb.classList.remove('hidden');
  }

  function closeMarkerDetailSheet() {
    const sheet = document.getElementById('hdMarkerSheet');
    if (sheet) sheet.classList.add('hidden');
    if (selectedMarkerId) {
      selectedMarkerId = null;
      if (markerSource) markerSource.changed();
    }
  }

  // ── MENU LATERALE CATEGORIE (11 GRUPPI, 104 CATEGORIE, RICERCA 6.221 PUNTI) ──
  function renderDrawerCategories() {
    if (!hdData) return;
    const body = document.getElementById('hdDrawerBody');
    if (!body) return;
    const found = getFoundMap();

    // Conta trovati per categoria
    const foundByCat = new Map();
    hdData.markers.forEach(m => {
      if (found[m[0]]) foundByCat.set(m[1], (foundByCat.get(m[1]) || 0) + 1);
    });
    const totalFound = Object.values(found).filter(Boolean).length;
    const statsEl = document.getElementById('hdDrawerFoundStats');
    if (statsEl) statsEl.textContent = `Trovati: ${totalFound} / ${hdData.markers.length}`;

    body.innerHTML = hdData.groups.map(g => {
      const gCats = hdData.cats.filter(c => c.g === g.id);
      if (!gCats.length) return '';
      const allOn = gCats.every(c => activeCats.has(c.id));
      return `
        <div class="hdd-group">
          <div class="hdd-group-head">
            <span>${escapeHtml(g.n)}</span>
            <button class="hdd-grp-toggle" data-gtoggle="${g.id}">${allOn ? 'Nascondi' : 'Tutti'}</button>
          </div>
          <div class="hdd-cats-grid">
            ${gCats.map(c => {
              const on = activeCats.has(c.id);
              const fCnt = foundByCat.get(c._idx) || 0;
              return `
                <button class="hdd-cat-btn ${on ? 'on' : ''}" data-cat="${c.id}">
                  ${c.i ? `<img src="${c.i}" alt="" loading="lazy"/>` : `<span class="hdd-dot" style="background:${c.c}"></span>`}
                  <span class="hdd-cat-name">${escapeHtml(c.n)}</span>
                  <span class="hdd-cat-cnt">${fCnt ? `${fCnt}/` : ''}${c._count}</span>
                </button>
              `;
            }).join('')}
          </div>
        </div>
      `;
    }).join('');
  }

  function applyPreset(presetName) {
    activePreset = presetName;
    document.querySelectorAll('#hdPresetBar .mf-pill').forEach(b => {
      b.classList.toggle('active', b.dataset.preset === presetName);
    });
    if (!hdData) return;
    if (presetName === 'all') {
      activeCats = new Set(hdData.cats.map(c => c.id));
    } else {
      activeCats = new Set(PRESETS[presetName] || PRESETS.main);
    }
    refreshMainMapMarkers();
    renderDrawerCategories();
  }

  function flyToMarker(markerId, zoom = 6.4) {
    return initMainHdMap().then(() => {
      const m = markerById.get(markerId);
      if (!m) return;
      const cat = hdData.cats[m[1]];
      if (cat && !activeCats.has(cat.id)) {
        activeCats.add(cat.id);
        refreshMainMapMarkers();
        renderDrawerCategories();
      }
      selectedMarkerId = markerId;
      markerSource.changed();
      const yOffset = zoom >= 6 ? 95 : 220;
      mainMap.getView().animate({ center: [m[2], m[3] - yOffset], zoom, duration: 420 });
      renderMarkerDetailSheet(m);
    });
  }

  function flyToTrophy(trophyId) {
    const f = TROPHY_HD_FOCUS[trophyId] || { x: -259, y: 715, z: 3.5, cats: PRESETS.main };
    return initMainHdMap().then(() => {
      if (f.cats && f.cats.length) {
        activeCats = new Set(f.cats);
        activePreset = '';
        document.querySelectorAll('#hdPresetBar .mf-pill').forEach(b => b.classList.remove('active'));
        refreshMainMapMarkers();
        renderDrawerCategories();
      }
      mainMap.getView().animate({ center: [f.x, f.y], zoom: f.z || 5.0, duration: 420 });
      if (f.markerId && markerById.has(f.markerId)) {
        selectedMarkerId = f.markerId;
        markerSource.changed();
        renderMarkerDetailSheet(markerById.get(f.markerId));
      }
    });
  }

  // ── MINIMAPPA ULTRA-HD DENTRO OGNI TROFEO (STESSI TILE HD CASA PER CASA!) ──
  function mountTrophyHdMinimap(trophyId) {
    const target = document.getElementById('olMiniMap');
    const legend = document.getElementById('minimapLegend');
    if (!target) return;
    const focus = TROPHY_HD_FOCUS[trophyId] || { x: -259, y: 715, z: 3.5, cats: PRESETS.main };

    loadHdData().then(() => {
      if (miniMap) {
        miniMap.setTarget(null);
        miniMap = null;
      }
      target.innerHTML = '';
      const { projection, tileGrid } = makeProjectionAndGrid();
      miniSource = new ol.source.Vector();

      // Mostra tutti i marker reali delle categorie rilevanti per quel trofeo!
      const catSet = new Set(focus.cats || []);
      const matched = [];
      hdData.markers.forEach(m => {
        const cat = hdData.cats[m[1]];
        if (!cat) return;
        if (m[0] === focus.markerId || catSet.has(cat.id)) {
          matched.push(m);
          miniSource.addFeature(new ol.Feature({
            geometry: new ol.geom.Point([m[2], m[3]]),
            mid: m[0],
            catIdx: m[1],
            hasPhoto: (m[6] && m[6].length > 0) || !!m[7]
          }));
        }
      });

      const miniLayer = new ol.layer.Vector({ source: miniSource, style: getMarkerStyle, zIndex: 5 });
      miniMap = new ol.Map({
        target,
        layers: [createTileLayer(projection, tileGrid), miniLayer],
        controls: [],
        view: new ol.View({
          projection,
          center: [focus.x, focus.y],
          zoom: Math.max(3.2, focus.z || 4.8),
          minZoom: 0.5,
          maxZoom: 7.2,
          extent: [-13500, -11500, 6600, 13500]
        })
      });

      // Click su un punto nella minimappa mostra foto reale & descrizione subito nella legenda!
      miniMap.on('singleclick', (evt) => {
        const hit = miniMap.forEachFeatureAtPixel(evt.pixel, f => f, { hitTolerance: 8 });
        if (hit) {
          const mk = markerById.get(hit.get('mid'));
          if (mk) renderMiniMarkerPreview(mk, legend);
        }
      });

      document.getElementById('miniZoomIn').onclick = () => {
        const v = miniMap.getView();
        v.animate({ zoom: Math.min(7.2, (v.getZoom() || 4) + 1), duration: 200 });
      };
      document.getElementById('miniZoomOut').onclick = () => {
        const v = miniMap.getView();
        v.animate({ zoom: Math.max(0.8, (v.getZoom() || 4) - 1), duration: 200 });
      };

      // Mostra subito l'anteprima del marker principale del trofeo (con foto se disponibile!)
      const primaryMk = (focus.markerId && markerById.get(focus.markerId)) || matched.find(m => m[6] && m[6].length) || matched[0];
      if (primaryMk) {
        renderMiniMarkerPreview(primaryMk, legend, matched.length);
      } else if (legend) {
        legend.innerHTML = `<div class="ml-item">Tocca <strong>Apri Mappa HD</strong> per esplorare tutti i punti con foto ad alta definizione.</div>`;
      }
    });
  }

  function renderMiniMarkerPreview(mk, legendEl, totalInCat) {
    if (!legendEl || !mk) return;
    const cat = hdData.cats[mk[1]];
    const photos = getMarkerPhotos(mk);
    const pHtml = photos.length
      ? `<div class="mini-photos-strip">${photos.slice(0, 3).map((p, i) => `<img src="${p.thumb}" class="mini-photo-thumb" data-full="${p.full}" data-idx="${i}" alt="Foto luogo" />`).join('')}</div>`
      : '';
    legendEl.innerHTML = `
      <div class="mini-preview-card">
        <div class="mp-head">
          <strong>📍 ${escapeHtml(mk[4])}</strong>
          <small>${escapeHtml(cat ? cat.n : '')}${totalInCat ? ` • ${totalInCat} punti HD` : ''}</small>
        </div>
        ${mk[5] ? `<p class="mp-desc">${escapeHtml(mk[5])}</p>` : ''}
        ${pHtml}
      </div>
    `;
    legendEl.querySelectorAll('.mini-photo-thumb').forEach(img => {
      img.onclick = () => {
        activeGalleryPhotos = photos;
        openPhotoLightbox(img.dataset.full, Number(img.dataset.idx));
      };
    });
  }

  // ── COLLEGAMENTO EVENTI UI MAPPA HD ──
  function bindHdMapUi() {
    // Preset pills
    const pBar = document.getElementById('hdPresetBar');
    if (pBar) {
      pBar.addEventListener('click', e => {
        const btn = e.target.closest('[data-preset]');
        if (!btn) return;
        loadHdData().then(() => applyPreset(btn.dataset.preset));
      });
    }

    // Drawer open / close
    const drawer = document.getElementById('hdDrawer');
    document.getElementById('hdMenuBtn').onclick = () => {
      drawer.classList.remove('hidden');
      loadHdData().then(renderDrawerCategories);
    };
    document.getElementById('hdDrawerClose').onclick = () => drawer.classList.add('hidden');
    drawer.addEventListener('click', e => { if (e.target === drawer) drawer.classList.add('hidden'); });

    // Drawer actions
    document.getElementById('hdShowAllBtn').onclick = () => applyPreset('all');
    document.getElementById('hdHideAllBtn').onclick = () => {
      activeCats.clear();
      activePreset = '';
      document.querySelectorAll('#hdPresetBar .mf-pill').forEach(b => b.classList.remove('active'));
      refreshMainMapMarkers();
      renderDrawerCategories();
    };
    document.getElementById('hdPhotosOnlyBtn').onclick = (e) => {
      photosOnly = !photosOnly;
      e.target.classList.toggle('active', photosOnly);
      refreshMainMapMarkers();
    };
    document.getElementById('hdFoundFilter').onchange = (e) => {
      foundFilter = e.target.value;
      refreshMainMapMarkers();
    };

    // Category / group clicks in Drawer
    document.getElementById('hdDrawerBody').addEventListener('click', e => {
      const catBtn = e.target.closest('[data-cat]');
      if (catBtn) {
        const cid = catBtn.dataset.cat;
        if (activeCats.has(cid)) activeCats.delete(cid);
        else activeCats.add(cid);
        activePreset = '';
        document.querySelectorAll('#hdPresetBar .mf-pill').forEach(b => b.classList.remove('active'));
        refreshMainMapMarkers();
        renderDrawerCategories();
        return;
      }
      const gBtn = e.target.closest('[data-gtoggle]');
      if (gBtn && hdData) {
        const gid = gBtn.dataset.gtoggle;
        const gCats = hdData.cats.filter(c => c.g === gid);
        const allOn = gCats.every(c => activeCats.has(c.id));
        gCats.forEach(c => {
          if (allOn) activeCats.delete(c.id);
          else activeCats.add(c.id);
        });
        activePreset = '';
        refreshMainMapMarkers();
        renderDrawerCategories();
      }
    });

    // Instant Search across ALL 6,221 markers!
    const sInput = document.getElementById('hdSearchInput');
    const sRes = document.getElementById('hdSearchResults');
    sInput.addEventListener('input', () => {
      const q = sInput.value.trim().toLowerCase();
      if (q.length < 2 || !hdData) {
        sRes.classList.add('hidden');
        sRes.innerHTML = '';
        return;
      }
      const hits = [];
      for (let i = 0; i < hdData.markers.length && hits.length < 25; i++) {
        const m = hdData.markers[i];
        const cat = hdData.cats[m[1]];
        if (m[4].toLowerCase().includes(q) || m[5].toLowerCase().includes(q) || (cat && cat.n.toLowerCase().includes(q))) {
          hits.push(m);
        }
      }
      if (!hits.length) {
        sRes.innerHTML = '<div class="hsr-empty">Nessun punto trovato</div>';
      } else {
        sRes.innerHTML = hits.map(m => {
          const cat = hdData.cats[m[1]];
          const hasPh = (m[6] && m[6].length) || m[7];
          const isF = !!getFoundMap()[m[0]];
          return `
            <button class="hsr-item" data-jump="${m[0]}">
              ${cat && cat.i ? `<img src="${cat.i}" alt=""/>` : ''}
              <div>
                <strong>${isF ? '✅ ' : ''}${escapeHtml(m[4])} ${hasPh ? '📷' : ''}</strong>
                <small>${escapeHtml(cat ? cat.n : '')}</small>
              </div>
            </button>
          `;
        }).join('');
      }
      sRes.classList.remove('hidden');
    });

    sRes.addEventListener('click', e => {
      const btn = e.target.closest('[data-jump]');
      if (!btn) return;
      sRes.classList.add('hidden');
      drawer.classList.add('hidden');
      flyToMarker(btn.dataset.jump, 6.5);
    });

    // Close Marker Sheet & Lightbox
    document.getElementById('hmsCloseBtn').onclick = closeMarkerDetailSheet;
    document.getElementById('lightboxClose').onclick = () => document.getElementById('photoLightbox').classList.add('hidden');
    document.getElementById('photoLightbox').addEventListener('click', e => {
      if (e.target.id === 'photoLightbox') e.target.classList.add('hidden');
    });

    // Fullscreen Map Toggle
    document.getElementById('hdFullscreenBtn').onclick = () => {
      document.getElementById('hdMapContainer').classList.add('is-fullscreen');
      document.getElementById('exitFsBtn').classList.remove('hidden');
      setTimeout(() => { if (mainMap) mainMap.updateSize(); }, 60);
    };
    document.getElementById('exitFsBtn').onclick = () => {
      document.getElementById('hdMapContainer').classList.remove('is-fullscreen');
      document.getElementById('exitFsBtn').classList.add('hidden');
      setTimeout(() => { if (mainMap) mainMap.updateSize(); }, 60);
    };
  }

  function escapeHtml(s) {
    return String(s || '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }

  // Esponi API pulita ad app.js
  window.GTA6_HD_MAP = {
    loadData: loadHdData,
    initMain: initMainHdMap,
    flyToMarker,
    flyToTrophy,
    selectCardSetOnMap: (cardCatId) => {
      return initMainHdMap().then(() => {
        activeCats = new Set([cardCatId]);
        activePreset = '';
        document.querySelectorAll('#hdPresetBar .mf-pill').forEach(b => b.classList.remove('active'));
        refreshMainMapMarkers();
        renderDrawerCategories();
        mainMap.getView().animate({ center: [-1600, 600], zoom: 2.0, duration: 350 });
      });
    },
    mountTrophyMinimap: mountTrophyHdMinimap,
    refreshMarkers: refreshMainMapMarkers,
    getData: () => hdData,
    getMarkerPhotos,
    PRESETS
  };

  window.addEventListener('DOMContentLoaded', bindHdMapUi);
})();
