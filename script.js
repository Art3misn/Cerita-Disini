/* ================================================= */
/* FIREBASE IMPORT */
/* ================================================= */

import { initializeApp } from
"https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
  getFirestore,
  collection,
  addDoc,
  onSnapshot
} from
"https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

/* ================================================= */
/* FIREBASE CONFIG */
/* ================================================= */

const firebaseConfig = {

  apiKey: "AIzaSyBQAMVemHFTmZLeMCfDZ5U-bKDT4VvhXcw",

  authDomain: "mental-health-c021c.firebaseapp.com",

  projectId: "mental-health-c021c",

  storageBucket: "mental-health-c021c.firebasestorage.app",

  messagingSenderId: "137974078413",

  appId: "1:137974078413:web:decb59bb5e5ffe2ee2c284"

};

/* ================================================= */
/* INITIALIZE FIREBASE */
/* ================================================= */

const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

/* ================================================= */
/* DAY MODE ONLY */
/* ================================================= */

const body = document.body;

body.classList.add("day-mode");

/* ================================================= */
/* NAVIGATION */
/* ================================================= */

const navButtons = document.querySelectorAll(".nav-btn");

const pages = document.querySelectorAll(".page");

navButtons.forEach(btn => {

  btn.addEventListener("click", () => {

    const target = btn.dataset.target;

    navButtons.forEach(b => {
      b.classList.remove("active");
    });

    btn.classList.add("active");

    pages.forEach(page => {
      page.classList.remove("active-page");
    });

    document
      .getElementById(target)
      .classList.add("active-page");

  });

});

/* ================================================= */
/* FLOATING SOS */
/* ================================================= */

document
  .getElementById("floatingSOS")
  .addEventListener("click", () => {

    goToSOS();

  });

function goToSOS(){

  pages.forEach(page => {
    page.classList.remove("active-page");
  });

  navButtons.forEach(btn => {
    btn.classList.remove("active");
  });

  document
    .getElementById("sos")
    .classList.add("active-page");

}

/* ================================================= */
/* STORY STORAGE */
/* ================================================= */

let stories = [];

/* ================================================= */
/* THROW BOTTLE */
/* ================================================= */

const throwBtn =
  document.getElementById("throwBottleBtn");

throwBtn.addEventListener("click", async () => {

  const nickname =
    document.getElementById("nickname").value;

  const story =
    document.getElementById("storyInput").value;

  if(story.trim() === ""){

    alert("Tulis ceritamu terlebih dahulu.");

    return;

  }

  /* ================================================= */
  /* KEYWORD DETECTION */
  /* ================================================= */

  const dangerKeywords = [

    "bundir",
    "bunuh diri",
    "pengen mati",
    "akhiri hidup",
    "self-harm"

  ];

  const lowerStory = story.toLowerCase();

  const detected = dangerKeywords.some(keyword =>
    lowerStory.includes(keyword)
  );

  if(detected){

    document
      .getElementById("emergencyModal")
      .classList.remove("hidden");

    return;

  }

  /* ================================================= */
  /* SAVE TO FIREBASE */
  /* ================================================= */

  try{

    await addDoc(collection(db, "letters"), {

      nickname:
        nickname || "Anonim",

      story,

      createdAt: Date.now()

    });

    animateBottle();

    document.getElementById("nickname").value = "";

    document.getElementById("storyInput").value = "";

  }

  catch(error){

    console.error(error);

    alert("Gagal mengirim surat.");

  }

});

/* ================================================= */
/* EMERGENCY BUTTON */
/* ================================================= */

document
  .getElementById("goSOSBtn")
  .addEventListener("click", () => {

    document
      .getElementById("emergencyModal")
      .classList.add("hidden");

    goToSOS();

  });

/* ================================================= */
/* CREATE BOTTLE */
/* ================================================= */

function createBottle(storyText){

  const oceanArea =
    document.getElementById("oceanArea");

  const bottle =
    document.createElement("div");

  bottle.classList.add("bottle");

  bottle.innerHTML = "🍾";

  bottle.style.left =
    Math.random() * 80 + "%";

  bottle.style.top =
    Math.random() * 70 + "%";

  bottle.dataset.story = storyText;

  bottle.addEventListener("click", () => {

    openLetterModal(bottle);

  });

  oceanArea.appendChild(bottle);

}

/* ================================================= */
/* REALTIME FIREBASE */
/* ================================================= */

const oceanArea =
  document.getElementById("oceanArea");

onSnapshot(collection(db, "letters"), (snapshot) => {

  oceanArea.innerHTML = "";

  snapshot.forEach((doc) => {

    const data = doc.data();

    createBottle(data.story);

  });

});

