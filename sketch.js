let playerTotal = 0;
let dealerTotal = 0;
let playerCards = [];
let dealerCards = [];
let state = "betting";
let gatorSays = "Place your bet, little snack.";
let money = 50;
let bet = 10;

// background image
let bg;
let bgLoaded = false;

let music;
let musicStarted = false;

// random dialogue lines
let winLines = [
  "Hmph. Beginner's luck. Take your winnings and scram.",
  "Enjoy it while it lasts, snack.",
  "You got lucky. Don't get used to it."
];
let loseLines = [
  "Ha! Better luck next time, snack.",
  "Yum. Your money tastes great.",
  "The swamp always wins."
];
let tieLines = [
  "A tie? Well, I'm not hungry... yet.",
  "Nobody wins. How boring."
];

// bobbing gator
let gatorBob = 0;
let gatorBlinking = false;

async function setup() {
  createCanvas(800, 600);
  textFont("Rye"); // if the font doesn't load, try "Georgia"

  bg = await loadImage("images/wiosna.jpg");
  bgLoaded = true;

  music = createAudio("audio/midnightbourbon.mp3");
  music.volume(0.5);

    // clickable Ko-fi link
  let kofiLink = createA("https://ko-fi.com/michaelhaneyc", "Support me on Ko-fi", "_blank");
  kofiLink.position(580, 505);
  kofiLink.style("color", "#FFD75A");
  kofiLink.style("font-family", "Rye, Georgia");
  kofiLink.style("font-size", "15px");
  kofiLink.style("text-decoration", "none");
}

function draw() {
  if (bgLoaded === true) {
    image(bg, 0, 0, width, height);
  } else {
    background(40, 70, 45); // green backup while the picture loads
  }
  noStroke();

  gatorBob = sin(frameCount * 0.05) * 8;

  if (frameCount % 200 < 10) {
    gatorBlinking = true;
  } else {
    gatorBlinking = false;
  }

  // neon bar sign 
  textSize(30);
  textAlign(CENTER);
  fill(15, 30, 15);
  text("SWAMPTIME TROUBLES", 403, 43);
  fill(170, 255, 90);
  text("SWAMPTIME TROUBLES", 400, 40);
  textAlign(LEFT);

  drawGator();

  // speech bubble
  fill(235, 230, 190);
  rect(560, 120, 220, 110, 15);
  fill(50, 35, 20);
  textSize(14);
  text(gatorSays, 570, 135, 200, 90);

  drawCounter();

  // money and bet display
  fill(255, 215, 90);
  textSize(22);
  text("Money: $" + money, 580, 440);
  text("Bet: $" + bet, 580, 490);

  // totals and cards 
  if (state !== "betting") {
    fill(230, 235, 190);
    textSize(22);
    if (state === "playing") {
      text("Gator: ?", 20, 435);
    } else {
      text("Gator: " + dealerTotal, 20, 435);
    }
    text("You: " + playerTotal, 20, 505);

    textSize(26);
    textAlign(CENTER);

    // gator's cards
    for (let i = 0; i < dealerCards.length; i++) {
      let x = 170 + i * 55;
      stroke(0);
      strokeWeight(2);
      if (state === "playing" && i === 1) {
        // second card stays face down until you stand
        fill(120, 30, 40);
        rect(x, 398, 45, 60, 6);
        noStroke();
        fill(235, 230, 190);
        text("?", x + 22, 435);
      } else {
        fill(250, 245, 225);
        rect(x, 398, 45, 60, 6);
        noStroke();
        fill(40, 30, 20);
        if (dealerCards[i] === 11 || dealerCards[i] === 1) {
          text("A", x + 22, 435);
        } else {
          text(dealerCards[i], x + 22, 435);
        }
      }
    }

    // your cards
    for (let i = 0; i < playerCards.length; i++) {
      let x = 170 + i * 55;
      stroke(0);
      strokeWeight(2);
      fill(250, 245, 225);
      rect(x, 470, 45, 60, 6);
      noStroke();
      fill(40, 30, 20);
      if (playerCards[i] === 11 || playerCards[i] === 1) {
        text("A", x + 22, 507);
      } else {
        text(playerCards[i], x + 22, 507);
      }
    }

    textAlign(LEFT);
  }

  fill(230, 235, 190);
  textSize(16);
  if (state === "betting") {
    text("UP/DOWN (or U/D) to change your bet, ENTER or SPACE to deal", 20, 560);
  }
  if (state === "playing") {
    text("Press H to hit or S to stand", 20, 560);
  }
  if (state === "won") {
    text("You win $" + bet + "! Press R to play again", 20, 560);
  }
  if (state === "lost") {
    if (money <= 0) {
      text("You're broke! Press R for a fresh $50", 20, 560);
    } else {
      text("You lose $" + bet + "! Press R to play again", 20, 560);
    }
  }
  if (state === "tie") {
    text("Tie! Your bet is returned. Press R to play again", 20, 560);
  }
}

