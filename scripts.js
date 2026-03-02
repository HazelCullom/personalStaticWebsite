document.addEventListener("DOMContentLoaded", () => {
  const elements = document.querySelectorAll(".element");
  const container = document.querySelector(".container");

  // Animate elements
  anime({
    targets: elements,
    translateX: () => anime.random(-200, 200),
    translateY: () => anime.random(-200, 200),
    rotate: () => anime.random(0, 360),
    scale: () => anime.random(0.5, 1.5),
    duration: 3000,
    easing: "easeInOutSine",
    loop: true,
    delay: (el, i) => i * 500
  });

  // Animate hero content on scroll
  const hero = document.querySelector("#home");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        anime({
          targets: ".content h2",
          translateY: -50,
          opacity: 1,
          duration: 1000,
          easing: "easeOutElastic(1, .8)"
        });
        anime({
          targets: ".content p",
          opacity: 1,
          duration: 1200,
          delay: 300
        });
        anime({
          targets: ".btn",
          opacity: 1,
          translateX: 0,
          duration: 1000,
          delay: 600
        });
      }
    });
  }, { threshold: 0.1 });

  observer.observe(hero);
});   