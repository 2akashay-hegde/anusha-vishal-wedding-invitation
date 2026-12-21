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
const invitationLink = document.querySelector('.invitation-cover__actions a[href="#celebrations"]');
const celebrationDetails = document.getElementById("celebrations");
const countdown = document.getElementById("weddingCountdown");
let currentLanguage = "en";
let statusTimeout;

if (invitationLink && celebrationDetails) {
  invitationLink.addEventListener("click", (event) => {
    event.preventDefault();
    window.history.pushState(null, "", "#celebrations");
    celebrationDetails.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "start"
    });
  });
}

function showStatus(message) {
  if (!liveStatus) return;
  liveStatus.textContent = message;
  window.clearTimeout(statusTimeout);
  statusTimeout = window.setTimeout(() => {
    liveStatus.textContent = "";
  }, 6000);
}

function updateMusicLabel() {
  if (!backgroundMusic || !musicLabel || !musicToggle) return;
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

  if (languageToggle) {
    languageToggle.textContent = language === "en" ? "ಕನ್ನಡ" : "English";
    languageToggle.setAttribute("aria-label", language === "en" ? "Switch to Kannada" : "Switch to English");
  }
  updateMusicLabel();
}

if (languageToggle) {
  languageToggle.addEventListener("click", () => {
    setLanguage(currentLanguage === "en" ? "kn" : "en");
  });
}

if (musicToggle && backgroundMusic && musicLabel) {
  musicToggle.addEventListener("click", async () => {
    if (!backgroundMusic.paused) {
      backgroundMusic.pause();
      updateMusicLabel();
      return;
    }

    try {
      await backgroundMusic.play();
      if (liveStatus) liveStatus.textContent = "";
      updateMusicLabel();
    } catch (error) {
      updateMusicLabel();
      showStatus(error.name === "NotAllowedError"
        ? "Tap the music button again to allow playback."
        : "Music could not be played. Check that the MP3 file is available.");
    }
  });
}

if (countdown) {
  const weddingDate = new Date("2027-02-28T10:05:00+05:30").getTime();
  const units = {
    days: document.getElementById("countdownDays"),
    hours: document.getElementById("countdownHours"),
    minutes: document.getElementById("countdownMinutes"),
    seconds: document.getElementById("countdownSeconds")
  };
  let countdownTimer;

  function updateCountdown() {
    const remaining = Math.max(0, weddingDate - Date.now());
    units.days.textContent = String(Math.floor(remaining / 86400000));
    units.hours.textContent = String(Math.floor((remaining / 3600000) % 24)).padStart(2, "0");
    units.minutes.textContent = String(Math.floor((remaining / 60000) % 60)).padStart(2, "0");
    units.seconds.textContent = String(Math.floor((remaining / 1000) % 60)).padStart(2, "0");

    if (remaining === 0 && countdownTimer) window.clearInterval(countdownTimer);
  }

  updateCountdown();
  countdownTimer = window.setInterval(updateCountdown, 1000);
}
