const reasons = [
  "I love the way you smile 💕",
  "You make my bad days better ☀️",
  "I feel safe when I’m with you 🤍",
  "You understand me without words 🥰",
  "You inspire me to be better 💫",
  "Your laugh is my favorite sound 😍",
  "You make life more beautiful 🌸",
  "You are my peace 🕊️",
  "You believe in me 💖",
  "You are simply YOU ❤️"
];

const reasonText = document.getElementById("reason");
const startBtn = document.getElementById("startBtn");
const btn = document.getElementById("btn");
const bgMusic = document.getElementById("bgMusic");

let clickCount = 0;

// ❤️ Create floating hearts
function createHeart() {
  const heart = document.createElement("span");
  heart.innerHTML = "❤️";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = (Math.random() * 3 + 3) + "s";
  document.querySelector(".hearts").appendChild(heart);
  setTimeout(() => heart.remove(), 6000);
}

// 🌸 Create floating flowers
function createFlower() {
  const flower = document.createElement("span");
  flower.innerHTML = "🌸";
  flower.style.left = Math.random() * 100 + "vw";
  flower.style.animationDuration = (Math.random() * 3 + 3) + "s";
  document.querySelector(".flowers").appendChild(flower);
  setTimeout(() => flower.remove(), 6000);
}

// ❤️ Start button event
startBtn.addEventListener("click", () => {
  bgMusic.play();
  setInterval(() => {
    createHeart();
    createFlower();
  }, 300);
  startBtn.style.display = "none";
  btn.style.display = "inline-block";
  reasonText.textContent = "Click the button to see why 💕";
});

// ❤️ Show another reason
btn.addEventListener("click", () => {
  clickCount++;
  if (clickCount < 10) {
    const randomIndex = Math.floor(Math.random() * reasons.length);
    reasonText.textContent = reasons[randomIndex];
  } else {
    reasonText.textContent = "I love you forever, my ❤️ Carol Mumbi!";
    // Add extra hearts + flowers fast
    const interval = setInterval(() => {
      createHeart();
      createFlower();
    }, 150);
    // Stop extra animations after 10s
    setTimeout(() => clearInterval(interval), 10000);
    btn.disabled = true; // Prevent further clicks
  }
});