# Changelog

All notable changes to the Time to Decimal Calculator Chrome Extension will be documented in this file.

## [1.1.0] - 2026-04-07

### Added
- **Dark/Light Mode**: Theme toggle via Settings panel, preference saved in localStorage
- **Reverse Conversion**: New "Decimal → Time" tab to convert decimal hours/minutes/seconds back to hh:mm:ss format
- **Smart Paste Detection**: Paste time strings like `2:45` or `02:45:30` to auto-fill and calculate instantly
- **Copy to Clipboard**: Copy buttons on every result row with checkmark confirmation
- **State Persistence**: Inputs and results are preserved when popup is closed (until user clicks Clear)
- **Settings Panel**: Gear icon in header opens settings with options for:
  - Theme (Light / Dark)
  - Decimal Precision (2, 4, or 6 places)
  - Auto-calculate on Paste (On/Off)
  - Remember Last Calculation (On/Off)
- **Mode Tabs**: Tab switcher between "Time → Decimal" and "Decimal → Time" modes

### Changed
- Rounding function now respects user-selected precision (2, 4, or 6 decimal places)
- Header redesigned with settings gear icon replacing standalone theme toggle

## [1.0.0] - Initial Release

### Features
- Convert time in hh:mm:ss format to decimal hours, decimal minutes, and total seconds
- Step-by-step calculation breakdown with collapsible cards
- Summary card showing input time in both formats
- Educational "How to Convert Time to Decimal" info card
- Smart input handling with auto-tab between fields
- Enter key to trigger calculation
- Input validation (minutes/seconds 0-59, hours unlimited)
- Clear button to reset all fields
- Smooth animations and visual feedback
- Responsive popup design (400px wide)
- Zero external dependencies
