const elephantEl = document.getElementById("elephant");
const speechEl = document.getElementById("speech");
const moodBadgeEl = document.getElementById("mood-badge");
const xoModal = document.getElementById("xo-modal");

function renderStats() {
  const stats = [
    ["health", pet.health],
    ["energy", pet.energy],
    ["stress", pet.stress],
    ["bond", pet.bond],
  ];

  stats.forEach(([key, value]) => {
    document.getElementById(`${key}-bar`).style.width = `${value}%`;
    document.getElementById(`${key}-val`).textContent = Math.round(value);
  });

  moodBadgeEl.textContent = moodLabel(pet.mood);
  elephantEl.className = "elephant " + moodClass(pet.mood);
}

function moodClass(mood) {
  if (["proud", "teasing", "playful", "happy", "loving"].includes(mood)) return "proud";
  if (["sad", "jealous", "angry", "stressed", "tired"].includes(mood)) return "sulk";
  return "";
}

function say(text, animation) {
  speechEl.textContent = text;
  if (!animation) return;

  elephantEl.classList.remove("bounce", "wiggle");
  void elephantEl.offsetWidth;
  elephantEl.classList.add(animation);
}

function handleAction(action) {
  applyTimeDecay();

  let line = "";
  let anim = "bounce";

  switch (action) {
    case "feed":
      line = doFeed();
      anim = "bounce";
      break;
    case "sleep":
      line = doSleep();
      anim = "wiggle";
      break;
    case "bath":
      line = doBath();
      anim = "bounce";
      break;
    case "chat":
      line = doChat();
      anim = "wiggle";
      break;
    case "xo":
      openXo();
      return;
  }

  say(line, anim);
  savePet();
  renderStats();
}

function openXo() {
  xoModal.classList.remove("hidden");
  xoModal.setAttribute("aria-hidden", "false");
  initTicTacToe(onXoEnd);
}

function closeXo() {
  xoModal.classList.add("hidden");
  xoModal.setAttribute("aria-hidden", "true");
}

function onXoEnd(result) {
  const line = applyXoResult(result);
  say(line, result === "elephant" ? "bounce" : "wiggle");
  savePet();
  renderStats();
}

document.querySelectorAll("[data-action]").forEach((btn) => {
  btn.addEventListener("click", () => handleAction(btn.dataset.action));
});

document.getElementById("close-xo").addEventListener("click", closeXo);
document.getElementById("xo-restart").addEventListener("click", () => initTicTacToe(onXoEnd));

document.getElementById("reset-btn").addEventListener("click", () => {
  if (!confirm("Reset Ellie to a fresh start?")) return;
  resetPet();
  say("Hi again! Let's start over.", "bounce");
  renderStats();
});

xoModal.addEventListener("click", (e) => {
  if (e.target === xoModal) closeXo();
});

applyTimeDecay();
renderStats();
say("Hi! I'm Ellie. Feed me peanuts or challenge me to XO!");
