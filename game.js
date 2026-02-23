
import { ref, onValue, set } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-database.js";

import { db } from "./firebase.js";

let currentGroup = "";
let level = 0;

const levels = [
  {
    imgs: [
        "images/net1.jpg",
        "images/net2.jpg",
        "images/net3.jpg",
        "images/net4.jpg"
    ],  
    answer:"NETWORK"
  },
  {
    imgs:[
      "images/internet1.jpg",
      "images/internet2.jpg",
      "images/internet3.jpg",
      "images/internet4.jpg"
    ],
    answer:"INTERNET"
  },
  {
    imgs:[
      "images/tech1.jpg",
      "images/tech2.jpg",
      "images/tech3.jpeg",
      "images/tech4.jpg"
    ],
    answer:"TECHNOLOGY"
  }
];

// Select Group
function selectGroup(group){
  currentGroup = group;
  document.getElementById("groupSelect").style.display="none";
  document.getElementById("game").style.display="block";
  document.getElementById("groupName").innerHTML = group;

  level = 0;
  loadLevel();
}

// Load current level images
function loadLevel(){
  if(level >= levels.length){
    document.getElementById("result").innerHTML="FINISHED!";
    document.getElementById("levelText").innerHTML="";
    document.querySelector(".images").style.display="none";
    document.getElementById("answer").style.display="none";
    return;
  }

  document.getElementById("levelText").innerHTML="Level " + (level+1);
  document.getElementById("img1").src = levels[level].imgs[0];
  document.getElementById("img2").src = levels[level].imgs[1];
  document.getElementById("img3").src = levels[level].imgs[2];
  document.getElementById("img4").src = levels[level].imgs[3];
  document.getElementById("result").innerHTML="";
}

// Check Answer
function checkAnswer(){
  let input = document.getElementById("answer").value.trim().toUpperCase();
  if(input === levels[level].answer){

  const result = document.getElementById("result");
  result.style.color = "#00ff99";
  result.innerHTML = "✔ Correct!";

  // 🎉 CONFETTI BURST
  confetti({
    particleCount: 150,
    spread: 90,
    origin: { y: 0.6 }
  });

  // Extra side bursts
  setTimeout(() => {
    confetti({
      particleCount: 80,
      angle: 60,
      spread: 70,
      origin: { x: 0 }
    });
    confetti({
      particleCount: 80,
      angle: 120,
      spread: 70,
      origin: { x: 1 }
    });
  }, 200);

  level++;
  set(ref(db, 'groups/' + currentGroup), level);

  document.getElementById("answer").value="";
  loadLevel();

  } else {
    document.getElementById("result").innerHTML="Wrong!";
    document.getElementById("answer").value="";
  }
}

// Make functions global
window.selectGroup = selectGroup;
window.checkAnswer = checkAnswer;