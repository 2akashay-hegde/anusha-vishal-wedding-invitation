"use strict";

document.documentElement.classList.add("js");

const translations = {
  en: {
    play: "Play music",
    pause: "Pause music"
  },
  kn: {
    play: "ಸಂಗೀತ ಪ್ಲೇ ಮಾಡಿ",
    pause: "ಸಂಗೀತ ವಿರಾಮಗೊಳಿಸಿ"
  }
};

const languageToggle = document.getElementById("languageToggle");
const musicToggle = document.getElementById("musicToggle");
const musicLabel = document.getElementById("musicLabel");
const backgroundMusic = document.getElementById("backgroundMusic");
const liveStatus = document.getElementById("liveStatus");
const invitationLink = document.querySelector('.invitation-cover__actions a[href="#schedule"]');
const scheduleSection = document.getElementById("schedule");
let currentLanguage = "en";
let statusTimeout;

invitationLink.addEventListener("click", (event) => {
  event.preventDefault();
  window.history.pushState(null, "", "#schedule");
  scheduleSection.scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    block: "start"
  });
});

function showStatus(message) {
  liveStatus.textContent = message;
  window.clearTimeout(statusTimeout);
  statusTimeout = window.setTimeout(() => {
    liveStatus.textContent = "";
  }, 6000);
}

function updateMusicLabel() {
  const isPlaying = !backgroundMusic.paused;
  musicLabel.textContent = translations[currentLanguage][isPlaying ? "pause" : "play"];
  musicToggle.setAttribute("aria-pressed", String(isPlaying));
}

function setLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  document.body.classList.toggle("kn", language === "kn");
  document.querySelectorAll("[data-en][data-kn]").forEach((element) => {
    element.textContent = element.dataset[language];
  });

  languageToggle.textContent = language === "en" ? "ಕನ್ನಡ" : "English";
  languageToggle.setAttribute("aria-label", language === "en" ? "Switch to Kannada" : "Switch to English");
  updateMusicLabel();
}

languageToggle.addEventListener("click", () => {
  setLanguage(currentLanguage === "en" ? "kn" : "en");
});

musicToggle.addEventListener("click", async () => {
  if (!backgroundMusic.paused) {
    backgroundMusic.pause();
    updateMusicLabel();
    return;
  }

  try {
    await backgroundMusic.play();
    liveStatus.textContent = "";
    updateMusicLabel();
  } catch (error) {
    updateMusicLabel();
    showStatus(error.name === "NotAllowedError"
      ? "Tap the music button again to allow playback."
      : "Music could not be played. Check that the MP3 file is available.");
  }
});
