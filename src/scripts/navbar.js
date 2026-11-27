import gsap from "gsap";

const navButton = document.getElementById("Navbar_Button");

const navButtonAnimaHandler = (event) => {
  gsap.to(navButton, {
    x:
      event !== false
        ? ((event.clientX - navButton.getBoundingClientRect().left) /
            navButton.getBoundingClientRect().width) *
            20 -
          10
        : 0,
    y:
      event !== false
        ? ((event.clientY - navButton.getBoundingClientRect().top) /
            navButton.getBoundingClientRect().height) *
            20 -
          10
        : 0,
    duration: 0.2,
    ease: "power1.inOut",
    scale: event !== false ? 1.2 : 1,
  });
  gsap.to(navButton.children[1], {
    scale: event !== false ? 1 : 0,
    duration: 0.2,
    ease: "power1.inOut",
  });
};
navButton.addEventListener("mouseenter", (event) => {
  navButtonAnimaHandler(event);
});

navButton.addEventListener("mouseleave", () => {
  navButtonAnimaHandler(false);
});
