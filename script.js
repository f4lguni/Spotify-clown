console.log("Spotify Clone Loaded");

// Song list (auto-load can be added later via backend)
let songs = [
  { name: "NIVIRO - Uncharted", path: "songs/NIVIRO - Uncharted.mp3", cover: "cover.svg" },
  { name: "RAIZHELL, CLOUD ZERO - KILL ZONE", path: "songs/RAIZHELL, CLOUD ZERO - KILL ZONE.mp3", cover: "cover.svg" },
  { name: "NORTHNIGHT - First Class", path: "songs/NORTHNIGHT - First Class.mp3", cover: "cover.svg" },
  { name: "Rameses B - Set Me Free", path: "songs/Rameses B - Set Me Free.mp3", cover: "cover.svg" },
  { name: "Ailow - akina", path: "songs/Ailow - akina.mp3", cover: "cover.svg" },
  { name: "(Re_Verse)", path: "songs/(Re_Verse).mp3", cover: "cover.svg" },
  { name: "Marin Hoxha, Maestro Chives, Chris Linton - Warrior", path: "songs/Marin Hoxha, Maestro Chives, Chris Linton - Warrior.mp3", cover: "cover.svg" },
  { name: "Justin OH, Jantine - Funeral", path: "songs/Justin OH, Jantine - Funeral.mp3", cover: "cover.svg" },
  { name: "Taylor Torrence, Kyra Mastro - Want Your Body", path: "songs/Taylor Torrence, Kyra Mastro - Want Your Body.mp3", cover: "cover.svg" },
];

let songIndex = 0;
let audio = new Audio(songs[songIndex].path);
let masterPlay = document.getElementById("masterPlay");
let myProgressBar = document.getElementById("myProgressBar");
let currentSong = document.getElementById("currentSong");
let gif = document.getElementById("gif");
let container = document.getElementById("songItemContainer");

// Create song list dynamically
songs.forEach((song, i) => {
  let item = document.createElement("div");
  item.classList.add("songItem");
  item.innerHTML = `
    <img src="${song.cover}" alt="cover">
    <div class="songDetails">
      <span>${song.name}</span>
      <span class="timeStamp">3:30</span>
    </div>
    <i class="fa-solid fa-play songPlayBtn" data-index="${i}"></i>
  `;
  container.appendChild(item);
});

// Play / Pause main control
masterPlay.addEventListener("click", () => {
  if (audio.paused || audio.currentTime <= 0) {
    audio.play();
    masterPlay.classList.replace("fa-play", "fa-pause");
    gif.classList.add("playing");
    document.querySelector(".songInfo").classList.add("playing");
  } else {
    audio.pause();
    masterPlay.classList.replace("fa-pause", "fa-play");
    gif.classList.remove("playing");
    document.querySelector(".songInfo").classList.remove("playing");
  }
});

// Update progress bar
audio.addEventListener("timeupdate", () => {
  let progress = parseInt((audio.currentTime / audio.duration) * 100);
  myProgressBar.value = progress;
});

// Seek manually
myProgressBar.addEventListener("change", () => {
  audio.currentTime = (myProgressBar.value * audio.duration) / 100;
});

// Song play buttons
document.querySelectorAll(".songPlayBtn").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    songIndex = parseInt(e.target.getAttribute("data-index"));
    playSong(songIndex);
  });
});

// Next / Previous
document.getElementById("nextBtn").addEventListener("click", () => {
  songIndex = (songIndex + 1) % songs.length;
  playSong(songIndex);
});

document.getElementById("prevBtn").addEventListener("click", () => {
  songIndex = (songIndex - 1 + songs.length) % songs.length;
  playSong(songIndex);
});

// Function to play specific song
function playSong(index) {
  audio.src = songs[index].path;
  currentSong.textContent = songs[index].name;
  audio.currentTime = 0;
  audio.play();
  masterPlay.classList.replace("fa-play", "fa-pause");
  gif.classList.add("playing");
  document.querySelector(".songInfo").classList.add("playing");
}
