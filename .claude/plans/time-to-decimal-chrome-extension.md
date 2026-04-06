# Plan: Time to Decimal Calculator — Chrome Extension

## Context
Create a Chrome Extension that converts time (hh:mm:ss) to decimal hours, decimal minutes, and total seconds. The extension popup appears when the user clicks the icon, accepts 3 inputs (hh, mm, ss), and displays results rounded to 2 decimal places. The design should be **modern with a card-based UI**. All code must be original (no copyright issues).

## File Structure
```
/var/www/html/time-to-decimal-calculator/
├── manifest.json       # Chrome Extension manifest v3
├── popup.html          # Popup UI structure
├── popup.css           # Modern card-based styling
├── popup.js            # Conversion logic & DOM interaction
└── icons/
    ├── icon16.png      # 16x16 toolbar icon
    ├── icon48.png      # 48x48 extensions page icon
    └── icon128.png     # 128x128 store icon
```

## File Details

### 1. `manifest.json`
- `manifest_version`: 3
- `name`: "Time to Decimal Calculator"
- `version`: "1.0.0"
- `description`: "Convert time (hh:mm:ss) to decimal hours, minutes, and seconds"
- `action.default_popup`: "popup.html"
- `permissions`: none needed (pure popup calculator)

### 2. `popup.html`
Structure (top to bottom):
1. **Header** — Gradient banner with title "Time to Decimal Calculator"
2. **Input Card** — Card with 3 number inputs (hh : mm : ss), Calculate & Clear buttons
3. **Results Card** (hidden until calculated) — 3 result items showing decimal hours, minutes, seconds with individual mini-cards for each result
4. **Summary Card** — "For the entered time: HH:MM:SS" with human-readable breakdown
5. **Steps Cards** — 3 collapsible/expandable cards showing step-by-step conversion for hours, minutes, seconds
6. **Info Card** — "How to Convert Time to Decimal" educational reference (collapsible)

### 3. `popup.css` — Modern Card-Based Design
- **Width**: 400px
- **Font**: Inter/system font stack
- **Theme**: Clean white background, subtle shadows, rounded corners
- **Cards**: `background: #fff`, `border-radius: 12px`, `box-shadow: 0 2px 8px rgba(0,0,0,0.08)`, `padding: 20px`, `margin: 12px`
- **Header**: Gradient background (e.g., `linear-gradient(135deg, #667eea, #764ba2)`) with white text
- **Inputs**: Large centered number inputs with subtle borders, colon separators
- **Buttons**: Rounded, primary button with gradient, clear button outlined
- **Result mini-cards**: Each result in its own card with an icon/label, large bold number, and unit label — flexbox row layout
- **Step cards**: Expandable sections with chevron toggle, monospace formulas inside
- **Colors**: Primary gradient `#667eea → #764ba2`, surface `#f8fafc`, text `#1e293b`, muted `#64748b`
- **Transitions**: Smooth show/hide animations for results

### 4. `popup.js`
**Core conversion function:**
```js
function convertTimeToDecimal(hours, minutes, seconds) {
    return {
        decimalHours:   round6(hours + (minutes / 60) + (seconds / 3600)),
        decimalMinutes: round6((hours * 60) + minutes + (seconds / 60)),
        totalSeconds:   round6((hours * 3600) + (minutes * 60) + seconds)
    };
}
```

**Features:**
- `round6()` — `parseFloat(value.toFixed(2))` to round to 2 decimal places, strip trailing zeros
- Validation: hh ≥ 0, mm 0–59, ss 0–59, empty treated as 0
- Step-by-step explanation generation with intermediate values
- Enter key triggers calculate
- Auto-tab: after 2 digits in hh → focus mm, after 2 digits in mm → focus ss
- Collapsible step sections toggle

### 5. Icons
- Generate simple clock-style SVG icons, export as PNG at 16/48/128px
- Solid color matching the primary gradient theme

## Conversion Logic
- **Hours**: `h + (m/60) + (s/3600)`
- **Minutes**: `(h×60) + m + (s/60)`
- **Seconds**: `(h×3600) + (m×60) + s`
- Round to 2 decimal places, strip trailing zeros

## Verification
| Input | Hours | Minutes | Seconds |
|-------|-------|---------|---------|
| 2:45:45 | 2.76 | 165.75 | 9945 |
| 1:30:00 | 1.5 | 90 | 5400 |
| 0:15:30 | 0.26 | 15.5 | 930 |
| 0:00:01 | 0 | 0.02 | 1 |
| 7:40:00 | 7.67 | 460 | 27600 |

## Testing
1. Load as unpacked extension at `chrome://extensions`
2. Click extension icon → popup appears
3. Enter 2, 45, 45 → verify results match expected values
4. Test Clear button resets everything
5. Test Enter key triggers calculation
6. Test edge cases: all zeros, empty fields, max values
