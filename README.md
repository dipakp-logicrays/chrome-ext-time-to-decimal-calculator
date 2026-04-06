# Time to Decimal Calculator - Chrome Extension

A modern Chrome extension that converts time in **hh:mm:ss** format to decimal hours, decimal minutes, and total seconds.

## Overview

Time to Decimal Calculator allows you to quickly convert any time value (hours, minutes, seconds) into its decimal equivalent. Whether you need decimal hours for timesheets, decimal minutes for project tracking, or total seconds for calculations, this extension provides instant results right from your browser toolbar.

## Features

- **Instant Conversion** — Enter hours, minutes, and seconds to get decimal hours, decimal minutes, and total seconds
- **Step-by-Step Breakdown** — Collapsible sections showing the full math behind each conversion
- **Modern Card-Based UI** — Clean, intuitive design with gradient theme and smooth animations
- **Smart Input** — Auto-tab between fields, Enter key to calculate, input validation
- **Lightweight** — No external dependencies, no permissions required, pure HTML/CSS/JS

## How to Install

1. Download or clone this repository
2. Open Chrome and navigate to `chrome://extensions`
3. Enable **Developer mode** using the toggle in the top-right corner
4. Click **Load unpacked**
5. Select the `time-to-decimal-calculator` folder
6. The extension icon will appear in your Chrome toolbar

## How to Use

1. Click the extension icon in the Chrome toolbar
2. Enter the time values in the three input fields:
   - **hh** — Hours (0 or more)
   - **mm** — Minutes (0-59)
   - **ss** — Seconds (0-59)
3. Click **Calculate** (or press Enter)
4. View the results:
   - Decimal hours
   - Decimal minutes
   - Total seconds
5. Expand the step cards to see the detailed conversion math
6. Click **Clear** to reset all fields

## Conversion Formulas

**Decimal Hours:**
```
hours + (minutes / 60) + (seconds / 3600)
```

**Decimal Minutes:**
```
(hours x 60) + minutes + (seconds / 60)
```

**Total Seconds:**
```
(hours x 3600) + (minutes x 60) + seconds
```

All results are rounded to 2 decimal places.

## Example

For an input of **2 hours, 45 minutes, 45 seconds** (02:45:45):

| Unit | Calculation | Result |
|------|-------------|--------|
| Hours | 2 + (45/60) + (45/3600) | **2.76 hours** |
| Minutes | (2 x 60) + 45 + (45/60) | **165.75 minutes** |
| Seconds | (2 x 3600) + (45 x 60) + 45 | **9945 seconds** |

## Project Structure

```
time-to-decimal-calculator/
├── manifest.json       # Chrome Extension manifest (v3)
├── popup.html          # Popup UI structure
├── popup.css           # Modern card-based styling
├── popup.js            # Conversion logic and DOM interaction
├── README.md           # Project documentation
└── icons/
    ├── icon16.png      # Toolbar icon
    ├── icon48.png      # Extensions page icon
    └── icon128.png     # Chrome Web Store icon
```

## Icon Design

The extension icon features a **clock face with a decimal symbol (.0)** on a blue rounded-square background, representing the core concept of converting time to decimal format.

**Design Elements:**
- **Background** — Rounded rectangle with the extension's primary blue color (`#667eea`)
- **Clock** — White outlined clock face with hour and minute hands showing ~10:10
- **Decimal Symbol** — ".0" text in the bottom-right corner, representing decimal output

**How the icons were generated:**

The icons are created using [ImageMagick](https://imagemagick.org/) via the `convert` command. The 128px master icon is built in layers, then resized for smaller variants:

```bash
# 1. Create 128px master icon with layered compositing
convert -size 128x128 xc:none \
  # Layer 1: Blue rounded rectangle background
  \( -size 128x128 xc:none \
     -fill "rgba(102,126,234,1)" -draw "roundrectangle 4,4,123,123,24,24" \
  \) -composite \
  # Layer 2: White clock face (circle + hands)
  \( -size 128x128 xc:none \
     -fill none -stroke white -strokewidth 4 \
     -draw "circle 52,52 52,22" \
     -fill none -stroke white -strokewidth 3 \
     -draw "line 52,32 52,52" \
     -draw "line 52,52 66,58" \
  \) -composite \
  # Layer 3: Decimal symbol ".0"
  \( -size 128x128 xc:none \
     -fill white -font Helvetica-Bold -pointsize 28 \
     -draw "text 72,108 '.0'" \
  \) -composite \
  icons/icon128.png

# 2. Resize master icon for smaller variants
convert icons/icon128.png -resize 48x48 icons/icon48.png
convert icons/icon128.png -resize 16x16 icons/icon16.png
```

**To regenerate icons** (requires ImageMagick installed):
```bash
cd /var/www/html/time-to-decimal-calculator/icons
# Run the commands above
```

## Tech Stack

- **Chrome Extension Manifest V3**
- **HTML5** — Semantic markup
- **CSS3** — Custom properties, flexbox, gradients, animations
- **Vanilla JavaScript** — No frameworks or libraries

## Browser Compatibility

- Google Chrome (v88+)
- Microsoft Edge (Chromium-based)
- Other Chromium-based browsers (Brave, Opera, Vivaldi)

## License

This project is open source and available for personal and commercial use.
