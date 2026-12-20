"use strict";

document.documentElement.classList.add("js");

const translations = {
  en: {
    play: "Play music",
    pause: "Pause music",
    openMenu: "Open navigation",
    closeMenu: "Close navigation",
    countdownComplete: "With love and blessings, the celebrations have begun.",
    rsvp: "Namaskara! I would love to RSVP for Anusha and Vishal's wedding celebrations on 28 February and 7 March 2027.",
    shareTitle: "Anusha & Vishal — Wedding Invitation",
    shareText: "Join Anusha and Vishal for their wedding celebrations in Karnataka."
  },
  kn: {
    play: "ಸಂಗೀತ ಪ್ಲೇ ಮಾಡಿ",
    pause: "ಸಂಗೀತ ವಿರಾಮಗೊಳಿಸಿ",
    openMenu: "ನ್ಯಾವಿಗೇಶನ್ ತೆರೆಯಿರಿ",
    closeMenu: "ನ್ಯಾವಿಗೇಶನ್ ಮುಚ್ಚಿರಿ",
    countdownComplete: "ಪ್ರೀತಿ ಮತ್ತು ಆಶೀರ್ವಾದಗಳೊಂದಿಗೆ, ನಮ್ಮ ಸಂಭ್ರಮ ಆರಂಭವಾಗಿದೆ.",
    rsvp: "ನಮಸ್ಕಾರ! 2027ರ ಫೆಬ್ರವರಿ 28 ಮತ್ತು ಮಾರ್ಚ್ 7ರಂದು ನಡೆಯುವ ಅನುಷಾ ಮತ್ತು ವಿಶಾಲ್ ಅವರ ಮದುವೆ ಸಮಾರಂಭಕ್ಕೆ ನನ್ನ ಹಾಜರಾತಿ ತಿಳಿಸುತ್ತಿದ್ದೇನೆ.",
    shareTitle: "ಅನುಷಾ ಮತ್ತು ವಿಶಾಲ್ — ಮದುವೆ ಆಮಂತ್ರಣ",
    shareText: "ಕರ್ನಾಟಕದಲ್ಲಿ ನಡೆಯುವ ಅನುಷಾ ಮತ್ತು ವಿಶಾಲ್ ಅವರ ಮದುವೆ ಸಮಾರಂಭಕ್ಕೆ ಬನ್ನಿ."
  }
};

const invitationImagePath = "";
const languageToggle = document.getElementById("languageToggle");
const musicToggle = document.getElementById("musicToggle");
const musicLabel = document.getElementById("musicLabel");
const backgroundMusic = document.getElementById("backgroundMusic");
const liveStatus = document.getElementById("liveStatus");
const menuToggle = document.getElementById("menuToggle");
const mobileLinks = document.getElementById("mobileLinks");
const invitationCover = document.getElementById("invitationCover");
const invitationContent = document.getElementById("invitationContent");
let currentLanguage = "en";
let statusTimeout;

function revealInvitationContent(event) {
  event.preventDefault();
  invitationCover.hidden = true;
  invitationContent.hidden = false;
  const heroTitle = document.getElementById("heroTitle");
  heroTitle.focus();
  window.scrollTo(0, 0);
}

document.getElementById("openInvitation").addEventListener("click", revealInvitationContent);
document.getElementById("skipInvitation").addEventListener("click", revealInvitationContent);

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

function updateRsvpLink() {
  const message = translations[currentLanguage].rsvp;
  document.getElementById("whatsappRsvp").href = `https://wa.me/?text=${encodeURIComponent(message)}`;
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
  menuToggle.setAttribute("aria-label", translations[language][mobileLinks.hidden ? "openMenu" : "closeMenu"]);
  updateMusicLabel();
  updateRsvpLink();

  document.querySelectorAll("[data-alt-en][data-alt-kn]").forEach((button) => {
    const alt = button.dataset[language === "en" ? "altEn" : "altKn"];
    button.querySelector("img").alt = alt;
  });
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

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", translations[currentLanguage][isOpen ? "openMenu" : "closeMenu"]);
  mobileLinks.hidden = isOpen;
});

mobileLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileLinks.hidden = true;
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", translations[currentLanguage].openMenu);
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !mobileLinks.hidden) {
    mobileLinks.hidden = true;
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", translations[currentLanguage].openMenu);
  }
});

const weddingTimestamp = new Date("2027-02-28T10:05:00+05:30").getTime();
function updateCountdown() {
  const remaining = weddingTimestamp - Date.now();
  if (remaining <= 0) {
    ["days", "hours", "minutes", "seconds"].forEach((id) => {
      document.getElementById(id).textContent = "0";
    });
    document.getElementById("countdownNote").textContent = translations[currentLanguage].countdownComplete;
    return;
  }

  document.getElementById("days").textContent = String(Math.floor(remaining / 86400000));
  document.getElementById("hours").textContent = String(Math.floor((remaining % 86400000) / 3600000));
  document.getElementById("minutes").textContent = String(Math.floor((remaining % 3600000) / 60000));
  document.getElementById("seconds").textContent = String(Math.floor((remaining % 60000) / 1000));
}

