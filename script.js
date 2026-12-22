const intro = document.getElementById("intro");
const video = document.getElementById("introVideo");
const site = document.getElementById("site");
const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");

function finishIntro() {
  intro.classList.add("hidden");
  site.classList.remove("hidden");
  // Musik dicoba setelah video selesai. Jika browser memblokir autoplay,
  // pengunjung bisa menyalakannya lewat tombol Musik.
  playTrack(0);
}

document.getElementById("skipIntro").addEventListener("click", finishIntro);
video.addEventListener("ended", finishIntro);
video.addEventListener("error", () => {
  // Jika intro.mp4 belum dipasang, tampilkan situs setelah beberapa saat.
  setTimeout(finishIntro, 1800);
});
video.play().catch(() => {
  // Tombol "Lewati intro" tetap bisa dipakai jika autoplay video diblokir.
});

const tracks = [
  "assets/music1.mp3",
  "assets/music2.mp3",
  "assets/music3.mp3",
  "assets/music4.mp3"
];
let currentTrack = 0;
let musicOn = false;

function playTrack(index) {
  currentTrack = index;
  music.src = tracks[currentTrack];
  music.play().then(() => {
    musicOn = true;
    musicButton.textContent = "♫ Musik: ON";
  }).catch(() => {
    musicOn = false;
    musicButton.textContent = "♫ Musik: OFF";
  });
}

musicButton.addEventListener("click", () => {
  if (musicOn && !music.paused) {
    music.pause();
    musicOn = false;
    musicButton.textContent = "♫ Musik: OFF";
  } else {
    playTrack(currentTrack);
  }
});
music.addEventListener("ended", () => {
  playTrack((currentTrack + 1) % tracks.length);
});

function renderCategory(category) {
  const target = document.getElementById(category + "-list");
  const apps = appData[category] || [];
  if (!apps.length) {
    target.innerHTML = '<div class="empty">Belum ada aplikasi. Tambahkan lewat file apps.js.</div>';
    return;
  }
  target.innerHTML = apps.map(app => {
    const safeLink = app.linkDownload || "#";
    return `
      <article class="app-card">
        <div class="app-head">
          <img class="app-icon" src="${app.icon || "assets/app-icon.png"}" alt=""
               onerror="this.src='assets/app-icon.png'">
          <div><h3>${app.nama}</h3><small>${app.developer || "Developer tidak dicantumkan"}</small></div>
        </div>
        <div class="app-meta">Ukuran: ${app.ukuran || "-"}</div>
        <a class="download" href="${safeLink}" target="_blank" rel="noopener">DOWNLOAD ↗</a>
      </article>`;
  }).join("");
}

["apk-mobi", "tools-andro", "aplikasi-android"].forEach(renderCategory);
document.getElementById("tweaks-content").textContent = tweaksText;
