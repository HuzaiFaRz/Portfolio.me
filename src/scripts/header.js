import gsap from "gsap";

const navbar = document.getElementById("Navbar");
const headerButton = document.getElementById("Header_Button");

const navButtonAnimaHandler = (event) => {
  gsap.to(headerButton, {
    x:
      event !== false
        ? ((event.clientX - headerButton.getBoundingClientRect().left) /
            headerButton.getBoundingClientRect().width) *
            20 -
          10
        : 0,
    y:
      event !== false
        ? ((event.clientY - headerButton.getBoundingClientRect().top) /
            headerButton.getBoundingClientRect().height) *
            20 -
          10
        : 0,
    duration: 0.2,
    ease: "power1.inOut",
    scale: event !== false ? 1.2 : 1,
  });
  gsap.to(headerButton.children[1], {
    scale: event !== false ? 1 : 0,
    duration: 0.2,
    ease: "power1.inOut",
  });
};
headerButton.addEventListener("mouseenter", (event) => {
  navButtonAnimaHandler(event);
});

headerButton.addEventListener("mouseleave", () => {
  navButtonAnimaHandler(false);
});

gsap.set(navbar, {
  left: headerButton.getBoundingClientRect().x + "px",
  top: headerButton.getBoundingClientRect().y + "px",
});

headerButton.addEventListener("click", (event) => {
  let isOpen = navbar.classList.toggle("isNavOpen");

  if (isOpen) {
    headerButton.children[0].classList.replace(
      "ri-menu-4-line",
      "ri-close-large-line",
    );
  } else {
    headerButton.children[0].classList.replace(
      "ri-close-large-line",
      "ri-menu-4-line",
    );
  }

  navButtonAnimaHandler(event);
  gsap.to(navbar, {
    left: isOpen ? 0 : headerButton.getBoundingClientRect().x + "px",
    top: isOpen ? "70px" : headerButton.getBoundingClientRect().y + "px",
    width: isOpen ? "100%" : "50px",
    height: isOpen ? "100vh" : "50px",
    duration: 0.3,
    ease: "power1.inOut",
  });
});
