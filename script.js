

// ----- CONFIG -----
const words = [
  "hope", "fear", "freedom", "lonely", "peace", "trust",
  "anger", "dream", "success", "power", "silence",
  "patience", "focus", "strength", "chaos",
  "happiness", "sadness", "curiosity", "desire", "courage",
  "wisdom", "love", "grief", "ambition", "serenity",
  "solitude", "joy", "fearless", "resilience", "imagination",
  "inspiration", "motivation", "confusion", "adventure", "tranquility",
  "hopeful", "determination", "faith", "devotion", "pride",
  "envy", "forgiveness", "gratitude", "creativity", "reflection",
  "liberty", "identity", "innovation", "kindness", "passion",
  "curiosity", "optimism", "desperation", "vulnerability", "mystery",
  "compassion", "perseverance", "tolerance", "loyalty", "ethics"
];


const API_KEY = "y-gX9jB7Ihn5MIyXuFh2niIXNKzROo23K6WlSrhczUY"; // Replace with your Unsplash API key

// ----- VARIABLES -----
let currentWord = "";
let tries = 0;
const maxTries = 6;
let score = 0;

// ----- DOM -----
const img = document.getElementById("conceptImg");
const loader = document.getElementById("loader");
const msg = document.getElementById("msg");
const guessInput = document.getElementById("guess");
const submitBtn = document.getElementById("submitBtn");
const nextBtn = document.getElementById("nextBtn");
const hintBtn = document.getElementById("hintBtn");
const triesText = document.getElementById("tries");
const scoreText = document.getElementById("score");

// ----- FUNCTIONS -----

function loadConcept() {
  tries = 0;
  triesText.innerText = `Tries: ${tries} / ${maxTries}`;
  guessInput.value = "";
  msg.innerText = "";
  nextBtn.style.display = "none";
  hintBtn.disabled = false;

  currentWord = words[Math.floor(Math.random() * words.length)];

  loader.style.display = "block";
  img.src = "";

  fetch(`https://api.unsplash.com/search/photos?query=${currentWord}&client_id=${API_KEY}&orientation=landscape`)
    .then(res => res.json())
    .then(data => {
      if(data.results.length > 0){
        img.src = data.results[0].urls.regular;
      } else {
        img.src = "https://via.placeholder.com/350x220?text=No+Image";
      }
    })
    .finally(() => {
      loader.style.display = "none";
    });
}

function checkGuess() {
  const userGuess = guessInput.value.toLowerCase().trim();
  if(!userGuess) return;

  tries++;
  triesText.innerText = `Tries: ${tries} / ${maxTries}`;

  if(userGuess === currentWord){
    msg.innerText = `✅ Correct! The word was "${currentWord.toUpperCase()}"`;
    score++;
    scoreText.innerText = `Score: ${score}`;
    nextBtn.style.display = "inline-block";
    hintBtn.disabled = true;
  } else {
    msg.innerText = `❌ Try again!`;
    if(tries >= maxTries){
      msg.innerText = `💀 Game Over! The word was "${currentWord.toUpperCase()}"`;
      nextBtn.style.display = "inline-block";
      hintBtn.disabled = true;
    }
  }

  guessInput.value = "";
}

function giveHint() {
  const firstLetter = currentWord.charAt(0).toUpperCase();
  msg.innerText = `💡 Hint: The first letter is "${firstLetter}"`;
  hintBtn.disabled = true;
}

// ----- EVENT LISTENERS -----
submitBtn.addEventListener("click", checkGuess);
guessInput.addEventListener("keypress", (e) => {
  if(e.key === "Enter") checkGuess();
});
nextBtn.addEventListener("click", loadConcept);
hintBtn.addEventListener("click", giveHint);

// ----- INITIAL LOAD -----
loadConcept();
scoreText.innerText = `Score: ${score}`;
