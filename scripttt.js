
// Get HTML elements
const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

const songTitle = document.getElementById("song-title");
const artist = document.getElementById("artist");

const progress = document.getElementById("progress");
const currentTime = document.getElementById("current-time");
const duration = document.getElementById("duration");

const volume = document.getElementById("volume");
const playlist = document.getElementById("playlist");
const autoplay = document.getElementById("autoplay");

// Music collection
const songs = [
    {
        title: "Chinna Thamarai",
        artist: "Krish & Suchitra",
        src: "songs/song1.mp3"
    },
    {
        title: "Rathinamo Muthinamo",
        artist: "Saurav Srisan & Tanisha Gnanavel",
        src: "songs/song2.mp3"
    },
    {
        title: "Krishna Flute Bgm",
        artist: "Kiran Vinkar",
        src: "songs/song3.mp3"
    }
];

let songIndex = 0;

// Format seconds into minutes
function formatTime(seconds) {
    if (!Number.isFinite(seconds)) return "0:00";

    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);

    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
}

// Load song
function loadSong(index) {
    const song = songs[index];

    songTitle.textContent = song.title;
    artist.textContent = song.artist;

    audio.src = song.src;

    updatePlaylist();
}

// Play song
function playSong() {
    audio.play()
        .then(() => {
            playBtn.innerHTML =
                '<i class="fa-solid fa-pause"></i>';
        })
        .catch(() => {
            playBtn.innerHTML =
                '<i class="fa-solid fa-play"></i>';
            alert("Unable to play this song. Check your MP3 file.");
        });
}

// Pause song
function pauseSong() {
    audio.pause();

    playBtn.innerHTML =
        '<i class="fa-solid fa-play"></i>';
}

// Play / Pause button
playBtn.addEventListener("click", () => {
    if (audio.paused) {
        playSong();
    } else {
        pauseSong();
    }
});

// Next song
function nextSong() {
    songIndex++;

    if (songIndex >= songs.length) {
        songIndex = 0;
    }

    loadSong(songIndex);
    playSong();
}

// Previous song
function prevSong() {
    songIndex--;

    if (songIndex < 0) {
        songIndex = songs.length - 1;
    }

    loadSong(songIndex);
    playSong();
}

nextBtn.addEventListener("click", nextSong);
prevBtn.addEventListener("click", prevSong);

// Update progress bar
audio.addEventListener("timeupdate", () => {
    if (audio.duration) {
        const percentage =
            (audio.currentTime / audio.duration) * 100;

        progress.value = percentage;

        currentTime.textContent =
            formatTime(audio.currentTime);
    }
});

// Show song duration
audio.addEventListener("loadedmetadata", () => {
    duration.textContent = formatTime(audio.duration);
});

// Seek music using progress bar
progress.addEventListener("input", () => {
    if (audio.duration) {
        audio.currentTime =
            (progress.value / 100) * audio.duration;
    }
});

// Volume control
volume.addEventListener("input", () => {
    audio.volume = Number(volume.value);
});

// Autoplay next song
audio.addEventListener("ended", () => {
    if (autoplay.checked) {
        nextSong();
    } else {
        pauseSong();
        progress.value = 0;
    }
});

// Create playlist
function createPlaylist() {
    playlist.innerHTML = "";

    songs.forEach((song, index) => {
        const li = document.createElement("li");

        li.innerHTML = `
            <span>
                <i class="fa-solid fa-music"></i>
                ${song.title}
            </span>
            <span>${song.artist}</span>
        `;

        li.addEventListener("click", () => {
            songIndex = index;
            loadSong(songIndex);
            playSong();
        });

        playlist.appendChild(li);
    });

    updatePlaylist();
}

// Highlight currently playing song
function updatePlaylist() {
    const items = playlist.querySelectorAll("li");

    items.forEach((item, index) => {
        item.classList.toggle(
            "active",
            index === songIndex
        );
    });
}

// Reset progress when loading new song
audio.addEventListener("emptied", () => {
    progress.value = 0;
    currentTime.textContent = "0:00";
    duration.textContent = "0:00";
});

// Initialize player
audio.volume = Number(volume.value);

loadSong(songIndex);
createPlaylist();
