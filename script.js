
const friendInput = document.getElementById("friendName");
const senderInput = document.getElementById("senderName");
const messageInput = document.getElementById("wishMessage");

const createBtn = document.getElementById("createBtn");
const resultCard = document.getElementById("resultCard");
const shareActions = document.getElementById("shareActions");

const outputName = document.getElementById("outputName");
const outputMessage = document.getElementById("outputMessage");
const outputSender = document.getElementById("outputSender");

const whatsappBtn = document.getElementById("whatsappBtn");
const copyBtn = document.getElementById("copyBtn");
const downloadBtn = document.getElementById("downloadBtn");

let currentWish = null;

// Create a personal wish
function createWish(name, message, sender) {
  currentWish = { name, message, sender };

  outputName.textContent = name;
  outputMessage.textContent = message;
  outputSender.textContent = sender || "Your Friend";

  resultCard.hidden = false;
  shareActions.hidden = false;

  resultCard.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });
}

// Create button
createBtn.addEventListener("click", () => {
  const name = friendInput.value.trim();
  const sender = senderInput.value.trim();
  const message = messageInput.value;

  if (!name) {
    alert("Please enter your friend's name!");
    friendInput.focus();
    return;
  }

  createWish(name, message, sender);

  // Update the URL so this wish can be shared
  const url = new URL(window.location.href);
  url.search = "";
  url.searchParams.set("to", name);
  url.searchParams.set("message", message);
  if (sender) {
    url.searchParams.set("from", sender);
  }

  window.history.replaceState({}, "", url);
});

// Build a personal sharing link
function getWishLink() {
  if (!currentWish) return "";

  const url = new URL(window.location.href);
  url.search = "";
  url.searchParams.set("to", currentWish.name);
  url.searchParams.set("message", currentWish.message);

  if (currentWish.sender) {
    url.searchParams.set("from", currentWish.sender);
  }

  return url.toString();
}

// WhatsApp sharing
whatsappBtn.addEventListener("click", () => {
  if (!currentWish) return;

  const link = getWishLink();

  const text =
    `🎉 Happy New Year 2027, ${currentWish.name}! ✨\n\n` +
    `${currentWish.message}\n\n` +
    `With best wishes ❤️\n${currentWish.sender || "Your Friend"}\n\n` +
    `Open your special greeting:\n${link}`;

  const whatsappURL =
    "https://wa.me/?text=" + encodeURIComponent(text);

  window.open(whatsappURL, "_blank", "noopener,noreferrer");
});

// Copy personal wish link
copyBtn.addEventListener("click", async () => {
  if (!currentWish) return;

  const link = getWishLink();

  try {
    await navigator.clipboard.writeText(link);
    copyBtn.textContent = "✓ Link Copied!";
  } catch (error) {
    const temporaryInput = document.createElement("textarea");
    temporaryInput.value = link;
    document.body.appendChild(temporaryInput);
    temporaryInput.select();

    const copied = document.execCommand("copy");
    temporaryInput.remove();

    copyBtn.textContent = copied ? "✓ Link Copied!" : "Copy Failed";
  }

  setTimeout(() => {
    copyBtn.textContent = "Copy Wish Link";
  }, 2000);
});

// Download greeting card as an image
downloadBtn.addEventListener("click", () => {
  if (!currentWish) return;

  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1350;

  const ctx = canvas.getContext("2d");

  // Background
  const gradient = ctx.createLinearGradient(0, 0, 1080, 1350);
  gradient.addColorStop(0, "#33230b");
  gradient.addColorStop(0.5, "#100e0a");
  gradient.addColorStop(1, "#080808");

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 1080, 1350);

  // Gold border
  ctx.strokeStyle = "#d9b45e";
  ctx.lineWidth = 8;
  ctx.strokeRect(35, 35, 1010, 1280);

  ctx.strokeStyle = "#8c6a2d";
  ctx.lineWidth = 2;
  ctx.strokeRect(55, 55, 970, 1240);

  // Text helper
  function drawText(text, y, size, color, font = "bold") {
    ctx.fillStyle = color;
    ctx.font = `${font} ${size}px Arial`;
    ctx.textAlign = "center";
    ctx.fillText(text, 540, y);
  }

  drawText("✦  ✧  ✦", 180, 65, "#f4d58c");
  drawText("A SPECIAL GREETING FOR", 320, 30, "#d7b768");
  drawText(currentWish.name, 440, 65, "#fff0c5");
  drawText("HAPPY NEW YEAR", 600, 55, "#f0d28a");
  drawText("2027", 760, 145, "#e5bd62");

  // Wrap message into multiple lines
  ctx.font = "32px Arial";
  ctx.fillStyle = "#e7dcc2";
  ctx.textAlign = "center";

  const words = currentWish.message.split(" ");
  let line = "";
  let y = 880;

  words.forEach((word) => {
    const testLine = line + word + " ";

    if (ctx.measureText(testLine).width > 850) {
      ctx.fillText(line, 540, y);
      line = word + " ";
      y += 50;
    } else {
      line = testLine;
    }
  });

  if (line) ctx.fillText(line, 540, y);

  drawText("WITH BEST WISHES ❤️", 1120, 32, "#e8c879");
  drawText(currentWish.sender || "Your Friend", 1190, 38, "#ffffff");

  drawText("WISHORA 2027", 1260, 25, "#c5a65c");

  const downloadLink = document.createElement("a");
  downloadLink.download = "Wishora-2027-Greeting.png";
  downloadLink.href = canvas.toDataURL("image/png");
  downloadLink.click();
});

