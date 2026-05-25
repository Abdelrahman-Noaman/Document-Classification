const classifyBtn = document.getElementById("classifyBtn");
const resetBtn = document.getElementById("resetBtn");
const inputText = document.getElementById("inputText");
const statusLabel = document.getElementById("status");
const resultCard = document.getElementById("resultCard");
const labelBadge = document.getElementById("labelBadge");
const confidenceValue = document.getElementById("confidenceValue");
const scoreList = document.getElementById("scoreList");

const API_PATH = "/classify";

const categoryColor = {
  World: "#d9b564",
  Sports: "#8cc9d3",
  Business: "#f8c3b6",
  "Sci/Tech": "#c3b6f8",
};

function renderScores(scores) {
  scoreList.innerHTML = "";

  if (!scores.length) {
    scoreList.innerHTML = `<p class="status">No score details available.</p>`;
    return;
  }

  scores.forEach((item) => {
    const card = document.createElement("div");
    card.className = "score-card";

    const meta = document.createElement("div");
    meta.className = "score-meta";
    meta.innerHTML = `<span>${item.label}</span><span>${(item.score * 100).toFixed(1)}%</span>`;

    const progress = document.createElement("div");
    progress.className = "progress";
    const fill = document.createElement("div");
    fill.className = "progress__fill";
    fill.style.width = `${Math.round(item.score * 100)}%`;
    fill.style.background = categoryColor[item.label] || "linear-gradient(90deg, #d9b564, #f8f4ed)";
    progress.appendChild(fill);

    card.appendChild(meta);
    card.appendChild(progress);
    scoreList.appendChild(card);
  });
}

function setStatus(message, isError = false) {
  statusLabel.textContent = message;
  statusLabel.style.color = isError ? "#e7a4a4" : "#b0a592";
}

async function classifyText() {
  const text = inputText.value.trim();
  if (!text) {
    setStatus("Please enter text before classifying.", true);
    labelBadge.textContent = "Awaiting input";
    confidenceValue.textContent = "—";
    scoreList.innerHTML = "";
    return;
  }

  classifyBtn.disabled = true;
  setStatus("Analyzing content…");

  try {
    const response = await fetch(API_PATH, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || "Unable to classify request.");
    }

    const data = await response.json();
    labelBadge.textContent = data.predicted_label;
    confidenceValue.textContent = `${(data.confidence * 100).toFixed(2)}%`;
    renderScores(data.all_scores || []);
    setStatus("Classification complete.");
  } catch (error) {
    setStatus(error.message, true);
    labelBadge.textContent = "Error";
    confidenceValue.textContent = "—";
    scoreList.innerHTML = "";
  } finally {
    classifyBtn.disabled = false;
  }
}

function resetForm() {
  inputText.value = "";
  labelBadge.textContent = "Awaiting input";
  confidenceValue.textContent = "—";
  scoreList.innerHTML = "";
  setStatus("Ready to classify.");
  inputText.focus();
}

function init() {
  classifyBtn.addEventListener("click", classifyText);
  resetBtn.addEventListener("click", resetForm);
  inputText.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
      event.preventDefault();
      classifyText();
    }
  });

  requestAnimationFrame(() => {
    document.body.classList.add("loaded");
  });
}

init();
