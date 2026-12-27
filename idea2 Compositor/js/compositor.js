(function () {
  'use strict';

  // --- 1. Tap Tempo / BPM + Calculadora de delay ---
  const bpmValorEl = document.getElementById('bpm-valor');
  const inputBpmEl = document.getElementById('input-bpm');
  const sliderBpmEl = document.getElementById('slider-bpm');
  const btnTapEl = document.getElementById('btn-tap');
  const btnResetEl = document.getElementById('btn-tap-reset');
  const tapEstadoEl = document.getElementById('tap-estado');
  const metricaHzEl = document.getElementById('metrica-hz');
  const metricaCompasEl = document.getElementById('metrica-compas');
  const delayTbodyEl = document.getElementById('delay-tbody');
  const delayCopiadoEl = document.getElementById('delay-copiado');
  const presetBtns = Array.from(document.querySelectorAll('[data-bpm-preset]'));

  const SUBDIVISIONES = [
    { frac: '1/2', nombre: 'Blanca', factor: 2 },
    { frac: '1/4', nombre: 'Negra', factor: 1 },
    { frac: '1/8', nombre: 'Corchea', factor: 0.5 },
    { frac: '1/16', nombre: 'Semicorchea', factor: 0.25 },
    { frac: '1/32', nombre: 'Fusa', factor: 0.125 }
  ];

  let bpmActual = 120;
  let tapTimestamps = [];

  function clampBpm(valor) {
    const num = Number(valor);
    if (!Number.isFinite(num)) return 120;
    return Math.min(300, Math.max(30, Math.round(num)));
  }

  function formatMs(ms) {
    return ms.toFixed(1) + ' ms';
  }

  function renderDelayTable(bpm) {
    const negraMs = 60000 / bpm;
    const hz = bpm / 60;
    bpmValorEl.textContent = String(bpm);
    inputBpmEl.value = String(bpm);
    sliderBpmEl.value = String(Math.min(240, Math.max(40, bpm)));
    metricaHzEl.textContent = hz.toFixed(2) + ' Hz';
    metricaCompasEl.textContent = formatMs(negraMs * 4);

    presetBtns.forEach((btn) => {
      btn.classList.toggle('is-active', Number(btn.dataset.bpmPreset) === bpm);
    });

    delayTbodyEl.innerHTML = '';
    SUBDIVISIONES.forEach((sub) => {
      const normal = negraMs * sub.factor;
      const puntillo = normal * 1.5;
      const tresillo = normal * (2 / 3);

      const tr = document.createElement('tr');

      const tdFig = document.createElement('td');
      tdFig.innerHTML =
        '<div class="figura-celda"><span class="figura-frac">' +
        sub.frac +
        '</span><span>' +
        sub.nombre +
        '</span></div>';
      tr.appendChild(tdFig);

      [normal, puntillo, tresillo].forEach((valorMs) => {
        const td = document.createElement('td');
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ms-btn';
        btn.textContent = formatMs(valorMs);
        btn.dataset.copyMs = valorMs.toFixed(1);
        btn.title = 'Copiar ' + valorMs.toFixed(1) + ' ms';
        td.appendChild(btn);
        tr.appendChild(td);
      });

      delayTbodyEl.appendChild(tr);
    });
  }

  function setBpm(nextBpm) {
    bpmActual = clampBpm(nextBpm);
    renderDelayTable(bpmActual);
  }

  function registrarTap() {
    const ahora = performance.now();
    if (tapTimestamps.length && ahora - tapTimestamps[tapTimestamps.length - 1] > 2500) {
      tapTimestamps = [];
    }
    tapTimestamps.push(ahora);
    if (tapTimestamps.length > 7) {
      tapTimestamps.shift();
    }

    if (tapTimestamps.length < 2) {
      tapEstadoEl.textContent = '1 tap registrado: sigue marcando el pulso...';
      return;
    }

    let suma = 0;
    for (let i = 1; i < tapTimestamps.length; i += 1) {
      suma += tapTimestamps[i] - tapTimestamps[i - 1];
    }
    const promedioMs = suma / (tapTimestamps.length - 1);
    if (promedioMs > 0) {
      const calculado = clampBpm(60000 / promedioMs);
      setBpm(calculado);
      tapEstadoEl.textContent =
        'Promedio de ' + tapTimestamps.length + ' taps (' + Math.round(promedioMs) + ' ms entre pulsos)';
    }
  }

  btnTapEl.addEventListener('click', registrarTap);

  btnResetEl.addEventListener('click', () => {
    tapTimestamps = [];
    tapEstadoEl.textContent = 'Taps reiniciados. Pulsa repetidamente o usa la tecla T.';
  });

  inputBpmEl.addEventListener('change', (e) => setBpm(e.target.value));
  sliderBpmEl.addEventListener('input', (e) => setBpm(e.target.value));

  presetBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      tapTimestamps = [];
      setBpm(btn.dataset.bpmPreset);
      tapEstadoEl.textContent = 'Tempo ajustado a ' + bpmActual + ' BPM.';
    });
  });

  delayTbodyEl.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-copy-ms]');
    if (!btn) return;
    const texto = btn.dataset.copyMs + ' ms';
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(texto).catch(() => {});
    }
    delayCopiadoEl.textContent = 'Copiado: ' + texto + ' (' + bpmActual + ' BPM).';
  });

  document.addEventListener('keydown', (e) => {
    if (e.repeat) return;
    const tag = e.target && e.target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (e.key === 't' || e.key === 'T') {
      e.preventDefault();
      registrarTap();
    }
  });

  // --- 2. Referencia de escalas y acordes diatónicos ---
  const NOTES_SHARP = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
  const NOTES_FLAT = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
  const BLACK_SEMITONES = new Set([1, 3, 6, 8, 10]);

  const ROOTS = [
    { semitone: 0, label: 'C', preferFlats: false },
    { semitone: 1, label: 'Db', preferFlats: true },
    { semitone: 2, label: 'D', preferFlats: false },
    { semitone: 3, label: 'Eb', preferFlats: true },
    { semitone: 4, label: 'E', preferFlats: false },
    { semitone: 5, label: 'F', preferFlats: true },
    { semitone: 6, label: 'F#', preferFlats: false },
    { semitone: 7, label: 'G', preferFlats: false },
    { semitone: 8, label: 'Ab', preferFlats: true },
    { semitone: 9, label: 'A', preferFlats: false },
    { semitone: 10, label: 'Bb', preferFlats: true },
    { semitone: 11, label: 'B', preferFlats: false }
  ];

  const MODES = {
    mayor: {
      nombre: 'Mayor',
      formula: 'T · T · S · T · T · T · S',
      intervals: [0, 2, 4, 5, 7, 9, 11],
      grados: ['I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii°'],
      notaAcordes: 'Tríadas diatónicas por grado (I – vii°)',
      diatonica: true
    },
    menor: {
      nombre: 'Menor natural',
      formula: 'T · S · T · T · S · T · T',
      intervals: [0, 2, 3, 5, 7, 8, 10],
      grados: ['i', 'ii°', 'III', 'iv', 'v', 'VI', 'VII'],
      notaAcordes: 'Tríadas diatónicas por grado (i – VII)',
      diatonica: true
    },
    dorica: {
      nombre: 'Dórica',
      formula: 'T · S · T · T · T · S · T',
      intervals: [0, 2, 3, 5, 7, 9, 10],
      grados: ['i', 'ii', 'III', 'IV', 'v', 'vi°', 'VII'],
      notaAcordes: 'Tríadas modales características (destaca IV mayor)',
      diatonica: true
    },
    pentatonicaMayor: {
      nombre: 'Pentatónica mayor',
      formula: 'T · T · 3m · T · 3m',
      intervals: [0, 2, 4, 7, 9],
      notaAcordes: 'Tríadas propias de la escala y acompañamientos de su tonalidad mayor',
      diatonica: false,
      acordesRef: [
        { grado: 'I', offset: 0, tipo: 'mayor', origen: 'En escala' },
        { grado: 'vi', offset: 9, tipo: 'menor', origen: 'En escala' },
        { grado: 'IV', offset: 5, tipo: 'mayor', origen: 'Tonalidad' },
        { grado: 'V', offset: 7, tipo: 'mayor', origen: 'Tonalidad' }
      ]
    },
    pentatonicaMenor: {
      nombre: 'Pentatónica menor',
      formula: '3m · T · T · 3m · T',
      intervals: [0, 3, 5, 7, 10],
      notaAcordes: 'Tríadas propias de la escala y acompañamientos de su tonalidad menor',
      diatonica: false,
      acordesRef: [
        { grado: 'i', offset: 0, tipo: 'menor', origen: 'En escala' },
        { grado: 'III', offset: 3, tipo: 'mayor', origen: 'En escala' },
        { grado: 'iv', offset: 5, tipo: 'menor', origen: 'Tonalidad' },
        { grado: 'v', offset: 7, tipo: 'menor', origen: 'Tonalidad' },
        { grado: 'VII', offset: 10, tipo: 'mayor', origen: 'Tonalidad' }
      ]
    }
  };

  const rootSelectorEl = document.getElementById('root-selector');
  const modeSelectorEl = document.getElementById('mode-selector');
  const escalaResumenEl = document.getElementById('escala-resumen');
  const escalaFormulaEl = document.getElementById('escala-formula');
  const escalaNotasEl = document.getElementById('escala-notas');
  const tecladoOctavaEl = document.getElementById('teclado-octava');
  const acordesNotaEl = document.getElementById('acordes-nota');
  const acordesGridEl = document.getElementById('acordes-grid');

  let activeRoot = ROOTS[0];
  let activeModeKey = 'mayor';

  function shouldUseFlats(root, modeKey) {
    if (root.preferFlats) return true;
    if ((modeKey === 'menor' || modeKey === 'pentatonicaMenor') && (root.semitone === 0 || root.semitone === 2 || root.semitone === 7)) {
      return true;
    }
    if (modeKey === 'dorica' && (root.semitone === 0 || root.semitone === 5 || root.semitone === 7)) {
      return true;
    }
    return false;
  }

  function noteName(semitone, useFlats) {
    const idx = ((semitone % 12) + 12) % 12;
    return useFlats ? NOTES_FLAT[idx] : NOTES_SHARP[idx];
  }

  function describeTriad(thirdInterval, fifthInterval) {
    if (thirdInterval === 4 && fifthInterval === 7) return { sufijo: '', tipo: 'Mayor' };
    if (thirdInterval === 3 && fifthInterval === 7) return { sufijo: 'm', tipo: 'Menor' };
    if (thirdInterval === 3 && fifthInterval === 6) return { sufijo: '°', tipo: 'Disminuido' };
    if (thirdInterval === 4 && fifthInterval === 8) return { sufijo: '+', tipo: 'Aumentado' };
    return { sufijo: '', tipo: 'Tríada' };
  }

  function buildChords(root, mode, useFlats) {
    if (mode.diatonica) {
      const scaleSemis = mode.intervals.map((iv) => (root.semitone + iv) % 12);
      return scaleSemis.map((chordRoot, i) => {
        const third = scaleSemis[(i + 2) % scaleSemis.length];
        const fifth = scaleSemis[(i + 4) % scaleSemis.length];
        const d3 = (third - chordRoot + 12) % 12;
        const d5 = (fifth - chordRoot + 12) % 12;
        const meta = describeTriad(d3, d5);
        return {
          grado: mode.grados[i],
          simbolo: noteName(chordRoot, useFlats) + meta.sufijo,
          tipo: meta.tipo,
          origen: '',
          notas: [
            noteName(chordRoot, useFlats),
            noteName(third, useFlats),
            noteName(fifth, useFlats)
          ]
        };
      });
    }

    return mode.acordesRef.map((ref) => {
      const chordRoot = (root.semitone + ref.offset) % 12;
      const d3 = ref.tipo === 'mayor' ? 4 : 3;
      const d5 = 7;
      const sufijo = ref.tipo === 'mayor' ? '' : 'm';
      return {
        grado: ref.grado,
        simbolo: noteName(chordRoot, useFlats) + sufijo,
        tipo: ref.tipo === 'mayor' ? 'Mayor' : 'Menor',
        origen: ref.origen,
        notas: [
          noteName(chordRoot, useFlats),
          noteName(chordRoot + d3, useFlats),
          noteName(chordRoot + d5, useFlats)
        ]
      };
    });
  }

  function renderScaleAndChords() {
    const mode = MODES[activeModeKey];
    const useFlats = shouldUseFlats(activeRoot, activeModeKey);
    const rootDisplay = noteName(activeRoot.semitone, useFlats);
    const scaleSemis = mode.intervals.map((iv) => (activeRoot.semitone + iv) % 12);
    const scaleSet = new Set(scaleSemis);

    escalaResumenEl.textContent = rootDisplay + ' ' + mode.nombre;
    escalaFormulaEl.textContent = mode.formula;
    acordesNotaEl.textContent = mode.notaAcordes;

    // Update active buttons
    rootSelectorEl.querySelectorAll('button').forEach((btn) => {
      const isAct = Number(btn.dataset.semitone) === activeRoot.semitone;
      btn.classList.toggle('is-active', isAct);
      btn.setAttribute('aria-pressed', String(isAct));
    });
    modeSelectorEl.querySelectorAll('button').forEach((btn) => {
      const isAct = btn.dataset.mode === activeModeKey;
      btn.classList.toggle('is-active', isAct);
      btn.setAttribute('aria-pressed', String(isAct));
    });

    // Render scale note chips
    escalaNotasEl.innerHTML = '';
    scaleSemis.forEach((semi, idx) => {
      const pill = document.createElement('div');
      pill.className = 'nota-pill' + (idx === 0 ? ' es-tonica' : '');
      pill.innerHTML =
        '<strong>' +
        noteName(semi, useFlats) +
        '</strong><small>' +
        (idx + 1) +
        '°</small>';
      escalaNotasEl.appendChild(pill);
    });

    // Render 1-octave keyboard strip
    tecladoOctavaEl.innerHTML = '';
    for (let s = 0; s < 12; s += 1) {
      const key = document.createElement('div');
      const classes = ['tecla'];
      if (BLACK_SEMITONES.has(s)) classes.push('es-sostenida');
      if (s === activeRoot.semitone) {
        classes.push('es-tonica');
      } else if (scaleSet.has(s)) {
        classes.push('en-escala');
      }
      key.className = classes.join(' ');
      key.textContent = noteName(s, useFlats);
      tecladoOctavaEl.appendChild(key);
    }

    // Render diatonic chords
    const chords = buildChords(activeRoot, mode, useFlats);
    acordesGridEl.innerHTML = '';
    chords.forEach((ch) => {
      const card = document.createElement('article');
      card.className = 'acorde-card';
      card.innerHTML =
        '<div class="acorde-grado"><span>' +
        ch.grado +
        '</span>' +
        (ch.origen ? '<span class="acorde-origen">' + ch.origen + '</span>' : '') +
        '</div>' +
        '<div class="acorde-nombre">' +
        ch.simbolo +
        '</div>' +
        '<div class="acorde-tipo">' +
        ch.tipo +
        '</div>' +
        '<div class="acorde-notas">' +
        ch.notas.join(' · ') +
        '</div>';
      acordesGridEl.appendChild(card);
    });
  }

  function initSelectors() {
    ROOTS.forEach((root) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'nota-btn adaptive';
      btn.dataset.semitone = String(root.semitone);
      btn.textContent = root.label;
      btn.addEventListener('click', () => {
        activeRoot = root;
        renderScaleAndChords();
      });
      rootSelectorEl.appendChild(btn);
    });

    Object.entries(MODES).forEach(([key, meta]) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'modo-btn adaptive';
      btn.dataset.mode = key;
      btn.textContent = meta.nombre;
      btn.addEventListener('click', () => {
        activeModeKey = key;
        renderScaleAndChords();
      });
      modeSelectorEl.appendChild(btn);
    });
  }

  initSelectors();
  renderDelayTable(bpmActual);
  renderScaleAndChords();
})();
