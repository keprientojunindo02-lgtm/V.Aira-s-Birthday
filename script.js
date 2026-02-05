const year16 = document.getElementById("year16");
const yearMenu = document.getElementById("yearMenu");
const optionsMenu = document.getElementById("optionsMenu");
const content = document.getElementById("content");
const backBtn = document.getElementById("backBtn");

let currentScreen = "menu"; 
// menu → options → content

year16.addEventListener("click", () => {
  yearMenu.style.opacity = "0";
  yearMenu.style.transform = "scale(0.9)";

  setTimeout(() => {
    yearMenu.classList.add("hidden");
    optionsMenu.classList.remove("hidden");
    backBtn.classList.remove("hidden");
    currentScreen = "options";
  }, 400);
});

backBtn.addEventListener("click", () => {
  if (currentScreen === "content") {
    content.classList.add("hidden");
    optionsMenu.classList.remove("hidden");
    backBtn.classList.remove("hidden");
    currentScreen = "options";
  } 
  else if (currentScreen === "options") {
    optionsMenu.classList.add("hidden");
    yearMenu.classList.remove("hidden");

    yearMenu.style.opacity = "1";
    yearMenu.style.transform = "scale(1)";

    backBtn.classList.add("hidden");
    currentScreen = "menu";
  }
});

function showGift() {
  openContent(`
    <img src="images/her.jpg" class="surprise-pic">
    <p>Happy 16th Birtday <br><br>
      Wishing you all the best in the world, you are the one i cherish the most. <br>
      Every person i've met got nothing on you.
      Again, thank you for being there for me through thick and thin. <br><br>
      Love, J.</p>
  `);
}

function showLetter() {
  openContent(`
    <div style="max-width:600px;">
      <p>
        First of all, im so sorry for all the mess i've made. Whatever that happened, i regret all of it.<br>
       I really hope we could go back to how things were before. You were my bestfriend, my confidant, my everything.<br>
       These past few months without you was a torture, i broke down badly without knowing what to do with myself. And i wish you were there.<br>
       I didn't ask for much, i just want you to be there when i need you the most. Nothing more, nothing less.<br>
       And again i wish you a very happy birthday. Cherish it, because i know you deserve it all. Just know that i always be there.<br>
       If you changes your mind, just text me back. I'll be waiting.<br><br>
       J.
      </p>
    </div>
  `);
}

function showSurprise() {
  openContent(`
    <img src="images/snoopy.png" class="surprise-pic">
    <div class="arrow-text">
      <div class="arrow">➰</div>
      <span>you and me</span>
    </div>
  `);
}

function openContent(html) {
  optionsMenu.classList.add("hidden");
  content.classList.remove("hidden");
  content.innerHTML = `<div class="content">${html}</div>`;
  currentScreen = "content";
}
