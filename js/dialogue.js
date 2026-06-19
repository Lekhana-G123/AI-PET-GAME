const DIALOGUE = {
  feed: {
    happy: ["Yum! Peanuts are the best.", "Thanks! My trunk is happy.", "Munch munch. More later?"],
    tired: ["I needed that... thank you.", "Food helps. Still sleepy though."],
    stressed: ["Eating calms me down a bit.", "Okay... I feel a little better."],
  },
  sleep: {
    happy: ["Zzz... dream of grass and rivers.", "Night night. Don't wake me early!", "So cozy..."],
    sleepy: ["Finally... *trunk droops*", "Best nap ever."],
    stressed: ["Sleep helps. Less stress now.", "Quiet time. I needed this."],
  },
  bath: {
    happy: ["Splash splash! Mud bath time!", "I love water. So fresh!", "Trunk shower! Whee!"],
    tired: ["Gentle bath... that's nice.", "Clean and sleepy now."],
    stressed: ["The water feels peaceful.", "Ahh. Much better."],
  },
  chat: {
    happy: [
      "Did you know elephants never forget? I remember our first hello.",
      "Want to play XO later? I'm feeling lucky.",
      "You're my favorite human today.",
    ],
    loving: [
      "I trust you. That means a lot to an elephant.",
      "Even when I lose XO, I'm glad you're here.",
      "Our bond is strong. I feel it.",
    ],
    sleepy: ["*yawn* Can we chat after my nap?", "I'm half asleep but I like you."],
    tired: ["I'm not feeling great... feed me?", "Low energy. Stay with me anyway?"],
    stressed: ["Everything feels loud today.", "A bath or a game might help me chill."],
    proud: ["I'm still thinking about that XO win.", "Too easy! Just kidding... mostly."],
    teasing: ["Rematch? I'll go easy on you. Maybe.", "You almost had me. Almost."],
    sad: ["That loss stung a little.", "Don't look at me like that..."],
    jealous: ["You got lucky that round.", "Fine. You're good. Happy now?"],
    angry: ["Hmph. Trunk crossed.", "I'm not talking about XO. ...Okay I am."],
    playful: ["Draw! We're evenly matched.", "Fun game. Again?"],
    neutral: ["Good game either way.", "Stalemate suits us."],
  },
  xo: {
    win_player: {
      low_bond: ["Lucky shot!", "That doesn't count!", "Rematch. NOW."],
      high_bond: ["You got me... well played.", "Okay okay, you win this time.", "I'm pouting but I'm proud of you."],
    },
    win_elephant: {
      low_bond: ["Too easy!", "Elephant brain wins again.", "Better luck next time."],
      high_bond: ["I won! Gentle trunk bump for you.", "I remember every move. Victory!", "Tehe. Want a hint next round?"],
    },
    draw: ["Even match. I like that.", "Draw! Trunk high-five.", "Nobody wins. Still fun."],
  },
  runner: {
    great: ["I'm a speedy elephant!", "Did you see my trunk fly?", "Temple? More like Ellie temple!"],
    good: ["Nice run! My legs are tired.", "Whew! That was fun!", "Almost beat my record!"],
    ok: ["Oof! Tree got me.", "I'll dodge better next time!", "One more try!"],
  },
};

function pickLine(pool) {
  return pool[Math.floor(Math.random() * pool.length)];
}

function getChatLine() {
  const moodLines = DIALOGUE.chat[pet.mood] || DIALOGUE.chat.happy;
  return pickLine(moodLines);
}

const FOOD_LINES = {
  pizza: ["Pizza! Cheesy heaven!", "Best pizza ever!", "Mmm that slice was perfect!"],
  burger: ["Juicy burger! Yes!", "Burger time is happy time!", "So tasty!"],
  chocolate: ["Chocolate makes me so happy!", "Sweet treat! Love it!", "Yum yum chocolate!"],
  chicken: ["Crispy chicken! Delicious!", "Chicken is my fave!", "Gobble gobble!"],
  fries: ["Fries! Salty and crunchy!", "Best fries ever!", "Mmm golden fries!"],
  juice_orange: ["Fresh orange juice! Zesty!", "So refreshing!", "Ahh cold juice!"],
  juice_grape: ["Grape juice! Purple power!", "So sweet and good!", "Juice makes me bounce!"],
  juice_mango: ["Mango juice! Tropical vibes!", "Best mango ever!", "Sunshine in a cup!"],
};

function getFoodLine(foodId) {
  const pool = FOOD_LINES[foodId] || FOOD_LINES.pizza;
  return pickLine(pool);
}

function getShowerLine() {
  const pool = [
    "Ahh! Shower time! So fresh!",
    "Water on my trunk! Love it!",
    "Splash splash! Stress is gone!",
  ];
  return pickLine(pool);
}

function getToiletLine(wasStressed) {
  const pool = wasStressed
    ? ["Phew! I really needed that!", "So much better! No more stress!", "Ahh... stress-free zone!"]
    : ["All done! I feel lighter!", "Thanks! Much better now!", "Relief!"];
  return pickLine(pool);
}

function getCareLine(action) {
  const lines = DIALOGUE[action];
  const moodKey = ["sad", "jealous", "angry", "proud", "teasing", "playful", "neutral"].includes(pet.mood)
    ? "happy"
    : pet.mood;
  const pool = lines[moodKey] || lines.happy;
  return pickLine(pool);
}

function getXoLine(result) {
  if (result === "draw") return pickLine(DIALOGUE.xo.draw);
  const bucket = pet.bond >= 50 ? "high_bond" : "low_bond";
  if (result === "player") return pickLine(DIALOGUE.xo.win_player[bucket]);
  return pickLine(DIALOGUE.xo.win_elephant[bucket]);
}

function getRunnerLine(score, coinCount) {
  let pool = DIALOGUE.runner.ok;
  if (score >= 120) pool = DIALOGUE.runner.great;
  else if (score >= 60) pool = DIALOGUE.runner.good;
  const line = pickLine(pool);
  if (coinCount > 0) return `${line} (${coinCount} coins!)`;
  return line;
}
