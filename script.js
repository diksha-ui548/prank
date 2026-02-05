document.addEventListener("DOMContentLoaded",()=>{

let progress = 0;
const bar = document.getElementById("progressBar");
const text = document.getElementById("progressText");

const loadingScreen = document.getElementById("loadingScreen");
const virusScreen = document.getElementById("virusScreen");
const finalScreen = document.getElementById("finalScreen");

const antivirusBtn = document.getElementById("antivirusBtn");
const acceptBtn = document.getElementById("acceptBtn");

// typing area create
const typingDiv = document.createElement("div");
typingDiv.className = "typing cursor";
virusScreen.appendChild(typingDiv);

// ---------------- LOADING ----------------
let interval = setInterval(() => {
  progress += Math.floor(Math.random() * 10);
  if (progress >= 100){
    progress = 100;
    clearInterval(interval);
    setTimeout(() => {
      loadingScreen.classList.remove("active");
      virusScreen.classList.add("active");
    }, 800);
  }
  bar.style.width = progress + "%";
  text.innerText = `Loading… ${progress}%`;
}, 400);

// ---------------- ANTIVIRUS ----------------
antivirusBtn.addEventListener("click", () => {
  antivirusBtn.innerText = "❌ Failed";
  setTimeout(() => {
    acceptBtn.classList.remove("hidden");
  }, 800);
});

// ---------------- TYPING LOGIC ----------------
const funnyTexts = [  
  "dekho kaise chalu ban rahe ho😉",
  " ek baar aur 😁",
  "hee hee nai hua🤣",
  "karte rho huhh 😏",
  "ohffo maan bhi jao 🙄",
  "itna bhi bhaav mat khao 😤",
  "bas bas ab 😂",
];

let textIndex = 0;

function typeText(sentence, callback) {
  let i = 0;
  const typer = setInterval(() => {
    typingDiv.innerText += sentence.charAt(i);
    if(typingSound){
        typingSound.currentTime=0;
        typingSound.play();
    }
    i++;
    if (i>= sentence.length) {
      clearInterval(typer);
      if(callback)callback();
    }
  }, 60);
}

let typingSound;
 acceptBtn.addEventListener("click",()=> {
    if(!typingSound){
        typingSound=new Audio(
            "https://www.soundjay.com/mechenical/sounds/keyboard-1.mp3"
        );
        typingSound.volume=0.4;
    }
 });

// ---------------- ACCEPT RISK LOOP ----------------
acceptBtn.addEventListener("click",() =>{
  acceptBtn.innerText = "Try Again";
  typeText(funnyTexts[textIndex], () => {
    textIndex++;
    if (textIndex >= funnyTexts.length) {
      virusScreen.classList.remove("active");
      finalScreen.classList.add("active");
    }
  });
});
});