const galleryItems = [
  { title: "لحظة ١", image: "assets/WhatsApp Image 2026-12-14 at 8.42.37 PM.jpeg" },
  { title: "لحظة ٢", image: "assets/WhatsApp Image 2026-12-14 at 8.42.38 PM (1).jpeg" },
  { title: "لحظة ٣", image: "assets/WhatsApp Image 2026-12-14 at 8.42.38 PM (2).jpeg" },
  { title: "لحظة ٤", image: "assets/WhatsApp Image 2026-12-14 at 8.42.38 PM (3).jpeg" },
  { title: "لحظة ٥", image: "assets/WhatsApp Image 2026-12-14 at 8.42.38 PM (4).jpeg" },
  { title: "لحظة ٦", image: "assets/WhatsApp Image 2026-12-14 at 8.42.38 PM.jpeg" },
  { title: "لحظة ٧", image: "assets/WhatsApp Image 2026-12-14 at 8.42.39 PM (1).jpeg" },
  { title: "لحظة ٨", image: "assets/WhatsApp Image 2026-12-14 at 8.42.39 PM (2).jpeg" },
  { title: "لحظة ٩", image: "assets/WhatsApp Image 2026-12-14 at 8.42.39 PM (3).jpeg" },
  { title: "لحظة ١٠", image: "assets/WhatsApp Image 2026-12-14 at 8.42.39 PM (4).jpeg" },
  { title: "لحظة ١١", image: "assets/WhatsApp Image 2026-12-14 at 8.42.39 PM.jpeg" },
  { title: "لحظة ١٢", image: "assets/WhatsApp Image 2026-12-14 at 8.42.40 PM (1).jpeg" },
  { title: "لحظة ١٣", image: "assets/WhatsApp Image 2026-12-14 at 8.42.40 PM (2).jpeg" },
  { title: "لحظة ١٤", image: "assets/WhatsApp Image 2026-12-14 at 8.42.40 PM (3).jpeg" },
  { title: "لحظة ١٥", image: "assets/WhatsApp Image 2026-12-14 at 8.42.40 PM.jpeg" },
];

const heartMessages = [
  "ضحكتك بتخلّي اليوم أخف.",
  "وجودك هدية من غير مناسبة.",
  "إنتِ جميلة، من جوّه وبرّه.",
  "الدنيا محظوظة بوجودك فيها.",
  "خليكي دايمًا قريبة من أحلامك.",
  "فيكي طمأنينة ما تتوصفش.",
  "تستاهلي كل حاجة حلوة.",
  "قلبك الحلو بيبان في كل تفصيلة.",
  "كل يوم فيه سبب جديد نحبك عشانه.",
  "إنتِ الحكاية الأحلى في كل الحكايات.",
];

const gallery = document.querySelector("#gallery");
const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector("#lightbox-image");
const lightboxCaption = document.querySelector("#lightbox-caption");
const lightboxCount = document.querySelector("#lightbox-count");
const announcer = document.querySelector("#site-announcer");
let activeImageIndex = 0;
let returnFocusTo = null;

function renderGallery() {
  galleryItems.forEach((item, index) => {
    const card = document.createElement("button");
    card.className = "gallery-card";
    card.type = "button";
    card.setAttribute("aria-label", `عرض الصورة ${index + 1}: ${item.title}`);

    const image = document.createElement("img");
    image.src = item.image;
    image.alt = item.title;
    image.loading = "lazy";
    image.decoding = "async";

    const caption = document.createElement("span");
    caption.className = "gallery-caption";
    caption.innerHTML = `<span>${String(index + 1).padStart(2, "0")}</span><span>${item.title}</span>`;

    card.append(image, caption);
    card.addEventListener("click", () => openLightbox(index, card));
    gallery.append(card);
  });
}

function updateLightbox() {
  const item = galleryItems[activeImageIndex];
  lightboxImage.src = item.image;
  lightboxImage.alt = item.title;
  lightboxCaption.textContent = item.title;
  lightboxCount.textContent = `${String(activeImageIndex + 1).padStart(2, "0")} / ${galleryItems.length}`;
}

function openLightbox(index, trigger) {
  activeImageIndex = index;
  returnFocusTo = trigger;
  updateLightbox();
  lightbox.classList.add("is-visible");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  document.querySelector("#lightbox-close").focus();
}

function closeLightbox() {
  lightbox.classList.remove("is-visible");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (returnFocusTo) returnFocusTo.focus();
}

function changeLightboxImage(direction) {
  activeImageIndex = (activeImageIndex + direction + galleryItems.length) % galleryItems.length;
  updateLightbox();
}

renderGallery();

