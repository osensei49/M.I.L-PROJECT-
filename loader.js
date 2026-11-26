
const loader = document.getElementById("universeLoader");
const progressBar = document.getElementById("loaderProgress");
const percentText = document.getElementById("loaderPercent");
const statusText = document.getElementById("loaderStatus");
const enterButton = document.getElementById("enterUniverse");

let progress = 0;

const loading = setInterval(function () {
  progress += 2;

  if (progress > 100) {
    progress = 100;
  }

  progressBar.style.width = progress + "%";
  percentText.textContent = progress + "%";

  if (progress === 100) {
    clearInterval(loading);

    statusText.firstChild.textContent = "Your universe is ready! ";
    enterButton.disabled = false;
  }
}, 45);

enterButton.addEventListener("click", function () {
  loader.classList.add("is-hidden");
});
