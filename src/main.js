import Lenis from "lenis";
import gsap from "gsap";
const lenis = new Lenis({
  autoRaf: true,
});

lenis.on("scroll");

const scrollButton = document.getElementById("Scroll_Button");

const section = document.querySelector("section");

scrollButton.addEventListener("click", () => {
  if (lenis.scroll >= document.documentElement.scrollTop) {
    lenis.scrollTo(0, {
      offset: 0,
      duration: 0.5,
      easing: (t) => 1 - Math.cos((t * Math.PI) / 2),
      lerp: 0.1,
    });
  }
  if (lenis.scroll <= 400) {
    lenis.scrollTo(section, {
      offset: document.documentElement.clientHeight,
      duration: 0.5,
      easing: (t) => 1 - Math.cos((t * Math.PI) / 2),
      lerp: 0.1,
    });
  }
});

const heroHeading = document.getElementById("Hero_Heading");
const heroHeadingSpan = document.querySelectorAll("#Hero_Heading_Span");

let hover = 4;

heroHeadingSpan.forEach((e, i) => {
  if (hover <= i) {
    console.log(e);
  }

  e.addEventListener("mouseenter", () => {
    console.log(rt);
    // console.log(e,i)
    gsap.to(e, {
      scale: 1.4,
      duration: 0.2,
      ease: "power1.inOut",
    });
  });
});

heroHeadingSpan.forEach((e) => {
  e.addEventListener("mouseleave", () => {
    gsap.to(e, {
      scale: 1,
      duration: 0.2,
      ease: "power1.inOut",
    });
  });
});
