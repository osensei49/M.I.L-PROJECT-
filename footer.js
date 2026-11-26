// GWEN'S UNIVERSE FOOTER FUNCTIONS

document.addEventListener("DOMContentLoaded", function () {

  const backToTop = document.getElementById("backToTop");

  if (!backToTop) return;

  // SHOW BUTTON WHEN SCROLLING
  window.addEventListener("scroll", function () {

    if (window.scrollY > 400) {
      backToTop.style.display = "block";
    } else {
      backToTop.style.display = "none";
    }

  });

  // RETURN TO HOMEPAGE TOP
  backToTop.addEventListener("click", function () {

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  });

});
