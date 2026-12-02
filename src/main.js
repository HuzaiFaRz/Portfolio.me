import Lenis from "lenis";

// Initialize Lenis
const lenis = new Lenis({
  autoRaf: true,
});

// Listen for the scroll event and log the event data
lenis.on("scroll");
const scrollButton = document.getElementById("Scroll_Button");

scrollButton.addEventListener("click", () => {
  console.log(window.innerHeight);
  if (lenis.scroll <= 0) {
    lenis.scrollTo(400, {
      offset: 400,
      duration: 1,
      easing: (t) => 1 - Math.cos((t * Math.PI) / 2),
      lerp: 0.1,
    });
  } else {
    lenis.scrollTo(0, {
      offset: 0,
      duration: 1,
      easing: (t) => 1 - Math.cos((t * Math.PI) / 2),
      lerp: 0.1,
    });
  }
});
