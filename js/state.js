const SAVE_KEY = "ai-pet-elephant-save";

const DEFAULT_STATE = {
  name: "Ellie",
  health: 80,
  energy: 70,
  stress: 20,
  bond: 30,
  mood: "happy",
  lastTick: Date.now(),
};

var pet = loadPet();

function clamp(value, min = 0, max = 100) {
  return Math.max(min, Math.min(max, value));
}

function loadPet() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return { ...DEFAULT_STATE };
    return { ...DEFAULT_STATE, ...JSON.parse(raw) };
  } catch {
    return { ...DEFAULT_STATE };
  }
}

function savePet() {
  localStorage.setItem(SAVE_KEY, JSON.stringify(pet));
}

function resetPet() {
  pet = { ...DEFAULT_STATE, lastTick: Date.now() };
  savePet();
}

function applyTimeDecay() {
  const now = Date.now();
  const minutesAway = (now - pet.lastTick) / 60000;
  pet.lastTick = now;

  if (minutesAway < 1) return;

  const ticks = Math.floor(minutesAway);
  pet.energy = clamp(pet.energy - ticks * 0.5);
  pet.health = clamp(pet.health - ticks * 0.3);
  pet.stress = clamp(pet.stress + ticks * 0.4);

  updateMoodFromStats();
}

function updateMoodFromStats() {
  if (pet.stress > 75) pet.mood = "angry";
  else if (pet.stress > 55) pet.mood = "stressed";
  else if (pet.health < 35) pet.mood = "tired";
  else if (pet.energy < 30) pet.mood = "sleepy";
  else if (pet.bond > 60) pet.mood = "loving";
  else pet.mood = "happy";
}

function moodLabel(mood) {
  const labels = {
    happy: "Happy",
    loving: "Loving",
    sleepy: "Sleepy",
    tired: "Tired",
    angry: "Angry",
    stressed: "Stressed",
    proud: "Proud",
    teasing: "Teasing",
    sad: "Sad",
    jealous: "Jealous",
    playful: "Playful",
    neutral: "Neutral",
  };
  return labels[mood] || "Happy";
}