const heartGrid = document.querySelector("#heart-grid");
const openedHearts = new Set();
heartMessages.forEach((message, index) => {
  const button = document.createElement("button");
  button.className = "heart-button";
  button.type = "button";
  button.setAttribute("aria-label", `افتحي القلب رقم ${index + 1}`);
  button.setAttribute("aria-pressed", "false");
  button.innerHTML = '<span aria-hidden="true">♥</span>';
  button.addEventListener("click", () => {
    openedHearts.add(index);
    button.classList.add("is-open");
    button.setAttribute("aria-pressed", "true");
    button.setAttribute("aria-label", `القلب رقم ${index + 1}: ${message}`);
    document.querySelector("#heart-count").textContent = new Intl.NumberFormat("ar").format(openedHearts.size);
    document.querySelector("#heart-message").textContent = message;
  });
  heartGrid.append(button);
});

document.querySelector("#enter-button").addEventListener("click", () => {
  document.body.classList.add("entering");
  document.querySelector("#site-shell").setAttribute("aria-hidden", "false");
  window.setTimeout(() => {
    document.body.classList.remove("intro-active");
    document.querySelector("#welcome").setAttribute("aria-hidden", "true");
    document.querySelector("#home").focus({ preventScroll: true });
    document.querySelector("#home").scrollIntoView({ behavior: "smooth" });
  }, 900);
});

const envelope = document.querySelector("#envelope");
envelope.addEventListener("click", () => {
  const isOpen = envelope.classList.toggle("is-open");
  envelope.setAttribute("aria-expanded", String(isOpen));
  envelope.setAttribute("aria-label", isOpen ? "أغلقي الرسالة" : "افتحي الرسالة");
});

document.querySelector("#lightbox-close").addEventListener("click", closeLightbox);
document.querySelector("#lightbox-prev").addEventListener("click", () => changeLightboxImage(-1));
document.querySelector("#lightbox-next").addEventListener("click", () => changeLightboxImage(1));
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (event) => {
  if (!lightbox.classList.contains("is-visible")) return;
  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowRight") changeLightboxImage(-1);
  if (event.key === "ArrowLeft") changeLightboxImage(1);
});

const welcomeStars = document.querySelector("#welcome-stars");
const endingStars = document.querySelector("#ending-stars");
for (let index = 0; index < 38; index += 1) {
  const star = document.createElement("span");
  star.className = "welcome-star";
  star.style.left = `${(index * 47 + 13) % 100}%`;
  star.style.top = `${(index * 71 + 9) % 100}%`;
  star.style.setProperty("--duration", `${3 + (index % 5)}s`);
  star.style.animationDelay = `${(index % 7) * -0.6}s`;
  welcomeStars.append(star);

  if (index < 26) {
    const finalStar = document.createElement("span");
    finalStar.className = "ending-star";
    finalStar.textContent = index % 4 === 0 ? "✦" : "·";
    finalStar.style.left = `${(index * 59 + 7) % 100}%`;
    finalStar.style.top = `${(index * 43 + 6) % 100}%`;
    finalStar.style.fontSize = `${10 + (index % 3) * 5}px`;
    finalStar.style.setProperty("--duration", `${3 + (index % 4)}s`);
    finalStar.style.animationDelay = `${(index % 5) * -0.7}s`;
    endingStars.append(finalStar);
  }
}

document.querySelector("#back-to-top").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

const musicToggle = document.querySelector("#music-toggle");
const musicStatus = document.querySelector("#music-status");
const musicCaption = document.querySelector("#music-caption");
const soundBars = document.querySelector("#sound-bars");
const backgroundMusic = document.querySelector("#background-music");
backgroundMusic.volume = 0.65;

function updateMusicControls(isPlaying) {
  musicToggle.classList.toggle("is-playing", isPlaying);
  musicToggle.setAttribute("aria-label", isPlaying ? "إيقاف الموسيقى" : "تشغيل الموسيقى");
  musicToggle.setAttribute("aria-pressed", String(isPlaying));
  soundBars.classList.toggle("is-playing", isPlaying);
  musicStatus.textContent = "لحظة موسيقية لإيناس";
  musicCaption.textContent = isPlaying ? "تُعزف الآن — اضغطي للإيقاف" : "اضغطي للاستماع";
}

backgroundMusic.addEventListener("play", () => updateMusicControls(true));
backgroundMusic.addEventListener("pause", () => updateMusicControls(false));
backgroundMusic.addEventListener("error", () => {
  musicCaption.textContent = "تعذّر تحميل ملف الموسيقى";
  announcer.textContent = "تعذّر تحميل ملف الموسيقى.";
  console.error("Could not load the background music.", backgroundMusic.error);
});

musicToggle.addEventListener("click", async () => {
  if (!backgroundMusic.paused) {
    backgroundMusic.pause();
    return;
  }
  try {
    await backgroundMusic.play();
  } catch (error) {
    musicCaption.textContent = "تعذّر تشغيل الموسيقى — جرّبي مرة أخرى";
    announcer.textContent = "تعذّر تشغيل الموسيقى. جرّبي مرة أخرى.";
    console.error("Could not start the background music.", error);
  }
});
