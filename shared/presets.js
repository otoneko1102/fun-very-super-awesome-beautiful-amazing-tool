const PRESETS = [
  {
    name: "ダークモード",
    swatch: "#3b82f6",
    css: `/* dark */
html,
body {
  background: #0f1117 !important;
  color: #e2e8f0 !important;
  font-family:
    -apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans JP", sans-serif !important;
  font-size: 16px !important;
  line-height: 1.75 !important;
  margin: 0 !important;
  padding: 20px !important;
  max-width: 800px !important;
}

h4 {
  font-size: 0.8em !important;
  color: #64748b !important;
  font-weight: 500 !important;
  letter-spacing: 0.04em !important;
  margin: 0 0 6px !important;
  border: none !important;
}

h5 {
  font-size: 0.9em !important;
  font-weight: 600 !important;
  margin: 16px 0 4px !important;
}

span#time {
  display: inline-block !important;
  background: #1e2533 !important;
  color: #93c5fd !important;
  font-size: 0.8em !important;
  font-weight: 600 !important;
  padding: 4px 12px !important;
  border-radius: 20px !important;
  border: 1px solid #2d4a6a !important;
  margin-bottom: 14px !important;
  font-variant-numeric: tabular-nums !important;
}

.prob#problem {
  background: #161d2e !important;
  border: none !important;
  border-left: 4px solid #3b82f6 !important;
  border-radius: 0 10px 10px 0 !important;
  padding: 20px 22px !important;
  margin: 14px 0 !important;
  line-height: 2 !important;
  font-size: 1.05em !important;
  color: #e2e8f0 !important;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.3) !important;
}

#choices {
  margin: 18px 0 !important;
}

div.choice {
  display: flex !important;
  align-items: center !important;
  background: #1a2235 !important;
  border: 1px solid #2a3550 !important;
  border-radius: 10px !important;
  margin: 8px 0 !important;
  padding: 14px 18px !important;
  cursor: pointer !important;
  transition:
    background 0.15s,
    border-color 0.15s,
    transform 0.1s !important;
  user-select: none !important;
}

div.choice:hover {
  background: #202c45 !important;
  border-color: #3b82f6 !important;
  transform: translateX(4px) !important;
}

div.choice > span.choice:first-child {
  background: #1e3a5f !important;
  color: #93c5fd !important;
  border-radius: 6px !important;
  min-width: 32px !important;
  width: 32px !important;
  height: 32px !important;
  line-height: 32px !important;
  text-align: center !important;
  font-weight: 700 !important;
  font-size: 0.95em !important;
  flex-shrink: 0 !important;
  display: inline-block !important;
}

div.choice > span.choice:last-child {
  color: #cbd5e1 !important;
  margin-left: 14px !important;
  font-size: 1em !important;
}

div.choice > span.choice[style*="green"] {
  background: #14532d !important;
  color: #4ade80 !important;
}

.prob#answer {
  background: #0d2818 !important;
  border: 1px solid #166534 !important;
  border-radius: 10px !important;
  padding: 14px 18px !important;
  color: #4ade80 !important;
  margin-top: 10px !important;
  font-size: 1em !important;
}

#setting {
  margin-top: 22px !important;
  display: flex !important;
  flex-wrap: wrap !important;
  gap: 10px !important;
  align-items: center !important;
}

input[type="button"] {
  background: #1a2235 !important;
  color: #94a3b8 !important;
  border: 1px solid #2a3550 !important;
  border-radius: 8px !important;
  padding: 0px 14px !important;
  line-height: 1 !important;
  height: 60px !important;
  max-height: 60px !important;
  font-size: 0.9em !important;
  cursor: pointer !important;
  transition:
    background 0.15s,
    color 0.15s !important;
}

input[type="button"]:hover {
  background: #202c45 !important;
  color: #cbd5e1 !important;
}

input.big,
input#finish {
  background: #2563eb !important;
  color: #fff !important;
  border: none !important;
  border-radius: 10px !important;
  padding: 7px 28px !important;
  font-size: 1.05em !important;
  font-weight: 700 !important;
  cursor: pointer !important;
  box-shadow: 0 2px 10px rgba(37, 99, 235, 0.4) !important;
  transition:
    background 0.15s,
    box-shadow 0.15s !important;
  letter-spacing: 0.03em !important;
}

input.big:hover,
input#finish:hover {
  background: #1d4ed8 !important;
  box-shadow: 0 4px 16px rgba(37, 99, 235, 0.5) !important;
}

body > p:first-of-type {
  background: #1e2533 !important;
  color: #64748b !important;
  border-radius: 6px !important;
  padding: 6px 12px !important;
  font-size: 0.8em !important;
  margin-bottom: 10px !important;
}`,
  },
  {
    name: "ソフトパステル",
    swatch: "#e879a0",
    css: `/* pastel */
html,
body {
  background: #fdf6fb !important;
  color: #3d2640 !important;
  font-family:
    "Hiragino Maru Gothic Pro", "M PLUS Rounded 1c", "Noto Sans JP", sans-serif !important;
  font-size: 16px !important;
  line-height: 1.8 !important;
  margin: 0 !important;
  padding: 20px !important;
  max-width: 800px !important;
}

h4 {
  font-size: 0.8em !important;
  color: #a77caa !important;
  font-weight: 500 !important;
  margin: 0 0 6px !important;
  letter-spacing: 0.03em !important;
}

h5 {
  font-size: 0.9em !important;
  font-weight: 600 !important;
  margin: 16px 0 4px !important;
}

span#time {
  display: inline-block !important;
  background: #f3e8f9 !important;
  color: #9b5fb5 !important;
  font-size: 0.8em !important;
  font-weight: 600 !important;
  padding: 0px 14px !important;
  line-height: 1 !important;
  height: 60px !important;
  max-height: 60px !important;
  border-radius: 20px !important;
  border: 1px solid #d8b4e8 !important;
  margin-bottom: 14px !important;
  font-variant-numeric: tabular-nums !important;
}

.prob#problem {
  background: #fff0f8 !important;
  border: 1.5px solid #f0b8d8 !important;
  border-radius: 16px !important;
  padding: 20px 22px !important;
  margin: 14px 0 !important;
  color: #3d2640 !important;
  line-height: 2 !important;
  font-size: 1.05em !important;
  box-shadow: 0 2px 12px rgba(220, 160, 200, 0.15) !important;
}

#choices {
  margin: 18px 0 !important;
}

div.choice {
  display: flex !important;
  align-items: center !important;
  background: #fff5fc !important;
  border: 1.5px solid #f0c0dc !important;
  border-radius: 14px !important;
  margin: 9px 0 !important;
  padding: 14px 18px !important;
  cursor: pointer !important;
  transition:
    background 0.15s,
    border-color 0.15s,
    transform 0.1s !important;
  user-select: none !important;
}

div.choice:hover {
  background: #ffe8f4 !important;
  border-color: #e879c0 !important;
  transform: translateX(4px) !important;
}

div.choice > span.choice:first-child {
  background: #f0b0d0 !important;
  color: #7a1a4a !important;
  border-radius: 10px !important;
  min-width: 32px !important;
  width: 32px !important;
  height: 32px !important;
  line-height: 32px !important;
  text-align: center !important;
  font-weight: 700 !important;
  font-size: 0.95em !important;
  flex-shrink: 0 !important;
  display: inline-block !important;
}

div.choice > span.choice:last-child {
  color: #3d2640 !important;
  margin-left: 14px !important;
  font-size: 1em !important;
}

div.choice > span.choice[style*="green"] {
  background: #bbf7d0 !important;
  color: #166534 !important;
}

.prob#answer {
  background: #f0fdf4 !important;
  border: 1.5px solid #86efac !important;
  border-radius: 14px !important;
  padding: 14px 18px !important;
  color: #166534 !important;
  font-size: 1em !important;
  margin-top: 10px !important;
}

#setting {
  margin-top: 22px !important;
  display: flex !important;
  flex-wrap: wrap !important;
  gap: 10px !important;
  align-items: center !important;
}

input[type="button"] {
  background: #fce4f3 !important;
  color: #9b5fb5 !important;
  border: 1.5px solid #e0b0d0 !important;
  border-radius: 20px !important;
  padding: 0px 14px !important;
  line-height: 1 !important;
  height: 60px !important;
  max-height: 60px !important;
  font-size: 0.9em !important;
  cursor: pointer !important;
  transition: background 0.15s !important;
}

input[type="button"]:hover {
  background: #f7d0ec !important;
}

input.big,
input#finish {
  background: linear-gradient(135deg, #e879a0, #c96bb5) !important;
  color: #fff !important;
  border: none !important;
  border-radius: 20px !important;
  padding: 7px 28px !important;
  font-size: 1.05em !important;
  font-weight: 700 !important;
  cursor: pointer !important;
  box-shadow: 0 3px 12px rgba(232, 121, 160, 0.35) !important;
  transition:
    opacity 0.15s,
    box-shadow 0.15s !important;
  letter-spacing: 0.03em !important;
}

input.big:hover,
input#finish:hover {
  opacity: 0.88 !important;
  box-shadow: 0 5px 18px rgba(232, 121, 160, 0.5) !important;
}

body > p:first-of-type {
  background: #fce4f3 !important;
  color: #a77caa !important;
  border-radius: 10px !important;
  padding: 6px 14px !important;
  font-size: 0.8em !important;
  margin-bottom: 10px !important;
}`,
  },
  {
    name: "ハイコントラスト",
    swatch: "#111111",
    css: `/* contrast */
html,
body {
  background: #ffffff !important;
  color: #000000 !important;
  font-family: "Noto Sans JP", "Hiragino Sans", Arial, sans-serif !important;
  font-size: 16px !important;
  line-height: 1.85 !important;
  margin: 0 !important;
  padding: 20px !important;
  max-width: 800px !important;
}

h4 {
  font-size: 0.85em !important;
  color: #000 !important;
  font-weight: 700 !important;
  margin: 0 0 6px !important;
  border-bottom: 2px solid #000 !important;
  padding-bottom: 4px !important;
}

h5 {
  font-size: 0.9em !important;
  font-weight: 600 !important;
  margin: 16px 0 4px !important;
}

span#time {
  display: inline-block !important;
  background: #000 !important;
  color: #fff !important;
  font-size: 0.85em !important;
  font-weight: 700 !important;
  padding: 0px 14px !important;
  line-height: 1 !important;
  height: 60px !important;
  max-height: 60px !important;
  border-radius: 4px !important;
  margin-bottom: 14px !important;
  letter-spacing: 0.05em !important;
  font-variant-numeric: tabular-nums !important;
}

.prob#problem {
  background: #f8f8f8 !important;
  border: 2px solid #000 !important;
  border-radius: 4px !important;
  padding: 20px 22px !important;
  margin: 14px 0 !important;
  color: #000 !important;
  line-height: 2 !important;
  font-size: 1.05em !important;
}

#choices {
  margin: 18px 0 !important;
}

div.choice {
  display: flex !important;
  align-items: center !important;
  background: #fff !important;
  border: 2px solid #000 !important;
  border-radius: 4px !important;
  margin: 9px 0 !important;
  padding: 14px 18px !important;
  cursor: pointer !important;
  transition: background 0.12s !important;
  user-select: none !important;
}

div.choice:hover {
  background: #e8e8ff !important;
  border-color: #0000cc !important;
}

div.choice:focus-within {
  outline: 3px solid #0000cc !important;
}

div.choice > span.choice:first-child {
  background: #000 !important;
  color: #fff !important;
  border-radius: 2px !important;
  min-width: 32px !important;
  width: 32px !important;
  height: 32px !important;
  line-height: 32px !important;
  text-align: center !important;
  font-weight: 900 !important;
  font-size: 0.95em !important;
  flex-shrink: 0 !important;
  display: inline-block !important;
}

div.choice > span.choice:last-child {
  color: #000 !important;
  margin-left: 14px !important;
  font-size: 1em !important;
  font-weight: 500 !important;
}

div.choice > span.choice[style*="green"] {
  background: #005500 !important;
  color: #fff !important;
  outline: 2px solid #005500 !important;
}

.prob#answer {
  background: #e8f8e8 !important;
  border: 2px solid #005500 !important;
  border-radius: 4px !important;
  padding: 14px 18px !important;
  color: #003300 !important;
  font-weight: 700 !important;
  font-size: 1em !important;
  margin-top: 10px !important;
}

#setting {
  margin-top: 22px !important;
  display: flex !important;
  flex-wrap: wrap !important;
  gap: 10px !important;
  align-items: center !important;
}

input[type="button"] {
  background: #fff !important;
  color: #000 !important;
  border: 2px solid #000 !important;
  border-radius: 4px !important;
  padding: 0px 14px !important;
  line-height: 1 !important;
  height: 60px !important;
  max-height: 60px !important;
  font-size: 0.9em !important;
  font-weight: 700 !important;
  cursor: pointer !important;
  transition: background 0.12s !important;
}

input[type="button"]:hover {
  background: #e8e8e8 !important;
}

input[type="button"]:focus {
  outline: 3px solid #0000cc !important;
  outline-offset: 2px !important;
}

input.big,
input#finish {
  background: #000 !important;
  color: #fff !important;
  border: 2px solid #000 !important;
  border-radius: 4px !important;
  padding: 7px 28px !important;
  font-size: 1.1em !important;
  font-weight: 900 !important;
  cursor: pointer !important;
  transition: background 0.12s !important;
  letter-spacing: 0.05em !important;
}

input.big:hover,
input#finish:hover {
  background: #333 !important;
}

input.big:focus,
input#finish:focus {
  outline: 3px solid #0000cc !important;
  outline-offset: 2px !important;
}

body > p:first-of-type {
  background: #fffff0 !important;
  color: #554400 !important;
  border: 2px solid #aaa000 !important;
  border-radius: 4px !important;
  padding: 6px 14px !important;
  font-size: 0.85em !important;
  font-weight: 600 !important;
  margin-bottom: 10px !important;
}`,
  },
  {
    name: "ナイトブルー",
    swatch: "#58a6ff",
    css: `/* night-blue */
html,
body {
  background: #0d1117 !important;
  color: #c9d1d9 !important;
  font-family:
    -apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans JP", sans-serif !important;
  font-size: 16px !important;
  line-height: 1.8 !important;
  margin: 0 !important;
  padding: 20px !important;
  max-width: 800px !important;
}

h4 {
  font-size: 0.8em !important;
  color: #58a6ff !important;
  font-weight: 400 !important;
  letter-spacing: 0.04em !important;
  margin: 0 0 6px !important;
}

h5 {
  font-size: 0.9em !important;
  font-weight: 600 !important;
  margin: 16px 0 4px !important;
}

span#time {
  display: inline-block !important;
  background: #161b22 !important;
  color: #79c0ff !important;
  font-size: 0.8em !important;
  font-weight: 600 !important;
  padding: 4px 12px !important;
  border-radius: 6px !important;
  border: 1px solid #1f6feb !important;
  margin-bottom: 14px !important;
  font-variant-numeric: tabular-nums !important;
}

.prob#problem {
  background: #161b22 !important;
  border: 1px solid #21262d !important;
  border-top: 3px solid #1f6feb !important;
  border-radius: 6px !important;
  padding: 20px 22px !important;
  margin: 14px 0 !important;
  color: #c9d1d9 !important;
  line-height: 2 !important;
  font-size: 1.05em !important;
}

.prob#problem b {
  color: #ff7b72 !important;
  background: #3d0e07 !important;
  padding: 0 4px !important;
  border-radius: 4px !important;
}

#choices {
  margin: 18px 0 !important;
}

div.choice {
  display: flex !important;
  align-items: center !important;
  background: #161b22 !important;
  border: 1px solid #30363d !important;
  border-radius: 6px !important;
  margin: 8px 0 !important;
  padding: 14px 18px !important;
  cursor: pointer !important;
  transition:
    background 0.15s,
    border-color 0.15s,
    transform 0.1s !important;
  user-select: none !important;
}

div.choice:hover {
  background: #1c2333 !important;
  border-color: #58a6ff !important;
  transform: translateX(4px) !important;
}

div.choice > span.choice:first-child {
  background: #1f2d3d !important;
  color: #58a6ff !important;
  border: 1px solid #1f6feb !important;
  border-radius: 4px !important;
  min-width: 32px !important;
  width: 32px !important;
  height: 32px !important;
  line-height: 30px !important;
  text-align: center !important;
  font-weight: 700 !important;
  font-size: 0.95em !important;
  font-family: monospace !important;
  flex-shrink: 0 !important;
  display: inline-block !important;
}

div.choice > span.choice:last-child {
  color: #c9d1d9 !important;
  margin-left: 14px !important;
  font-size: 1em !important;
}

div.choice > span.choice[style*="green"] {
  background: #1a4a2a !important;
  color: #3fb950 !important;
  border-color: #238636 !important;
}

.prob#answer {
  background: #0d2818 !important;
  border: 1px solid #238636 !important;
  border-radius: 6px !important;
  padding: 14px 18px !important;
  color: #3fb950 !important;
  font-size: 1em !important;
  margin-top: 10px !important;
}

#setting {
  margin-top: 22px !important;
  display: flex !important;
  flex-wrap: wrap !important;
  gap: 10px !important;
  align-items: center !important;
}

input[type="button"] {
  background: #21262d !important;
  color: #8b949e !important;
  border: 1px solid #30363d !important;
  border-radius: 6px !important;
  padding: 0px 14px !important;
  line-height: 1 !important;
  height: 60px !important;
  max-height: 60px !important;
  font-size: 0.9em !important;
  cursor: pointer !important;
  transition:
    background 0.15s,
    color 0.15s,
    border-color 0.15s !important;
}

input[type="button"]:hover {
  background: #30363d !important;
  color: #c9d1d9 !important;
  border-color: #8b949e !important;
}

input.big,
input#finish {
  background: #238636 !important;
  color: #fff !important;
  border: 1px solid #2ea043 !important;
  border-radius: 6px !important;
  padding: 7px 28px !important;
  font-size: 1.05em !important;
  font-weight: 700 !important;
  cursor: pointer !important;
  transition: background 0.15s !important;
  letter-spacing: 0.03em !important;
}

input.big:hover,
input#finish:hover {
  background: #2ea043 !important;
}

body > p:first-of-type {
  background: #161b22 !important;
  color: #8b949e !important;
  border: 1px solid #21262d !important;
  border-radius: 6px !important;
  padding: 5px 12px !important;
  font-size: 0.8em !important;
  margin-bottom: 10px !important;
}`,
  },
  {
    name: "フォレスト",
    swatch: "#22c55e",
    css: `/* forest */
html,
body {
  background: #f4f9f4 !important;
  color: #1c3424 !important;
  font-family:
    "Noto Sans JP", "Hiragino Sans", "Yu Gothic", sans-serif !important;
  font-size: 16px !important;
  line-height: 1.8 !important;
  margin: 0 !important;
  padding: 20px !important;
  max-width: 800px !important;
}

h4 {
  font-size: 0.8em !important;
  color: #4a7c5a !important;
  font-weight: 500 !important;
  margin: 0 0 6px !important;
  border-left: 3px solid #4ade80 !important;
  padding-left: 8px !important;
}

h5 {
  font-size: 0.9em !important;
  font-weight: 600 !important;
  margin: 16px 0 4px !important;
}

span#time {
  display: inline-block !important;
  background: #dcfce7 !important;
  color: #15803d !important;
  font-size: 0.8em !important;
  font-weight: 700 !important;
  padding: 0px 14px !important;
  line-height: 1 !important;
  height: 60px !important;
  max-height: 60px !important;
  border-radius: 20px !important;
  border: 1px solid #86efac !important;
  margin-bottom: 14px !important;
  font-variant-numeric: tabular-nums !important;
}

.prob#problem {
  background: #ecfdf5 !important;
  border: 1.5px solid #a7f3d0 !important;
  border-radius: 12px !important;
  padding: 20px 22px !important;
  margin: 14px 0 !important;
  color: #1c3424 !important;
  line-height: 2 !important;
  font-size: 1.05em !important;
  box-shadow: 0 2px 10px rgba(34, 197, 94, 0.08) !important;
}

#choices {
  margin: 18px 0 !important;
}

div.choice {
  display: flex !important;
  align-items: center !important;
  background: #fff !important;
  border: 1.5px solid #a7f3d0 !important;
  border-radius: 12px !important;
  margin: 9px 0 !important;
  padding: 14px 18px !important;
  cursor: pointer !important;
  transition:
    background 0.15s,
    border-color 0.15s,
    transform 0.1s,
    box-shadow 0.1s !important;
  user-select: none !important;
  box-shadow: 0 1px 4px rgba(34, 197, 94, 0.06) !important;
}

div.choice:hover {
  background: #dcfce7 !important;
  border-color: #22c55e !important;
  transform: translateX(4px) !important;
  box-shadow: 0 3px 10px rgba(34, 197, 94, 0.15) !important;
}

div.choice > span.choice:first-child {
  background: #22c55e !important;
  color: #fff !important;
  border-radius: 8px !important;
  min-width: 32px !important;
  width: 32px !important;
  height: 32px !important;
  line-height: 32px !important;
  text-align: center !important;
  font-weight: 700 !important;
  font-size: 0.95em !important;
  flex-shrink: 0 !important;
  display: inline-block !important;
  box-shadow: 0 1px 4px rgba(34, 197, 94, 0.3) !important;
}

div.choice > span.choice:last-child {
  color: #1c3424 !important;
  margin-left: 14px !important;
  font-size: 1em !important;
}

div.choice > span.choice[style*="green"] {
  background: #15803d !important;
  color: #fff !important;
}

.prob#answer {
  background: #dcfce7 !important;
  border: 1.5px solid #4ade80 !important;
  border-radius: 12px !important;
  padding: 14px 18px !important;
  color: #15803d !important;
  font-weight: 600 !important;
  font-size: 1em !important;
  margin-top: 10px !important;
}

#setting {
  margin-top: 22px !important;
  display: flex !important;
  flex-wrap: wrap !important;
  gap: 10px !important;
  align-items: center !important;
}

input[type="button"] {
  background: #f0fdf4 !important;
  color: #4a7c5a !important;
  border: 1.5px solid #a7f3d0 !important;
  border-radius: 20px !important;
  padding: 0px 14px !important;
  line-height: 1 !important;
  height: 60px !important;
  max-height: 60px !important;
  font-size: 0.9em !important;
  cursor: pointer !important;
  transition:
    background 0.15s,
    border-color 0.15s !important;
}

input[type="button"]:hover {
  background: #dcfce7 !important;
  border-color: #22c55e !important;
}

input.big,
input#finish {
  background: #16a34a !important;
  color: #fff !important;
  border: none !important;
  border-radius: 12px !important;
  padding: 7px 28px !important;
  font-size: 1.05em !important;
  font-weight: 700 !important;
  cursor: pointer !important;
  box-shadow: 0 3px 12px rgba(22, 163, 74, 0.35) !important;
  transition:
    background 0.15s,
    box-shadow 0.15s !important;
  letter-spacing: 0.03em !important;
}

input.big:hover,
input#finish:hover {
  background: #15803d !important;
  box-shadow: 0 5px 18px rgba(22, 163, 74, 0.5) !important;
}

body > p:first-of-type {
  background: #dcfce7 !important;
  color: #4a7c5a !important;
  border: 1px solid #a7f3d0 !important;
  border-radius: 8px !important;
  padding: 6px 14px !important;
  font-size: 0.8em !important;
  margin-bottom: 10px !important;
}`,
  },
];