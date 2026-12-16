import gsap from "gsap";
import lenis from "../main";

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
  width: 0,
  height: 0,
  top: "0px",
  right: "2px",
});

const navbarTimeLine = gsap.timeline({ paused: true });

const navLinksCenter = document.getElementById("NavLinksCenter");
const navLinksEnd = document.getElementById("NavLinksEnd");
const navBack = document.getElementById("NavBack");

navbarTimeLine.to(navBack, {
  zIndex: 48,
  opacity: 1,
  ease: "power1.inOut",
  duration: 0.1,
});

navbarTimeLine.to(navbar, {
  right: "2px",
  top: "0px",
  width: "50%",
  height: "100vh",
  duration: 0.3,
  ease: "easeInout",
});

Array.from(navLinksCenter.children).forEach((e, i) => {
  navbarTimeLine.from(e, {
    x: `${100 * i}`,
    opacity: 0,
    duration: 0.4,
    ease: "back.inOut",
  });
});

navbarTimeLine.from(navLinksEnd.children, {
  x: -80,
  opacity: 0,
  duration: 0.4,
  ease: "back.inOut",
});

navbarTimeLine.from("#NavbarText", {
  y: 100,
  opacity: 0,
  duration: 0.4,
  ease: "power1.inOut",
});

const navbar_O_C_Handler = async(event) => {
  let isOpen = navbar.classList.toggle("isNavOpen");
  if (isOpen) {
    headerButton.children[0].classList.replace(
      "ri-menu-4-line",
      "ri-close-large-line",
    );
   await lenis.stop();
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    navbarTimeLine.play();
  } else {
    headerButton.children[0].classList.replace(
      "ri-close-large-line",
      "ri-menu-4-line",
    );
    await navbarTimeLine.reverse();
    document.documentElement.style.overflow = "auto";
    document.body.style.overflow = "auto";
    lenis.start();
  }
  navButtonAnimaHandler(event);
};

headerButton.addEventListener("click", navbar_O_C_Handler);
