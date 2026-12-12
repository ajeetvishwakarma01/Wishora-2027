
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
