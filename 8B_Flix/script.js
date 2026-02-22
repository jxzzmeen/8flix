function openPlayer(videoSrc) {
    const modal = document.getElementById("videoModal");
    const player = document.getElementById("videoPlayer");

    player.src = videoSrc;
    modal.style.display = "flex";
}

function closePlayer() {
    const modal = document.getElementById("videoModal");
    const player = document.getElementById("videoPlayer");

    player.pause();
    player.src = "";
    modal.style.display = "none";
}

window.onclick = function(event) {
    const modal = document.getElementById("videoModal");
    if (event.target === modal) {
        closePlayer();
    }
}