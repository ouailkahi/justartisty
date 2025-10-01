function toggleVideo() {
    const video = document.getElementById("myVideo");
    const videoControlBtn = document.getElementById("videoControlBtn");
  
    if (video.paused) {
      video.play();
      videoControlBtn.textContent = "⏸";
    } else {
      video.pause();
      videoControlBtn.textContent = "▶";
    }
  }
  
  // Quand la vidéo se termine → bouton Play revient
  document.addEventListener("DOMContentLoaded", () => {
    const video = document.getElementById("myVideo");
    const videoControlBtn = document.getElementById("videoControlBtn");
  
    video.addEventListener("ended", () => {
      videoControlBtn.textContent = "▶";
    });
  });
  