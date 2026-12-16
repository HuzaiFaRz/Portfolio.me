import Lenis from "lenis";
import gsap from "gsap";
import lightAnimaHandler from "./3d-Models/hero-Light";
let lenis = new Lenis({
  autoRaf: true,
});

export default lenis;

const loadingDiv = document.getElementById("Loading");
const loadingSutoon = document.querySelectorAll("#LoadingSutoon");
const loadingProgress = document.getElementById("LoadingProgress");
const scrollButton = document.getElementById("Scroll_Button");

const heroHeadingSpan = document.querySelectorAll(".Hero_Heading_Span");

const section = document.querySelector("section");
const heroBoxesContainer = document.getElementById("Hero_Boxes_Container");
const boxSize = 80;
let boxCountX = Math.ceil(heroBoxesContainer.clientWidth / boxSize);
let boxCountY = Math.ceil(heroBoxesContainer.clientHeight / boxSize);
let boxWidth = heroBoxesContainer.clientWidth / boxCountX;
let boxHeight = heroBoxesContainer.clientHeight / boxCountY;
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

const loadingAnimaHandler = () => {
  return new Promise((resolve) => {
    let progress = -1;
    const progressRunning = setInterval(() => {
      progress++;
      if (progress === 100) {
        clearInterval(progressRunning);
        gsap.to(loadingDiv, {
          y: "-100%",
          delay: 1,
          duration: 0.6,
          ease: "power1.inOut",
          onComplete: resolve,
        });
      }

      if (progress === 50) {
        gsap.to(loadingProgress, {
          color: "#351016",
        });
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
          stagger: -1,
          ease: "power1.inOut",
        });
      }
      loadingProgress.innerText = `${progress}%`;
    }, 10);
  });
};
const loadingTimeLine = gsap.timeline({ paused: true });

loadingTimeLine
  .from(heroBox, {
    scale: 0,
    opacity: 0,
    duration: 1,
    stagger: 0.01,
    ease: "power3.inOut",
  })
  .from("#Header", {
    y: -100,
    duration: 0.5,
    ease: "power3.inOut",
  })
  .from(heroHeadingSpan, {
    y: 100,
    opacity: 0,
    duration: 0.5,
    stagger: 0.5,
    ease: "power1.inOut",
  })
  .from("#Hero_Para", {
    opacity: 0,
    duration: 0.4,
    ease: "power1.inOut",
  })
  .from("#Hero_Button", {
    scale: 0,
    duration: 0.6,
    ease: "power1.inOut",
  })
  .from(scrollButton, {
    y: 100,
    opacity: 0,
    duration: 0.6,
    ease: "power1.inOut",
  });

window.addEventListener("load", async () => {
  document.body.style.overflow = "hidden";
  lenis.stop();
  await loadingAnimaHandler();
  await lightAnimaHandler();
  await loadingTimeLine.play();
  document.body.style.overflow = "auto";
  lenis.start();
});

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

const heroHeadingHandler = (isMouseOverInHeading, e) => {
  gsap.to(e, {
    scale: isMouseOverInHeading ? 1.1 : 1,
    duration: 0.2,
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

window.addEventListener("resize", () => {
  location.reload();
});

const difference = heroBox.length - 1;

setInterval(() => {
  let num = Math.round(difference * Math.random()) + 0;
  gsap.from(heroBox[num], {
    backgroundColor: "#A52E36",
    duration: 0.5,
    ease: "power1.inOut",
    onComplete: function () {
      gsap.set(heroBox[num], {
        backgroundColor: "#351016",
      });
    },
  });
}, 500);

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
