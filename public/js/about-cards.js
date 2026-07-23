/* About section card logic from original Webflow site */
(function () {
  function initialiseServicesControls() {
    const heading = document.querySelector(".about-home-fix");

    if (!heading) return;

    /*
      Find the services slider after the heading wrapper.
      This avoids changing any unrelated sliders.
    */
    let slider = heading.nextElementSibling;

    while (slider && !slider.classList.contains("slider")) {
      slider = slider.nextElementSibling;
    }

    if (!slider) return;

    const mask =
      slider.querySelector(".w-slider-mask") ||
      slider.querySelector("[class*='mask']");

    if (!mask) return;

    function updateArrowVisibility() {
      /*
        A small tolerance prevents sub-pixel differences from
        incorrectly showing the arrows.
      */
      const tolerance = 4;
      const hasOverflow =
        mask.scrollWidth > mask.clientWidth + tolerance;

      heading.classList.toggle(
        "services-all-visible",
        !hasOverflow
      );
    }

    updateArrowVisibility();

    window.addEventListener("load", updateArrowVisibility);
    window.addEventListener("resize", updateArrowVisibility);

    if ("ResizeObserver" in window) {
      const observer = new ResizeObserver(updateArrowVisibility);
      observer.observe(mask);
      observer.observe(slider);
    }

    /*
      Recheck after Webflow finishes initialising its slider.
    */
    setTimeout(updateArrowVisibility, 250);
    setTimeout(updateArrowVisibility, 750);
  }

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      initialiseServicesControls
    );
  } else {
    initialiseServicesControls();
  }
})();

