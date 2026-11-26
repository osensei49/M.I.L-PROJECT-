
document.addEventListener("DOMContentLoaded", function () {

  const music = document.getElementById("universeMusic");
  const toggle = document.getElementById("musicToggle");
  const volume = document.getElementById("musicVolume");
  const enterButton = document.getElementById("enterUniverse");

  if (!music || !toggle || !volume) return;

  music.loop = true;
  music.volume = 0.5;

  function updateButton() {
    toggle.textContent = music.paused ? "▶" : "Ⅱ";
  }

  // PLAY MUSIC WHEN ENTERING THE UNIVERSE
  if (enterButton) {
    enterButton.addEventListener("click", function () {

      music.play()
        .then(function () {
          updateButton();
        })
        .catch(function (error) {
          console.log("Music playback blocked:", error);
          updateButton();
        });

    });
  }

  // MANUAL PLAY AND PAUSE
  toggle.addEventListener("click", function () {

    if (music.paused) {
      music.play()
        .then(updateButton)
        .catch(updateButton);
    } else {
      music.pause();
      updateButton();
    }

  });

  // VOLUME
  volume.addEventListener("input", function () {
    music.volume = Number(volume.value);
  });

  music.addEventListener("play", updateButton);
  music.addEventListener("pause", updateButton);

});
