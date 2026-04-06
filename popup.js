// ========================================
// Time to Decimal Calculator - Popup Logic
// ========================================

(function () {
  'use strict';

  // DOM references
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

  // Round to at most 2 decimal places, strip trailing zeros
  function round6(value) {
    return parseFloat(value.toFixed(2));
  }

  // Pad number to 2 digits
  function pad2(num) {
    return String(num).padStart(2, '0');
  }

  // Core conversion
  function convertTimeToDecimal(hours, minutes, seconds) {
    return {
      decimalHours: round6(hours + (minutes / 60) + (seconds / 3600)),
      decimalMinutes: round6((hours * 60) + minutes + (seconds / 60)),
      totalSeconds: round6((hours * 3600) + (minutes * 60) + seconds)
    };
  }

  // Validate inputs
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

  // Build step-by-step explanation for hours
  function buildHoursSteps(hh, mm, ss, result) {
    const minPart = round6(mm / 60);
    const secPart = round6(ss / 3600);

    return `
      <span class="step-line">${hh} hours is ${hh} hours &times; (1 hour / 1 hour) = <strong>${hh} hours</strong></span>
      <span class="step-line">${mm} minutes is ${mm} minutes &times; (1 hour / 60 minutes) = ${mm}/60 hours = <strong>${minPart} hours</strong></span>
      <span class="step-line">${ss} seconds is ${ss} seconds &times; (1 hour / 3600 seconds) = ${ss}/3600 hours = <strong>${secPart} hours</strong></span>
      <div class="step-separator"></div>
      <span class="step-line formula">${hh} + ${minPart} + ${secPart}</span>
      <span class="step-line result">= ${result.decimalHours} hours</span>
    `;
  }

  // Build step-by-step explanation for minutes
  function buildMinutesSteps(hh, mm, ss, result) {
    const hourPart = round6(hh * 60);
    const secPart = round6(ss / 60);

    return `
      <span class="step-line">${hh} hours is ${hh} hours &times; (60 minutes / 1 hour) = ${hh} &times; 60 = <strong>${hourPart} minutes</strong></span>
      <span class="step-line">${mm} minutes is ${mm} minutes &times; (1 minute / 1 minute) = <strong>${mm} minutes</strong></span>
      <span class="step-line">${ss} seconds is ${ss} seconds &times; (1 minute / 60 seconds) = ${ss}/60 = <strong>${secPart} minutes</strong></span>
      <div class="step-separator"></div>
      <span class="step-line formula">${hourPart} + ${mm} + ${secPart}</span>
      <span class="step-line result">= ${result.decimalMinutes} minutes</span>
    `;
  }

  // Build step-by-step explanation for seconds
  function buildSecondsSteps(hh, mm, ss, result) {
    const hourPart = round6(hh * 3600);
    const minPart = round6(mm * 60);

    return `
      <span class="step-line">${hh} hours is ${hh} hours &times; (3600 seconds / 1 hour) = ${hh} &times; 3600 = <strong>${hourPart} seconds</strong></span>
      <span class="step-line">${mm} minutes is ${mm} minutes &times; (60 seconds / 1 minute) = ${mm} &times; 60 = <strong>${minPart} seconds</strong></span>
      <span class="step-line">${ss} seconds is ${ss} seconds &times; (1 second / 1 second) = <strong>${ss} seconds</strong></span>
      <div class="step-separator"></div>
      <span class="step-line formula">${hourPart} + ${minPart} + ${ss}</span>
      <span class="step-line result">= ${result.totalSeconds} seconds</span>
    `;
  }

  // Display results
  function displayResults(hh, mm, ss) {
    const result = convertTimeToDecimal(hh, mm, ss);

    // Result values
    resultHours.textContent = result.decimalHours;
    resultMinutes.textContent = result.decimalMinutes;
    resultSeconds.textContent = result.totalSeconds;

    // Summary
    summaryTime.textContent = `${pad2(hh)}:${pad2(mm)}:${pad2(ss)}`;
    summaryExpanded.textContent = `${hh} hours ${mm} minutes ${ss} seconds`;

    // Steps
    stepHoursContent.innerHTML = buildHoursSteps(hh, mm, ss, result);
    stepMinutesContent.innerHTML = buildMinutesSteps(hh, mm, ss, result);
    stepSecondsContent.innerHTML = buildSecondsSteps(hh, mm, ss, result);

    // Show results
    resultsSection.classList.remove('hidden');
  }

  // Clear everything
  function clearAll() {
    hhInput.value = '';
    mmInput.value = '';
    ssInput.value = '';
    hhInput.classList.remove('invalid');
    mmInput.classList.remove('invalid');
    ssInput.classList.remove('invalid');
    resultsSection.classList.add('hidden');
    hhInput.focus();
  }

  // Calculate button click
  calculateBtn.addEventListener('click', function () {
    const { valid, hh, mm, ss } = validateInputs();
    if (valid) {
      displayResults(hh, mm, ss);
    }
  });

  // Clear button click
  clearBtn.addEventListener('click', clearAll);

  // Enter key triggers calculate
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
      calculateBtn.click();
    }
  });

  // Auto-tab: move focus after 2 digits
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

  // Collapsible sections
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

  // Initialize: focus on hours input
  hhInput.focus();
})();