// Load a wish from a shared link
function loadSharedWish() {
  const params = new URLSearchParams(window.location.search);

  const name = params.get("to");
  const message = params.get("message");
  const sender = params.get("from") || "";

  if (name && message) {
    friendInput.value = name;
    senderInput.value = sender;

    const validMessages = Array.from(messageInput.options)
      .map(option => option.value);

    if (validMessages.includes(message)) {
      messageInput.value = message;
    }

    createWish(name, message, sender);
  }
}

// Floating golden sparkles
function createSparkles() {
  const container = document.getElementById("sparkles");

  for (let i = 0; i < 25; i++) {
    const sparkle = document.createElement("span");

    sparkle.className = "sparkle";
    sparkle.textContent = "✦";
    sparkle.style.left = Math.random() * 100 + "%";
    sparkle.style.animationDuration =
      (5 + Math.random() * 8) + "s";
    sparkle.style.animationDelay =
      (Math.random() * 8) + "s";
    sparkle.style.fontSize =
      (8 + Math.random() * 12) + "px";

    container.appendChild(sparkle);
  }
}

createSparkles();
loadSharedWish();
let deferredPrompt;
const installBtn = document.getElementById("installBtn");

const isIOS = /iphone|ipad|ipod/i.test(
  navigator.userAgent
);

const isStandalone =
  window.matchMedia("(display-mode: standalone)").matches ||
  navigator.standalone === true;

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js");
  });
}

if (!isStandalone && isIOS) {
  installBtn.hidden = false;
}

window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  deferredPrompt = event;
  installBtn.hidden = false;
});

installBtn.addEventListener("click", async () => {
  if (deferredPrompt) {
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null;
    installBtn.hidden = true;
  } else if (isIOS) {
    alert("Safari में Share दबाएं और Add to Home Screen चुनें।");
  } else {
    alert("Browser menu में Install App या Add to Home Screen चुनें।");
  }
});

window.addEventListener("appinstalled", () => {
  installBtn.hidden = true;
});    
const wishes2027 = [
  "May your 2027 be filled with happiness and success.",
  "May all your dreams come true this year.",
  "Wishing you endless smiles and beautiful memories.",
  "May your life shine brighter than ever in 2027.",
  "A new year, a new beginning, a new hope.",
  "May success follow you wherever you go.",
  "Wishing you peace, love and happiness.",
  "May every day bring a new reason to smile.",
  "Keep shining and keep achieving your dreams.",
  "May this year be your best year ever.",
  "Wishing you lots of laughter and joy.",
  "May friendship grow stronger this year.",
  "May your hard work bring wonderful results.",
  "May your heart always stay happy.",
  "Wishing you new opportunities and adventures.",
  "May your family enjoy peace and happiness.",
  "Let 2027 bring magic into your life.",
  "May your goals become achievements.",
  "Stay positive and make beautiful memories.",
  "May every moment be special.",
  "Wishing you a golden year ahead.",
  "May happiness find you every day.",
  "Dream big and make 2027 amazing.",
  "May your journey be full of success.",
  "Sending you warm wishes for 2027.",
  "May your smile never fade.",
  "May this year bring wonderful surprises.",
  "Wishing you strength and confidence.",
  "May every sunrise bring fresh hope.",
  "Cheers to new memories and friendship.",
  "May your future be bright and beautiful.",
  "Wishing you endless positive energy.",
  "May 2027 open new doors for you.",
  "Keep believing in yourself.",
  "May your days be filled with laughter.",
  "Wishing you unforgettable moments.",
  "May your life be full of blessings.",
  "Make every second of 2027 count.",
  "May your dreams take flight.",
  "Wishing you a wonderful year ahead.",
  "May you achieve everything you work for.",
  "A fresh year with fresh possibilities.",
  "May love and kindness surround you.",
  "Stay happy, healthy and successful.",
  "May this year surprise you beautifully.",
  "Wishing you courage for every challenge.",
  "May your friendships last forever.",
  "Let your happiness sparkle like gold.",
  "May 2027 be full of great memories.",
  "Happy New Year! Keep shining always.",
  "Sending you lots of love and good wishes."
];