/* ================================================= */
/* THROW ANIMATION */
/* ================================================= */

function animateBottle(){

  const area =
    document.getElementById("bottleAnimationArea");

  const bottle =
    document.createElement("div");

  bottle.innerHTML = "🍾";

  bottle.style.fontSize = "4rem";

  bottle.style.position = "relative";

  bottle.animate([

    {
      transform:
      "translateX(-100px) rotate(0deg)"
    },

    {
      transform:
      "translateX(300px) rotate(25deg)"
    }

  ],{

    duration:2000

  });

  area.appendChild(bottle);

  setTimeout(() => {

    bottle.remove();

  },2000);

}

/* ================================================= */
/* LETTER MODAL */
/* ================================================= */

const modal =
  document.getElementById("letterModal");

const modalText =
  document.getElementById("modalLetterText");

const closeModal =
  document.getElementById("closeModal");

let currentBottle = null;

function openLetterModal(bottle){

  currentBottle = bottle;

  modal.classList.remove("hidden");

  modalText.innerText =
    bottle.dataset.story;

}

closeModal.addEventListener("click", () => {

  modal.classList.add("hidden");

});

/* ================================================= */
/* HUG BUTTON */
/* ================================================= */

document
  .getElementById("hugBtn")
  .addEventListener("click", () => {

    const heart =
      document.createElement("div");

    heart.innerHTML = "💖";

    heart.style.position = "fixed";

    heart.style.left = "50%";

    heart.style.top = "50%";

    heart.style.fontSize = "4rem";

    heart.style.zIndex = "9999";

    document.body.appendChild(heart);

    heart.animate([

      {
        transform:
        "translate(-50%, -50%) scale(0.5)",

        opacity:0
      },

      {
        transform:
        "translate(-50%, -50%) scale(1.5)",

        opacity:1
      },

      {
        transform:
        "translate(-50%, -200%) scale(1)",

        opacity:0
      }

    ],{

      duration:1500

    });

    setTimeout(() => {

      heart.remove();

    },1500);

  });

/* ================================================= */
/* REPORT BUTTON */
/* ================================================= */

document
  .getElementById("reportBtn")
  .addEventListener("click", () => {

    if(currentBottle){

      currentBottle.style.transition = "1s";

      currentBottle.style.transform =
        "translateY(200px)";

      currentBottle.style.opacity = "0";

      setTimeout(() => {

        currentBottle.remove();

      },1000);

    }

    modal.classList.add("hidden");

  });

/* ================================================= */
/* GROUNDING EXERCISE */
/* ================================================= */

const groundingSteps = [

  "Sebutkan 5 hal yang bisa kamu lihat 👀",

  "Sebutkan 4 hal yang bisa kamu sentuh ✋",

  "Sebutkan 3 suara yang bisa kamu dengar 👂",

  "Sebutkan 2 aroma yang bisa kamu cium 👃",

  "Sebutkan 1 hal yang kamu syukuri hari ini 💙"

];

let groundingIndex = 0;

const groundingText =
  document.getElementById("groundingText");

document
  .getElementById("nextGroundingBtn")
  .addEventListener("click", () => {

    groundingIndex++;

    if(groundingIndex >= groundingSteps.length){

      groundingIndex = 0;

    }

    groundingText.style.animation = "none";

    void groundingText.offsetWidth;

    groundingText.style.animation =
      "fadeIn 0.5s ease";

    groundingText.innerText =
      groundingSteps[groundingIndex];

  });

/* ================================================= */
/* AFFIRMATION */
/* ================================================= */

const affirmationBtn =
  document.getElementById("addAffirmationBtn");

affirmationBtn.addEventListener("click", () => {

  const input =
    document.getElementById("affirmationInput");

  const value = input.value;

  if(value.trim() === ""){

    return;

  }

  const note =
    document.createElement("div");

  note.classList.add("note");

  note.innerHTML = `💖 ${value}`;

  document
    .getElementById("affirmationGrid")
    .appendChild(note);

  input.value = "";

});

/* ================================================= */
/* DEFAULT AFFIRMATION */
/* ================================================= */

const defaultAffirmations = [

  "Kamu sudah hebat bertahan sejauh ini.",

  "Tidak apa-apa beristirahat.",

  "Perasaanmu valid.",

  "Hari buruk bukan berarti hidupmu buruk.",

  "Kamu layak dicintai."

];

defaultAffirmations.forEach(text => {

  const note =
    document.createElement("div");

  note.classList.add("note");

  note.innerHTML = `💌 ${text}`;

  document
    .getElementById("affirmationGrid")
    .appendChild(note);

});