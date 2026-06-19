const FOOD_TYPES = {
  pizza: { health: 12, energy: 10, stress: -8, bond: 2 },
  burger: { health: 14, energy: 12, stress: -6, bond: 2 },
  chocolate: { health: 8, energy: 15, stress: -10, bond: 3 },
  chicken: { health: 18, energy: 14, stress: -7, bond: 2 },
  fries: { health: 10, energy: 16, stress: -5, bond: 2 },
  juice_orange: { health: 10, energy: 8, stress: -12, bond: 1 },
  juice_grape: { health: 10, energy: 8, stress: -12, bond: 1 },
  juice_mango: { health: 10, energy: 8, stress: -12, bond: 1 },
};

function doFeed(foodId = "pizza") {
  const food = FOOD_TYPES[foodId] || FOOD_TYPES.pizza;
  pet.health = clamp(pet.health + food.health);
  pet.energy = clamp(pet.energy + food.energy);
  pet.stress = clamp(pet.stress + food.stress);
  pet.bond = clamp(pet.bond + food.bond);
  pet.mood = "happy";
  return getFoodLine(foodId);
}

function doSleep() {
  pet.energy = clamp(pet.energy + 25);
  pet.stress = clamp(pet.stress - 12);
  pet.health = clamp(pet.health + 5);
  pet.bond = clamp(pet.bond + 1);
  pet.mood = "sleepy";
  return getCareLine("sleep");
}

function doShower() {
  pet.health = clamp(pet.health + 8);
  pet.stress = clamp(pet.stress - 22);
  pet.bond = clamp(pet.bond + 1);
  if (pet.stress < 20) pet.mood = "happy";
  else updateMoodFromStats();
  return getShowerLine();
}

function doBath() {
  pet.health = clamp(pet.health + 12);
  pet.stress = clamp(pet.stress - 28);
  pet.bond = clamp(pet.bond + 2);
  if (pet.stress < 15) pet.mood = "happy";
  else updateMoodFromStats();
  return getCareLine("bath");
}

function doToilet() {
  const wasStressed = pet.stress > 15;
  if (wasStressed) {
    pet.stress = clamp(pet.stress - 40);
    pet.mood = "happy";
  } else {
    pet.stress = clamp(pet.stress - 8);
    updateMoodFromStats();
  }
  pet.health = clamp(pet.health + 4);
  pet.bond = clamp(pet.bond + 1);
  return getToiletLine(wasStressed);
}

function doChat() {
  pet.bond = clamp(pet.bond + 3);
  pet.stress = clamp(pet.stress - 5);
  updateMoodFromStats();
  return getChatLine();
}

function applyRunnerResult(score, coinCount) {
  pet.energy = clamp(pet.energy - 8);
  pet.stress = clamp(pet.stress - Math.min(15, Math.floor(score / 40)));
  pet.bond = clamp(pet.bond + Math.min(4, 1 + Math.floor(score / 60)));
  pet.health = clamp(pet.health + Math.min(5, Math.floor(score / 100)));

  if (score >= 150) pet.mood = "playful";
  else if (score >= 80) pet.mood = "happy";
  else if (score >= 40) pet.mood = "teasing";
  else updateMoodFromStats();

  return getRunnerLine(score, coinCount);
}

function applyXoResult(result) {
  pet.energy = clamp(pet.energy - 10);

  if (result === "player") {
    pet.mood = pet.bond >= 50 ? "sad" : "jealous";
    pet.stress = clamp(pet.stress + 8);
    pet.bond = clamp(pet.bond + 1);
  } else if (result === "elephant") {
    pet.mood = pet.bond >= 40 ? "teasing" : "proud";
    pet.stress = clamp(pet.stress - 5);
    pet.bond = clamp(pet.bond + 2);
  } else {
    pet.mood = "playful";
    pet.bond = clamp(pet.bond + 3);
  }

  return getXoLine(result);
}