// Add all wishes to dropdown
const wishDropdown = document.getElementById("wishMessage");

wishDropdown.innerHTML = "";

wishes2027.forEach((wish, index) => {
  const option = document.createElement("option");
  option.value = wish;
  option.textContent = `Wish ${index + 1} - ${wish}`;
  wishDropdown.appendChild(option);
});

// Surprise wish
document.getElementById("surpriseBtn")
  .addEventListener("click", () => {
    const randomIndex = Math.floor(
      Math.random() * wishes2027.length
    );

    wishDropdown.selectedIndex = randomIndex;

    wishDropdown.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  });

// New Year Countdown
function updateCountdown() {
  const target = new Date("2027-01-01T00:00:00").getTime();
  const now = Date.now();
  const difference = target - now;

  const display = document.getElementById("countdown");

  if (difference <= 0) {
    display.textContent = "🎉 HAPPY NEW YEAR 2027!";
    return;
  }

  const days = Math.floor(difference / 86400000);
  const hours = Math.floor(
    (difference % 86400000) / 3600000
  );
  const minutes = Math.floor(
    (difference % 3600000) / 60000
  );
  const seconds = Math.floor(
    (difference % 60000) / 1000
  );

  display.textContent =
    `${days}d ${hours}h ${minutes}m ${seconds}s`;
}

updateCountdown();
setInterval(updateCountdown, 1000);
/* PHOTO UPLOAD */
const photoUpload = document.getElementById("photoUpload");
const photoPreview = document.getElementById("photoPreview");
const uploadedPhoto = document.getElementById("uploadedPhoto");

let uploadedPhotoURL = null;

photoUpload.addEventListener("change", () => {
  const file = photoUpload.files[0];

  if (!file) return;

  if (!file.type.startsWith("image/")) {
    alert("Please select an image.");
    photoUpload.value = "";
    return;
  }

  if (uploadedPhotoURL) {
    URL.revokeObjectURL(uploadedPhotoURL);
  }

  uploadedPhotoURL = URL.createObjectURL(file);
  uploadedPhoto.src = uploadedPhotoURL;
  photoPreview.hidden = false;
});

/* FIREWORKS */
const fireworksCanvas = document.createElement("canvas");
fireworksCanvas.id = "fireworksCanvas";
document.body.appendChild(fireworksCanvas);

const fireCtx = fireworksCanvas.getContext("2d");
let particles = [];

function resizeFireworks() {
  fireworksCanvas.width = window.innerWidth;
  fireworksCanvas.height = window.innerHeight;
}

window.addEventListener("resize", resizeFireworks);
resizeFireworks();

function launchFirework(x, y) {
  for (let i = 0; i < 45; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 1 + Math.random() * 5;

    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 60,
      size: 2 + Math.random() * 3
    });
  }
}

function animateFireworks() {
  fireCtx.clearRect(
    0, 0,
    fireworksCanvas.width,
    fireworksCanvas.height
  );

  particles = particles.filter(p => p.life > 0);

  particles.forEach(p => {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.025;
    p.life--;

    fireCtx.fillStyle = "#eac46c";
    fireCtx.globalAlpha = p.life / 60;

    fireCtx.beginPath();
    fireCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    fireCtx.fill();
  });

  fireCtx.globalAlpha = 1;
  requestAnimationFrame(animateFireworks);
}

animateFireworks();

createBtn.addEventListener("click", () => {
  if (currentWish) {
    launchFirework(
      window.innerWidth / 2,
      window.innerHeight / 3
    );
  }
});

/* INSTALL APP */
let deferredPrompt = null;
const installBtn = document.getElementById("installBtn");

const isIOS = /iphone|ipad|ipod/i.test(
  navigator.userAgent
);

const isInstalled =
  window.matchMedia("(display-mode: standalone)").matches ||
  navigator.standalone === true;

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js")
      .catch(error => console.error("SW Error:", error));
  });
}

if (!isInstalled && isIOS) {
  installBtn.hidden = false;
}

window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  deferredPrompt = event;
  installBtn.hidden = false;
});

installBtn.addEventListener("click", async () => {
  if (deferredPrompt) {
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null;
    installBtn.hidden = true;
  } else if (isIOS) {
    alert("Safari Share menu > Add to Home Screen चुनें।");
  } else {
    alert("अपने browser menu में Install App या Add to Home Screen देखें।");
  }
});

window.addEventListener("appinstalled", () => {
  installBtn.hidden = true;
});
                
