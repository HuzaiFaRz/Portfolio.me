import Lenis from "lenis";
import gsap from "gsap";
const lenis = new Lenis({
  autoRaf: true,
});

lenis.on("scroll");


export default lenis;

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
  if (lenis.scroll <= document.documentElement.scrollTop) {
    lenis.scrollTo(section, {
      offset: document.documentElement.clientHeight,
      duration: 0.5,
      easing: (t) => 1 - Math.cos((t * Math.PI) / 2),
      lerp: 0.1,
    });
  }
});

const heroHeadingSpan = document.querySelectorAll("#Hero_Heading_Span");
const heroHeading = document.getElementById("Hero_Heading");

const heroHeadingHandler = (isMouseOverInHeading, e) => {
  gsap.to(e, {
    scale: isMouseOverInHeading ? 1.1 : 1,
    duration: 0.4,
    ease: "power1.inOut",
  });
};

heroHeadingSpan.forEach((e, i) => {
  e.addEventListener("mouseenter", () => {
    heroHeadingHandler(true, e);
  });
  e.addEventListener("mouseleave", () => {
    heroHeadingHandler(false, e);
  });
});

// console.log(window.scrollh/)

const heroBoxesContainer = document.getElementById("Hero_Boxes_Container");

const boxSize = 80;
const boxCountX = Math.ceil(heroBoxesContainer.clientWidth / boxSize);
const boxCountY = Math.ceil(heroBoxesContainer.clientHeight / boxSize);

const boxWidth = heroBoxesContainer.clientWidth / boxCountX;
const boxHeight = heroBoxesContainer.clientHeight / boxCountY;

for (let y = 0; y < boxCountY; y++) {
  for (let x = 0; x < boxCountX; x++) {
    const box = document.createElement("div");
    box.style.backgroundColor = "#351016";
    box.style.width = `${boxWidth}px`;
    box.style.height = `${boxHeight}px`;
    box.style.border = "1px solid #FFB29D";
    box.style.flexShrink = "0";
    box.id = "box";
    heroBoxesContainer.appendChild(box);
  }
}

const heroBox = document.querySelectorAll("#box");

heroBox.forEach((elem, ind) => {
  elem.addEventListener("mousemove", () => {
    gsap.to(elem, {
      backgroundColor: "#A52E36",
      duration: 0.1,
      ease: "power1.inOut",
    });
  });
  elem.addEventListener("mouseleave", () => {
    gsap.to(elem, {
      backgroundColor: "#351016",
      duration: 0.4,
      delay: 0.4,
      ease: "power1.inOut",
    });
  });
});
