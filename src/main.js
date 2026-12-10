import Lenis from "lenis";
import gsap from "gsap";
const lenis = new Lenis({
  autoRaf: true,
});

export default lenis;

const loadingDiv = document.getElementById("Loading");
const loadingSutoon = document.querySelectorAll("#LoadingSutoon");
const loadingProgress = document.getElementById("LoadingProgress");
let progress = -1;

window.addEventListener("load", () => {
  document.body.style.overflow = "hidden";
  lenis.off("scroll");
  let progressRunning = setInterval(() => {
    progress++;
    if (progress >= 100) { 0 
      clearInterval(progressRunning);
    }

    if (progress % 10 === 0) {
      let result;

      if (progress >= 100) {
        result = Number(String(progress).replace("0", ""));
      } else {
        result = Number(String(progress).replaceAll("0", ""));
      }

      gsap.to(loadingSutoon[result], {
        y: "100%",
        duration: 0.3,
        stagger: -0.1,
        ease: "power1.inOut",
        onComplete: function () {
          lenis.start();
          gsap.to(loadingDiv, {
            y: "-100%",
            delay: 3,
            duration: 0.9,
          });
        },
      });
    }

    if (progress === 100) {
      document.body.style.overflow = "auto";
      // lenis.on('scroll')
    }

    loadingProgress.innerText = `${progress}%`;
  }, 20);
});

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

let boxCountX;
let boxCountY;
let boxWidth;
let boxHeight;

const boxesGenerator = () => {
  boxCountX = Math.ceil(heroBoxesContainer.clientWidth / boxSize);
  boxCountY = Math.ceil(heroBoxesContainer.clientHeight / boxSize);
  boxWidth = heroBoxesContainer.clientWidth / boxCountX;
  boxHeight = heroBoxesContainer.clientHeight / boxCountY;
};

boxesGenerator();

window.addEventListener("resize", () => {
  location.reload();
});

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
const difference = heroBox.length - 1;

for (let index = 0; index < 6; index++) {
  setInterval(() => {
    let num = Math.round(difference * Math.random()) + 0;
    gsap.from(heroBox[num], {
      backgroundColor: "#A52E36",
      duration: 0.5,
      ease: "power1.inOut",
    });
  }, 500);
}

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