function drawGator() {
  push();
  translate(0, gatorBob); 

  // neck
  fill(60, 130, 50);
  rect(340, 290, 120, 40);

  // sleeves
  fill(25, 25, 35);
  rect(270, 325, 50, 75, 20);
  rect(480, 325, 50, 75, 20);

  // white cuffs
  fill(240);
  rect(275, 372, 40, 8);
  rect(485, 372, 40, 8);

  // white shirt
  fill(240);
  rect(310, 310, 180, 130, 20);

  // black vest (two halves, shirt shows in the middle)
  fill(25, 25, 35);
  rect(310, 310, 70, 130, 15);
  rect(420, 310, 70, 130, 15);

  // gold vest buttons
  fill(220, 190, 60);
  ellipse(368, 350, 8, 8);
  ellipse(368, 372, 8, 8);

  // red bow tie
  fill(200, 30, 40);
  triangle(400, 335, 372, 320, 372, 350);
  triangle(400, 335, 428, 320, 428, 350);
  ellipse(400, 335, 14, 14);

  // head
  fill(60, 130, 50);
  ellipse(400, 200, 280, 160);
  rect(300, 230, 200, 70, 20);
  ellipse(330, 130, 60, 50);
  ellipse(470, 130, 60, 50);
  fill(240, 220, 50);
  ellipse(330, 130, 40, 35);
  ellipse(470, 130, 40, 35);

  // eyes change depending on the game state
  fill(0);
  if (state === "won") {
    // you beat the gator
    stroke(0);
    strokeWeight(4);
    line(318, 118, 342, 142);
    line(342, 118, 318, 142);
    line(458, 118, 482, 142);
    line(482, 118, 458, 142);
    noStroke();
  } else if (state === "lost") {
    // big hungry pupils
    ellipse(330, 130, 28, 28);
    ellipse(470, 130, 28, 28);
  } else if (state === "tie") {
    // sussy squint
    rect(312, 128, 36, 5);
    rect(452, 128, 36, 5);
  } else {
    if (gatorBlinking === true) {
      //  blinking boy
      fill(60, 130, 50);
      ellipse(330, 130, 40, 35);
      ellipse(470, 130, 40, 35);
      stroke(0);
      strokeWeight(3);
      line(312, 130, 348, 130);
      line(452, 130, 488, 130);
      noStroke();
    } else {
      // normal eyes
      ellipse(330, 130, 8, 30);
      ellipse(470, 130, 8, 30);
    }
  }

  // nostrils
  fill(0);
  ellipse(350, 240, 10, 8);
  ellipse(450, 240, 10, 8);

  // teeth
  fill(255);
  for (let i = 0; i < 5; i++) {
    triangle(310 + i * 36, 300, 334 + i * 36, 300, 322 + i * 36, 320);
  }

  // little top hat
  fill(30);
  rect(350, 60, 100, 45);
  rect(325, 105, 150, 10);

  pop();
}

function drawCounter() {
  fill(100, 60, 30);
  rect(0, 380, 800, 220);
  fill(140, 90, 45);
  rect(0, 380, 800, 15);
}

function keyPressed() {

  if (musicStarted === false) {
    music.loop();
    musicStarted = true;
  }
  let k = key.toLowerCase(); 

  // BETTING
  if (state === "betting") {
    if ((keyCode === 38 || k === "u") && bet + 5 <= money) {
      bet = bet + 5;
    }
    if ((keyCode === 40 || k === "d") && bet > 5) {
      bet = bet - 5;
    }
    if (keyCode === 13 || keyCode === 32) {
      playerCards = [floor(random(2, 12)), floor(random(2, 12))];
      dealerCards = [floor(random(2, 12)), floor(random(2, 12))];
      playerTotal = playerCards[0] + playerCards[1];
      dealerTotal = dealerCards[0] + dealerCards[1];

      if (playerTotal === 22) {
        playerCards[1] = 1;
        playerTotal = 12;
      }
      if (dealerTotal === 22) {
        dealerCards[1] = 1;
        dealerTotal = 12;
      }
      state = "playing";
      gatorSays = "Hit or stand?";
    }
  }

  if (k === "h" && state === "playing") {
    let newCard = floor(random(2, 12));
    playerCards.push(newCard);
    playerTotal = playerTotal + newCard;
    if (playerTotal > 21) {
      state = "lost";
      money = money - bet;
      gatorSays = "Busted! Mmm, I love a free lunch.";
    } else {
      gatorSays = "Ooh, getting greedy, are we?";
    }
  }

  if (k === "s" && state === "playing") {
    while (dealerTotal < 17) {
      let newCard = floor(random(2, 12));
      dealerCards.push(newCard);
      dealerTotal = dealerTotal + newCard;
    }
    if (dealerTotal > 21 || playerTotal > dealerTotal) {
      state = "won";
      money = money + bet;
      gatorSays = random(winLines);
    } else if (playerTotal < dealerTotal) {
      state = "lost";
      money = money - bet;
      gatorSays = random(loseLines);
    } else {
      state = "tie";
      gatorSays = random(tieLines);
    }
  }

  if (k === "r" && (state === "won" || state === "lost" || state === "tie")) {
    if (money <= 0) {
      money = 50;
      bet = 10;
      gatorSays = "Back again? Fresh $50, and I'm still hungry.";
    } else {
      if (bet > money) {
        bet = money;
      }
      gatorSays = "Place your bet, little snack.";
    }
    state = "betting";
  }
}