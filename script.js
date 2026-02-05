const openBtn = document.getElementById("openBtn");
const closeBtn = document.getElementById("closeBtn");
const envelope = document.getElementById("envelope");
const paper = document.getElementById("paper");
const confettiBox = document.getElementById("confetti");

openBtn.addEventListener("click", () => {
  envelope.classList.add("open");

  setTimeout(() => {
    envelope.classList.add("move-down");
  }, 600);

  setTimeout(() => {
    paper.classList.add("show");
    startConfetti();
  }, 1200);
});

closeBtn.addEventListener("click", () => {
  paper.classList.remove("show");
  envelope.classList.remove("open", "move-down");
  confettiBox.innerHTML = "";
});

/* CONFETTI */
function startConfetti() {
  confettiBox.innerHTML = "";
  for (let i = 0; i < 60; i++) {
    const conf = document.createElement("span");
    conf.style.left = Math.random() * 100 + "vw";
    conf.style.background =
      `hsl(${Math.random() * 360}, 100%, 70%)`;
    conf.style.animationDuration =
      2 + Math.random() * 2 + "s";
    confettiBox.appendChild(conf);
  }
}