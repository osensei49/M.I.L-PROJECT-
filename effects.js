
// ==================================
// GWEN'S UNIVERSE - GALAXY EFFECTS
// ==================================

document.addEventListener("DOMContentLoaded", function () {

  // CREATE STAR TRAIL
  document.addEventListener("mousemove", function (event) {

    const star = document.createElement("div");

    star.className = "cursor-star";

    star.textContent = "✦";

    star.style.left = event.clientX + "px";
    star.style.top = event.clientY + "px";

    document.body.appendChild(star);

    setTimeout(function () {
      star.remove();
    }, 800);

  });

  // INTERACTIVE CARD GLOW
  const cards = document.querySelectorAll(
    ".star-card, .skill-card"
  );

  cards.forEach(function (card) {

    card.addEventListener("mousemove", function (event) {

      const rect = card.getBoundingClientRect();

      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      card.style.setProperty("--mouse-x", x + "px");
      card.style.setProperty("--mouse-y", y + "px");

    });

  });

});
