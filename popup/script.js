const MAX_SLOTS = 5;

// Ext toggle
const toggle = document.getElementById("toggle");
chrome.storage.local.get("enabled", ({ enabled }) => {
  toggle.checked = enabled !== false;
});
toggle.addEventListener("change", () => {
  chrome.storage.local.set({ enabled: toggle.checked });
});

// CSS slot
const slotList = document.getElementById("slot-list");
const editorPanel = document.getElementById("editor-panel");
const editorSlotLabel = document.getElementById("editor-slot-label");
const cssInput = document.getElementById("css-input");
const importFile = document.getElementById("import-file");
const btnSave = document.getElementById("btn-save");
const btnCancel = document.getElementById("btn-cancel");

let editingIndex = null; // editing slot

function getSlots() {
  return new Promise((resolve) => {
    chrome.storage.local.get("cssSlots", ({ cssSlots }) => {
      const slots = Array.isArray(cssSlots) ? cssSlots : [];
      while (slots.length < MAX_SLOTS) slots.push(null);
      resolve(slots.slice(0, MAX_SLOTS));
    });
  });
}

async function renderSlots() {
  const slots = await getSlots();
  slotList.innerHTML = "";

  slots.forEach((slot, i) => {
    const item = document.createElement("div");
    item.className = "slot-item" + (slot ? " has-data" : "");

    const applyLabel = document.createElement("label");
    applyLabel.className = "slot-apply-toggle";
    const applyInput = document.createElement("input");
    applyInput.type = "checkbox";
    applyInput.checked = slot?.active === true;
    applyInput.disabled = !slot;
    applyInput.addEventListener("change", () =>
      toggleApply(i, applyInput.checked),
    );
    const applySlider = document.createElement("span");
    applySlider.className = "s-slider";
    applyLabel.appendChild(applyInput);
    applyLabel.appendChild(applySlider);

    const nameSpan = document.createElement("span");
    nameSpan.className = "slot-name" + (slot ? "" : " empty");
    nameSpan.textContent = slot
      ? slot.name || `スロット ${i + 1}`
      : `スロット ${i + 1}（空）`;

    const editBtn = document.createElement("button");
    editBtn.className = "icon-btn";
    editBtn.title = "編集";
    editBtn.textContent = "✏️";
    editBtn.addEventListener("click", () => openEditor(i, slot));

    const delBtn = document.createElement("button");
    delBtn.className = "icon-btn danger";
    delBtn.title = "削除";
    delBtn.textContent = "🗑️";
    delBtn.disabled = !slot;
    delBtn.style.opacity = slot ? "1" : "0.3";
    delBtn.addEventListener("click", () => deleteSlot(i));

    item.appendChild(applyLabel);
    item.appendChild(nameSpan);
    item.appendChild(editBtn);
    item.appendChild(delBtn);
    slotList.appendChild(item);
  });
}

function openEditor(index, slot) {
  editingIndex = index;
  editorSlotLabel.textContent = `スロット ${index + 1}`;
  cssInput.value = slot?.css || "";
  editorPanel.classList.remove("hidden");
  cssInput.focus();
}

function closeEditor() {
  editorPanel.classList.add("hidden");
  editingIndex = null;
  cssInput.value = "";
}

btnSave.addEventListener("click", async () => {
  if (editingIndex === null) return;
  const slots = await getSlots();
  const css = cssInput.value.trim();
  if (!slots[editingIndex]) {
    slots[editingIndex] = {
      name: `スロット ${editingIndex + 1}`,
      css,
      active: true,
    };
  } else {
    slots[editingIndex].css = css;
    slots[editingIndex].active = true;
  }
  chrome.storage.local.set({ cssSlots: slots }, () => {
    closeEditor();
    renderSlots();
    notifyContent();
  });
});

btnCancel.addEventListener("click", closeEditor);

importFile.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    cssInput.value = ev.target.result;
  };
  reader.readAsText(file);
  importFile.value = "";
});

async function toggleApply(index, active) {
  const slots = await getSlots();
  if (!slots[index]) return;
  slots[index].active = active;
  chrome.storage.local.set({ cssSlots: slots }, notifyContent);
}

async function deleteSlot(index) {
  const slots = await getSlots();
  slots[index] = null;
  chrome.storage.local.set({ cssSlots: slots }, () => {
    renderSlots();
    notifyContent();
  });
}

function notifyContent() {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (!tabs[0]) return;
    chrome.tabs.sendMessage(tabs[0].id, { type: "CSS_UPDATE" }).catch(() => {});
  });
}

renderSlots();

// ---- プリセット管理 ----
const presetList = document.getElementById("preset-list");

function getPresetIndex() {
  return new Promise((resolve) => {
    chrome.storage.local.get("cssPresets", ({ cssPresets }) => {
      resolve(typeof cssPresets === "number" ? cssPresets : -1);
    });
  });
}

async function renderPresets() {
  const activeIndex = await getPresetIndex();
  presetList.innerHTML = "";

  PRESETS.forEach((preset, i) => {
    const isActive = activeIndex === i;
    const item = document.createElement("div");
    item.className =
      "slot-item has-data preset-item" + (isActive ? " preset-active" : "");
    item.title = isActive ? "クリックして解除" : "クリックして適用";
    item.addEventListener("click", () => selectPreset(isActive ? -1 : i));

    const radio = document.createElement("span");
    radio.className = "preset-radio" + (isActive ? " checked" : "");

    const swatch = document.createElement("span");
    swatch.className = "preset-swatch";
    swatch.style.background = preset.swatch || "#888";

    const nameSpan = document.createElement("span");
    nameSpan.className = "slot-name";
    nameSpan.textContent = preset.name;

    item.appendChild(radio);
    item.appendChild(swatch);
    item.appendChild(nameSpan);
    presetList.appendChild(item);
  });
}

function selectPreset(index) {
  chrome.storage.local.set({ cssPresets: index }, () => {
    renderPresets();
    notifyContent();
  });
}

renderPresets();
