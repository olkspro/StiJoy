gsap.registerPlugin(ScrollTrigger);
const textEl = document.getElementById("myText");

// 2️⃣ Розділяємо текст на спан-и
const text = textEl.textContent;
textEl.textContent = ""; // очищаємо текст
text.split("").forEach((char) => {
  const span = document.createElement("span");
  span.textContent = char;
  span.style.opacity = 0; // спочатку невидимий
  textEl.appendChild(span);
});

// 3️⃣ Анімуємо літери по черзі
gsap.to("#myText span", {
  opacity: 1,
  duration: 0.05,
  stagger: 0.05, // час між появою літер
});

gsap.fromTo(
  "#myImage",
  { y: -50, opacity: 0, scale: 0.8 }, // початковий стан
  { y: 0, opacity: 1, scale: 1, duration: 1.5, ease: "power2.out" }, // кінцевий стан
);

// Плавне постійне покачування
gsap.to("#myImage", {
  y: 10,
  repeat: -1,
  yoyo: true,
  duration: 2,
  ease: "sine.inOut",
});


  gsap.to(".imagener", {
      scrollTrigger: {
    trigger: ".imagener",
    start: "top 80%",
    once: true
  },
    opacity: 1,
    y: 0,                // піднімаємо на місце
    duration: 1,
    ease: "power2.out",
  });


    gsap.to(".imagener2", {
      scrollTrigger: {
    trigger: ".imagener2",
    start: "top 80%",
    once: true
  },
    opacity: 1,
    y: 0,                // піднімаємо на місце
    duration: 1,
    ease: "power2.out",
  });

    gsap.to(".imagener3", {
      scrollTrigger: {
    trigger: ".imagener3",
    start: "top 80%",
    once: true
  },
    opacity: 1,
    y: 0,                // піднімаємо на місце
    duration: 1,
    ease: "power2.out",
  });
    gsap.to(".imagener4", {
      scrollTrigger: {
    trigger: ".imagener4",
    start: "top 80%",
    once: true
  },
    opacity: 1,
    y: 0,                // піднімаємо на місце
    duration: 1,
    ease: "power2.out",
  });
    gsap.to(".imagener5", {
      scrollTrigger: {
    trigger: ".imagener5",
    start: "top 80%",
    once: true
  },
    opacity: 1,
    y: 0,                // піднімаємо на місце
    duration: 1,
    ease: "power2.out",
  });
    gsap.to(".imagener6", {
      scrollTrigger: {
    trigger: ".imagener6",
    start: "top 80%",
    once: true
  },
    opacity: 1,
    y: 0,                // піднімаємо на місце
    duration: 1,
    ease: "power2.out",
  });
    gsap.to(".imagener7", {
      scrollTrigger: {
    trigger: ".imagener7",
    start: "top 80%",
    once: true
  },
    opacity: 1,
    y: 0,                // піднімаємо на місце
    duration: 1,
    ease: "power2.out",
  });
    gsap.to(".imagener8", {
      scrollTrigger: {
    trigger: ".imagener8",
    start: "top 80%",
    once: true
  },
    opacity: 1,
    y: 0,                // піднімаємо на місце
    duration: 1,
    ease: "power2.out",
  });
    gsap.to(".imagener9", {
      scrollTrigger: {
    trigger: ".imagener9",
    start: "top 80%",
    once: true
  },
    opacity: 1,
    y: 0,                // піднімаємо на місце
    duration: 1,
    ease: "power2.out",
  });