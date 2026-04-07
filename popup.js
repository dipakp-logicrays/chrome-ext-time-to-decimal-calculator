// ========================================
// Time to Decimal Calculator - Popup Logic
// ========================================

(function () {
  'use strict';

  // DOM references - Time to Decimal
  const hhInput = document.getElementById('hh');
  const mmInput = document.getElementById('mm');
  const ssInput = document.getElementById('ss');
  const calculateBtn = document.getElementById('calculateBtn');
  const clearBtn = document.getElementById('clearBtn');
  const resultsSection = document.getElementById('results');
  const resultHours = document.getElementById('resultHours');
  const resultMinutes = document.getElementById('resultMinutes');
  const resultSeconds = document.getElementById('resultSeconds');
  const summaryTime = document.getElementById('summaryTime');
  const summaryExpanded = document.getElementById('summaryExpanded');
  const stepHoursContent = document.getElementById('stepHoursContent');
  const stepMinutesContent = document.getElementById('stepMinutesContent');
  const stepSecondsContent = document.getElementById('stepSecondsContent');

  // DOM references - Decimal to Time
  const decimalValueInput = document.getElementById('decimalValue');
  const decimalUnitSelect = document.getElementById('decimalUnit');
  const reverseCalculateBtn = document.getElementById('reverseCalculateBtn');
  const reverseClearBtn = document.getElementById('reverseClearBtn');
  const reverseResults = document.getElementById('reverseResults');
  const reverseTimeValue = document.getElementById('reverseTimeValue');
  const reverseTimeExpanded = document.getElementById('reverseTimeExpanded');
  const reverseResultHours = document.getElementById('reverseResultHours');
  const reverseResultMinutes = document.getElementById('reverseResultMinutes');
  const reverseResultSeconds = document.getElementById('reverseResultSeconds');

  // DOM references - Mode
  const modeTabs = document.querySelectorAll('.mode-tab');
  const timeToDecimalInput = document.getElementById('timeToDecimalInput');
  const decimalToTimeInput = document.getElementById('decimalToTimeInput');

  // DOM references - Settings
  const settingsToggle = document.getElementById('settingsToggle');
  const settingsPanel = document.getElementById('settingsPanel');
  const settingsClose = document.getElementById('settingsClose');
  const settingTheme = document.getElementById('settingTheme');
  const settingPrecision = document.getElementById('settingPrecision');
  const settingAutoPaste = document.getElementById('settingAutoPaste');
  const settingRemember = document.getElementById('settingRemember');

  // Current mode
  let currentMode = 'time-to-decimal';

  // ---- Settings Management ----
  const defaultSettings = {
    theme: 'light',
    precision: 2,
    autoPaste: true,
    remember: true
  };

  let settings = Object.assign({}, defaultSettings);

  function loadSettings() {
    var raw = localStorage.getItem('tdc-settings');
    if (raw) {
      try {
        var saved = JSON.parse(raw);
        settings = Object.assign({}, defaultSettings, saved);
      } catch (e) {
        settings = Object.assign({}, defaultSettings);
      }
    }
    applySettings();
    syncSettingsUI();
  }

  function saveSettings() {
    localStorage.setItem('tdc-settings', JSON.stringify(settings));
  }

  function applySettings() {
    // Theme
    document.documentElement.setAttribute('data-theme', settings.theme);
  }

  function syncSettingsUI() {
    settingTheme.value = settings.theme;
    settingPrecision.value = settings.precision;
    settingAutoPaste.checked = settings.autoPaste;
    settingRemember.checked = settings.remember;
  }

  loadSettings();

  // Settings panel toggle
  settingsToggle.addEventListener('click', function () {
    settingsPanel.classList.toggle('hidden');
  });

  settingsClose.addEventListener('click', function () {
    settingsPanel.classList.add('hidden');
  });

  // Settings change handlers
  settingTheme.addEventListener('change', function () {
    settings.theme = settingTheme.value;
    applySettings();
    saveSettings();
  });

  settingPrecision.addEventListener('change', function () {
    settings.precision = parseInt(settingPrecision.value, 10);
    saveSettings();
    // Re-calculate if results are visible
    if (currentMode === 'time-to-decimal' && !resultsSection.classList.contains('hidden')) {
      var hh = parseInt(hhInput.value, 10) || 0;
      var mm = parseInt(mmInput.value, 10) || 0;
      var ss = parseInt(ssInput.value, 10) || 0;
      displayResults(hh, mm, ss);
    } else if (currentMode === 'decimal-to-time' && !reverseResults.classList.contains('hidden')) {
      var val = parseFloat(decimalValueInput.value);
      if (!isNaN(val)) displayReverseResults(val, decimalUnitSelect.value);
    }
  });

  settingAutoPaste.addEventListener('change', function () {
    settings.autoPaste = settingAutoPaste.checked;
    saveSettings();
  });

  settingRemember.addEventListener('change', function () {
    settings.remember = settingRemember.checked;
    saveSettings();
    if (!settings.remember) {
      clearState();
    }
  });

  // ---- State Persistence ----
  function saveState() {
    if (!settings.remember) return;
    var state = {
      mode: currentMode,
      hh: hhInput.value,
      mm: mmInput.value,
      ss: ssInput.value,
      hasResults: !resultsSection.classList.contains('hidden'),
      decimalValue: decimalValueInput.value,
      decimalUnit: decimalUnitSelect.value,
      hasReverseResults: !reverseResults.classList.contains('hidden')
    };
    localStorage.setItem('tdc-state', JSON.stringify(state));
  }

  function clearState() {
    localStorage.removeItem('tdc-state');
  }

  function restoreState() {
    if (!settings.remember) return;
    var raw = localStorage.getItem('tdc-state');
    if (!raw) return;
    try {
      var state = JSON.parse(raw);

      // Restore mode
      if (state.mode && state.mode !== currentMode) {
        currentMode = state.mode;
        modeTabs.forEach(function (t) {
          t.classList.toggle('active', t.getAttribute('data-mode') === currentMode);
        });
        if (currentMode === 'decimal-to-time') {
          timeToDecimalInput.classList.add('hidden');
          decimalToTimeInput.classList.remove('hidden');
        } else {
          timeToDecimalInput.classList.remove('hidden');
          decimalToTimeInput.classList.add('hidden');
        }
      }

      // Restore time-to-decimal inputs & results
      if (state.hh) hhInput.value = state.hh;
      if (state.mm) mmInput.value = state.mm;
      if (state.ss) ssInput.value = state.ss;
      if (state.hasResults) {
        var hh = parseInt(state.hh, 10) || 0;
        var mm = parseInt(state.mm, 10) || 0;
        var ss = parseInt(state.ss, 10) || 0;
        displayResults(hh, mm, ss);
      }

      // Restore decimal-to-time inputs & results
      if (state.decimalValue) decimalValueInput.value = state.decimalValue;
      if (state.decimalUnit) decimalUnitSelect.value = state.decimalUnit;
      if (state.hasReverseResults && state.decimalValue) {
        displayReverseResults(parseFloat(state.decimalValue), state.decimalUnit);
      }

      // Show correct results section based on mode
      if (currentMode === 'time-to-decimal') {
        reverseResults.classList.add('hidden');
      } else {
        resultsSection.classList.add('hidden');
      }
    } catch (e) {
      // Ignore corrupt state
    }
  }

  // ---- Mode Switching ----
  modeTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      const mode = tab.getAttribute('data-mode');
      if (mode === currentMode) return;
      currentMode = mode;

      modeTabs.forEach(function (t) { t.classList.remove('active'); });
      tab.classList.add('active');

      if (mode === 'time-to-decimal') {
        timeToDecimalInput.classList.remove('hidden');
        decimalToTimeInput.classList.add('hidden');
        reverseResults.classList.add('hidden');
        hhInput.focus();
      } else {
        timeToDecimalInput.classList.add('hidden');
        decimalToTimeInput.classList.remove('hidden');
        resultsSection.classList.add('hidden');
        decimalValueInput.focus();
      }
      saveState();
    });
  });

  // ---- Utility Functions ----
  function roundN(value) {
    return parseFloat(value.toFixed(settings.precision));
  }

  function pad2(num) {
    return String(num).padStart(2, '0');
  }

  // ---- Time to Decimal Conversion ----
  function convertTimeToDecimal(hours, minutes, seconds) {
    return {
      decimalHours: roundN(hours + (minutes / 60) + (seconds / 3600)),
      decimalMinutes: roundN((hours * 60) + minutes + (seconds / 60)),
      totalSeconds: roundN((hours * 3600) + (minutes * 60) + seconds)
    };
  }

  function validateInputs() {
    let valid = true;
    const hh = parseInt(hhInput.value, 10) || 0;
    const mm = parseInt(mmInput.value, 10) || 0;
    const ss = parseInt(ssInput.value, 10) || 0;

    hhInput.classList.remove('invalid');
    mmInput.classList.remove('invalid');
    ssInput.classList.remove('invalid');

    if (hh < 0) {
      hhInput.classList.add('invalid');
      valid = false;
    }
    if (mm < 0 || mm > 59) {
      mmInput.classList.add('invalid');
      valid = false;
    }
    if (ss < 0 || ss > 59) {
      ssInput.classList.add('invalid');
      valid = false;
    }

    return { valid, hh, mm, ss };
  }

  function buildHoursSteps(hh, mm, ss, result) {
    const minPart = roundN(mm / 60);
    const secPart = roundN(ss / 3600);

    return `
      <span class="step-line">${hh} hours is ${hh} hours &times; (1 hour / 1 hour) = <strong>${hh} hours</strong></span>
      <span class="step-line">${mm} minutes is ${mm} minutes &times; (1 hour / 60 minutes) = ${mm}/60 hours = <strong>${minPart} hours</strong></span>
      <span class="step-line">${ss} seconds is ${ss} seconds &times; (1 hour / 3600 seconds) = ${ss}/3600 hours = <strong>${secPart} hours</strong></span>
      <div class="step-separator"></div>
      <span class="step-line formula">${hh} + ${minPart} + ${secPart}</span>
      <span class="step-line result">= ${result.decimalHours} hours</span>
    `;
  }

  function buildMinutesSteps(hh, mm, ss, result) {
    const hourPart = roundN(hh * 60);
    const secPart = roundN(ss / 60);

    return `
      <span class="step-line">${hh} hours is ${hh} hours &times; (60 minutes / 1 hour) = ${hh} &times; 60 = <strong>${hourPart} minutes</strong></span>
      <span class="step-line">${mm} minutes is ${mm} minutes &times; (1 minute / 1 minute) = <strong>${mm} minutes</strong></span>
      <span class="step-line">${ss} seconds is ${ss} seconds &times; (1 minute / 60 seconds) = ${ss}/60 = <strong>${secPart} minutes</strong></span>
      <div class="step-separator"></div>
      <span class="step-line formula">${hourPart} + ${mm} + ${secPart}</span>
      <span class="step-line result">= ${result.decimalMinutes} minutes</span>
    `;
  }

  function buildSecondsSteps(hh, mm, ss, result) {
    const hourPart = roundN(hh * 3600);
    const minPart = roundN(mm * 60);

    return `
      <span class="step-line">${hh} hours is ${hh} hours &times; (3600 seconds / 1 hour) = ${hh} &times; 3600 = <strong>${hourPart} seconds</strong></span>
      <span class="step-line">${mm} minutes is ${mm} minutes &times; (60 seconds / 1 minute) = ${mm} &times; 60 = <strong>${minPart} seconds</strong></span>
      <span class="step-line">${ss} seconds is ${ss} seconds &times; (1 second / 1 second) = <strong>${ss} seconds</strong></span>
      <div class="step-separator"></div>
      <span class="step-line formula">${hourPart} + ${minPart} + ${ss}</span>
      <span class="step-line result">= ${result.totalSeconds} seconds</span>
    `;
  }

  function displayResults(hh, mm, ss) {
    const result = convertTimeToDecimal(hh, mm, ss);

    resultHours.textContent = result.decimalHours;
    resultMinutes.textContent = result.decimalMinutes;
    resultSeconds.textContent = result.totalSeconds;

    summaryTime.textContent = `${pad2(hh)}:${pad2(mm)}:${pad2(ss)}`;
    summaryExpanded.textContent = `${hh} hours ${mm} minutes ${ss} seconds`;

    stepHoursContent.innerHTML = buildHoursSteps(hh, mm, ss, result);
    stepMinutesContent.innerHTML = buildMinutesSteps(hh, mm, ss, result);
    stepSecondsContent.innerHTML = buildSecondsSteps(hh, mm, ss, result);

    resultsSection.classList.remove('hidden');
    saveState();
  }

  function clearAll() {
    hhInput.value = '';
    mmInput.value = '';
    ssInput.value = '';
    hhInput.classList.remove('invalid');
    mmInput.classList.remove('invalid');
    ssInput.classList.remove('invalid');
    resultsSection.classList.add('hidden');
    clearState();
    hhInput.focus();
  }

  calculateBtn.addEventListener('click', function () {
    const { valid, hh, mm, ss } = validateInputs();
    if (valid) {
      displayResults(hh, mm, ss);
    }
  });

  clearBtn.addEventListener('click', clearAll);

  // ---- Decimal to Time (Reverse) Conversion ----
  function convertDecimalToTime(value, unit) {
    let totalSeconds;
    if (unit === 'hours') {
      totalSeconds = Math.round(value * 3600);
    } else if (unit === 'minutes') {
      totalSeconds = Math.round(value * 60);
    } else {
      totalSeconds = Math.round(value);
    }

    const hh = Math.floor(totalSeconds / 3600);
    const mm = Math.floor((totalSeconds % 3600) / 60);
    const ss = totalSeconds % 60;

    return { hh, mm, ss, totalSeconds };
  }

  function displayReverseResults(value, unit) {
    const time = convertDecimalToTime(value, unit);

    reverseTimeValue.textContent = `${pad2(time.hh)}:${pad2(time.mm)}:${pad2(time.ss)}`;
    reverseTimeExpanded.textContent = `${time.hh} hours ${time.mm} minutes ${time.ss} seconds`;

    const decResult = convertTimeToDecimal(time.hh, time.mm, time.ss);
    reverseResultHours.textContent = decResult.decimalHours;
    reverseResultMinutes.textContent = decResult.decimalMinutes;
    reverseResultSeconds.textContent = decResult.totalSeconds;

    reverseResults.classList.remove('hidden');
    saveState();
  }

  reverseCalculateBtn.addEventListener('click', function () {
    const value = parseFloat(decimalValueInput.value);
    if (isNaN(value) || value < 0) return;
    displayReverseResults(value, decimalUnitSelect.value);
  });

  reverseClearBtn.addEventListener('click', function () {
    decimalValueInput.value = '';
    reverseResults.classList.add('hidden');
    clearState();
    decimalValueInput.focus();
  });

  // ---- Enter Key ----
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
      if (currentMode === 'time-to-decimal') {
        calculateBtn.click();
      } else {
        reverseCalculateBtn.click();
      }
    }
  });

  // ---- Auto-tab ----
  function autoTab(currentInput, nextInput) {
    currentInput.addEventListener('input', function (e) {
      if (e.inputType === 'insertText' && currentInput.value.length >= 2 && nextInput) {
        nextInput.focus();
        nextInput.select();
      }
    });
  }

  autoTab(hhInput, mmInput);
  autoTab(mmInput, ssInput);

  // ---- Paste Detection ----
  function parseTimeString(str) {
    str = str.trim();
    var match = str.match(/^(\d{1,3}):(\d{1,2})(?::(\d{1,2}))?$/);
    if (!match) return null;

    var hh = parseInt(match[1], 10);
    var mm = parseInt(match[2], 10);
    var ss = match[3] ? parseInt(match[3], 10) : 0;

    if (mm > 59 || ss > 59) return null;

    return { hh: hh, mm: mm, ss: ss };
  }

  document.addEventListener('paste', function (e) {
    if (currentMode !== 'time-to-decimal') return;
    if (!settings.autoPaste) return;

    var text = (e.clipboardData || window.clipboardData).getData('text');
    var parsed = parseTimeString(text);
    if (!parsed) return;

    e.preventDefault();

    hhInput.value = parsed.hh;
    mmInput.value = parsed.mm;
    ssInput.value = parsed.ss;

    displayResults(parsed.hh, parsed.mm, parsed.ss);
  });

  // ---- Copy Buttons ----
  document.querySelectorAll('.copy-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var targetId = btn.getAttribute('data-copy-target');
      var targetEl = document.getElementById(targetId);
      if (!targetEl) return;

      navigator.clipboard.writeText(targetEl.textContent).then(function () {
        btn.classList.add('copied');
        var originalHTML = btn.innerHTML;
        btn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>';
        setTimeout(function () {
          btn.classList.remove('copied');
          btn.innerHTML = originalHTML;
        }, 1500);
      });
    });
  });

  // ---- Collapsible Sections ----
  document.querySelectorAll('.step-header').forEach(function (header) {
    header.addEventListener('click', function () {
      const targetId = header.getAttribute('data-target');
      const content = document.getElementById(targetId);
      if (!content) return;

      const isCollapsed = content.classList.contains('collapsed');
      if (isCollapsed) {
        content.classList.remove('collapsed');
        header.classList.add('active');
      } else {
        content.classList.add('collapsed');
        header.classList.remove('active');
      }
    });
  });

  // ---- Initialize ----
  restoreState();
  if (currentMode === 'time-to-decimal') {
    hhInput.focus();
  } else {
    decimalValueInput.focus();
  }
})();