updateCountdown();
window.setInterval(updateCountdown, 1000);

const calendarEvents = {
  wedding: {
    filename: "anusha-vishal-wedding-ceremony.ics",
    start: "DTSTART:20270228T043500Z",
    summary: "Wedding Ceremony — Anusha & Vishal",
    location: "Goli Temple, Sirsi, Karnataka",
    description: "Sunday, 28 February 2027. Muhurtham: 10:05 AM IST. Venue: Goli Temple, Sirsi."
  },
  groom: {
    filename: "anusha-vishal-grooms-house-ceremony.ics",
    start: "DTSTART;VALUE=DATE:20270228",
    end: "DTEND;VALUE=DATE:20270301",
    summary: "Groom's House Ceremony — Anusha & Vishal",
    location: "Kangod, Sirsi, Karnataka",
    description: "Sunday, 28 February 2027. Time: Godhuli Muhurta. Venue: Kangod, Sirsi."
  },
  reception: {
    filename: "anusha-vishal-reception.ics",
    start: "DTSTART:20270307T060000Z",
    summary: "Reception — Anusha & Vishal",
    location: "Havyaka Mahasabha, Bangalore, Karnataka",
    description: "Sunday, 7 March 2027. 11:30 AM IST onwards. Venue: Havyaka Mahasabha, Bangalore."
  }
};

function escapeCalendarText(value) {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/\r?\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

function downloadCalendarEvent(eventKey) {
  const event = calendarEvents[eventKey];
  if (!event) {
    showStatus("This calendar event could not be found.");
    return;
  }

  const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Anusha and Vishal//Wedding Invitation//EN",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:${eventKey}-2027@anusha-vishal-wedding`,
    `DTSTAMP:${stamp}`,
    event.start
  ];
  if (event.end) lines.push(event.end);
  lines.push(
    `SUMMARY:${escapeCalendarText(event.summary)}`,
    `LOCATION:${escapeCalendarText(event.location)}`,
    `DESCRIPTION:${escapeCalendarText(event.description)}`,
    "END:VEVENT",
    "END:VCALENDAR"
  );

  const file = new Blob([`${lines.join("\r\n")}\r\n`], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = url;
  link.download = event.filename;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

document.querySelectorAll("[data-calendar]").forEach((button) => {
  button.addEventListener("click", () => downloadCalendarEvent(button.dataset.calendar));
});

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
function openLightbox(src, alt) {
  lightboxImage.src = src;
  lightboxImage.alt = alt;
  lightbox.showModal();
}

document.querySelectorAll("[data-lightbox]").forEach((button) => {
  button.addEventListener("click", () => {
    const alt = button.querySelector("img").alt;
    openLightbox(button.dataset.lightbox, alt);
  });
});

document.getElementById("lightboxClose").addEventListener("click", () => lightbox.close());
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.close();
});

if (invitationImagePath) {
  const invitationImage = document.getElementById("invitationImage");
  invitationImage.src = invitationImagePath;
  invitationImage.hidden = false;
  document.getElementById("invitationMissing").hidden = true;
  document.getElementById("invitationActions").hidden = false;
  document.getElementById("invitationDownload").href = invitationImagePath;
  invitationImage.addEventListener("click", () => openLightbox(invitationImagePath, invitationImage.alt));
  document.getElementById("invitationZoom").addEventListener("click", () => {
    openLightbox(invitationImagePath, invitationImage.alt);
  });
}

const shareInvitation = document.getElementById("shareInvitation");
shareInvitation.addEventListener("click", async () => {
  const shareData = {
    title: translations[currentLanguage].shareTitle,
    text: translations[currentLanguage].shareText,
    url: window.location.href
  };

  if (navigator.share) {
    try {
      await navigator.share(shareData);
    } catch (error) {
      if (error.name !== "AbortError") showStatus("The invitation could not be shared from this browser.");
    }
    return;
  }

  try {
    await navigator.clipboard.writeText(`${shareData.text} ${shareData.url}`);
    showStatus(currentLanguage === "en" ? "Invitation link copied." : "ಆಮಂತ್ರಣದ ಲಿಂಕ್ ನಕಲಿಸಲಾಗಿದೆ.");
  } catch {
    showStatus(currentLanguage === "en"
      ? "Copy the invitation link from your browser's address bar."
      : "ಬ್ರೌಸರ್ ವಿಳಾಸ ಪಟ್ಟಿಯಿಂದ ಆಮಂತ್ರಣದ ಲಿಂಕ್ ನಕಲಿಸಿ.");
  }
});

const observer = "IntersectionObserver" in window
  ? new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 })
  : null;

document.querySelectorAll(".reveal").forEach((element) => {
  if (observer && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    observer.observe(element);
  } else {
    element.classList.add("is-visible");
  }
});

updateRsvpLink();
