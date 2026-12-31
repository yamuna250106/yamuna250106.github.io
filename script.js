function showMessageTest() {
  const message = document.getElementById("message");

  if (message) {
    message.innerText = "Welcome to my Portfolio Website!";
  }
}

// Typing Animation
const text = ["Full Stack Developer", "Java Programmer", "Python Learner"];

let index = 0;
let charIndex = 0;
let deleting = false;

const typingElement = document.querySelector(".typing");

function typeEffect() {
  if (!typingElement) return;

  const currentText = text[index];

  if (!deleting) {
    typingElement.textContent = currentText.substring(0, charIndex + 1);

    charIndex++;

    if (charIndex === currentText.length) {
      deleting = true;
      setTimeout(typeEffect, 1200);
      return;
    }
  } else {
    typingElement.textContent = currentText.substring(0, charIndex - 1);

    charIndex--;

    if (charIndex === 0) {
      deleting = false;
      index = (index + 1) % text.length;
    }
  }

  setTimeout(typeEffect, deleting ? 60 : 100);
}

typeEffect();

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", function (event) {
    const target = document.querySelector(this.getAttribute("href"));

    if (target) {
      event.preventDefault();

      target.scrollIntoView({
        behavior: "smooth",
      });
    }
  });
});

// Scroll Animation
console.log("Yamuna Portfolio Loaded Successfully!");

const cards = document.querySelectorAll(".card");

const observer = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15,
  },
);

cards.forEach(function (card) {
  card.classList.add("reveal");
  observer.observe(card);
});

// Dark / Light Mode
const themeButton = document.getElementById("theme-toggle");

if (themeButton) {
  themeButton.addEventListener("click", function () {
    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
      themeButton.textContent = "🌙 Dark Mode";
    } else {
      themeButton.textContent = "☀️ Light Mode";
    }
  });
}
