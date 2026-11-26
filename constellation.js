
/* =================================
   GWEN'S UNIVERSE - CONSTELLATIONS
================================= */

document.addEventListener("DOMContentLoaded", function () {

    const constellations = document.querySelectorAll(".constellation");

    // Create information popup
    const popup = document.createElement("div");
    popup.className = "constellation-popup";
    popup.innerHTML = `
        <div class="popup-content">
            <button class="popup-close" aria-label="Close">&times;</button>
            <h2 class="popup-title">Constellation</h2>
            <p class="popup-description"></p>
        </div>
    `;

    document.body.appendChild(popup);

    const closeButton = popup.querySelector(".popup-close");
    const popupTitle = popup.querySelector(".popup-title");
    const popupDescription = popup.querySelector(".popup-description");

    // Open popup when a constellation is clicked
    constellations.forEach(function (card) {

        card.style.cursor = "pointer";

        card.addEventListener("click", function () {

            const heading = card.querySelector("h3");
            const paragraph = card.querySelector("p");

            popupTitle.textContent = heading
                ? heading.textContent
                : "My Constellation";

            popupDescription.textContent = paragraph
                ? paragraph.textContent
                : "Welcome to this part of Gwen's Universe!";

            popup.classList.add("show");
        });

    });

    // Close popup
    closeButton.addEventListener("click", function () {
        popup.classList.remove("show");
    });

    // Close when clicking outside the popup
    popup.addEventListener("click", function (event) {
        if (event.target === popup) {
            popup.classList.remove("show");
        }
    });

    // Close using Escape key
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            popup.classList.remove("show");
        }
    });

});
