const girlfriendName = "Cutiee...";
const yourName = "Sathin";

const startScreen = document.getElementById("start-screen");
const mainContent = document.getElementById("main-content");
const startButton = document.getElementById("start-btn");
const wishButton = document.getElementById("wish-btn");
const wishSectionAnchor = document.getElementById("wish-section-anchor");
const birdFlightStage = document.getElementById("bird-flight-stage");
const popupOverlay = document.getElementById("birthday-popup-overlay");
const wishPopupCard = document.getElementById("wish-popup-card");
const giftPopupCard = document.getElementById("gift-popup-card");
const seeGiftButton = document.getElementById("see-gift-btn");

let birdTimer = null;
let popupTimer = null;

function setNames() {
  document.getElementById("girlfriend-name-hero").textContent = girlfriendName;
  document.getElementById("girlfriend-name-popup").textContent = girlfriendName;
  document.getElementById("girlfriend-name-gift").textContent = girlfriendName;
  document.getElementById("your-name").textContent = yourName;
}

function createParticles() {
  const heartsContainer = document.getElementById("hearts-container");
  const balloonsContainer = document.getElementById("balloons-container");
  const starsContainer = document.getElementById("stars-container");

  for (let index = 0; index < 32; index += 1) {
    const heart = document.createElement("span");
    heart.className = "heart";
    heart.textContent = "❤";
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.animationDelay = `${Math.random() * 8}s`;
    heart.style.animationDuration = `${6 + Math.random() * 6}s`;
    heart.style.fontSize = `${16 + Math.random() * 18}px`;
    heartsContainer.appendChild(heart);
  }

  for (let index = 0; index < 18; index += 1) {
    const balloon = document.createElement("span");
    balloon.className = "balloon";
    balloon.textContent = "🎈";
    balloon.style.left = `${Math.random() * 100}%`;
    balloon.style.animationDelay = `${Math.random() * 7}s`;
    balloon.style.animationDuration = `${8 + Math.random() * 8}s`;
    balloon.style.fontSize = `${28 + Math.random() * 18}px`;
    balloonsContainer.appendChild(balloon);
  }

  for (let index = 0; index < 24; index += 1) {
    const star = document.createElement("span");
    star.className = "sparkle-star";
    star.textContent = "✨";
    star.style.top = `${Math.random() * 100}%`;
    star.style.left = `${Math.random() * 100}%`;
    star.style.animationDelay = `${Math.random() * 4}s`;
    starsContainer.appendChild(star);
  }
}

function openBirthdayWish() {
  const buttonRect = wishButton.getBoundingClientRect();

  birdFlightStage.style.setProperty(
    "--bird-start-x",
    `${buttonRect.left + buttonRect.width / 2}px`
  );
  birdFlightStage.style.setProperty(
    "--bird-start-y",
    `${buttonRect.top + buttonRect.height / 2}px`
  );

  wishSectionAnchor.hidden = false;
  giftPopupCard.hidden = true;
  wishPopupCard.hidden = false;
  popupOverlay.hidden = true;
  birdFlightStage.hidden = true;

  window.clearTimeout(birdTimer);
  window.clearTimeout(popupTimer);

  birdTimer = window.setTimeout(() => {
    birdFlightStage.hidden = false;
  }, 40);

  popupTimer = window.setTimeout(() => {
    birdFlightStage.hidden = true;
    popupOverlay.hidden = false;

    wishSectionAnchor.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  }, 1750);
}

function closeBirthdayPopup() {
  popupOverlay.hidden = true;
  giftPopupCard.hidden = true;
  wishPopupCard.hidden = false;
}

startButton.addEventListener("click", () => {
  startScreen.hidden = true;
  mainContent.hidden = false;
});

wishButton.addEventListener("click", openBirthdayWish);

seeGiftButton.addEventListener("click", () => {
  wishPopupCard.hidden = true;
  giftPopupCard.hidden = false;
});

document.querySelectorAll("[data-close-popup]").forEach((button) => {
  button.addEventListener("click", closeBirthdayPopup);
});

popupOverlay.addEventListener("click", (event) => {
  if (event.target === popupOverlay) {
    closeBirthdayPopup();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !popupOverlay.hidden) {
    closeBirthdayPopup();
  }
});

window.addEventListener("beforeunload", () => {
  window.clearTimeout(birdTimer);
  window.clearTimeout(popupTimer);
});

setNames();
createParticles();
