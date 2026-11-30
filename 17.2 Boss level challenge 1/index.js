var randomNumber;
var randomNumber2;
var p1Dice;
var p2Dice;
var result;

function roll() {
  randomNumber = Math.floor(Math.random() * 6) + 1;
  randomNumber2 = Math.floor(Math.random() * 6) + 1;
  p1Dice = "./images/dice" + randomNumber + ".png";
  p2Dice = "./images/dice" + randomNumber2 + ".png";
  document.querySelector(".img1").src = p1Dice;
  document.querySelector(".img2").src = p2Dice;

  if (randomNumber > randomNumber2) {
    result = "Player1 Wins!";
  } else {
    result = "Player2 Wins!";
  }
  document.querySelector(".result").textContent = result;
}

document.querySelector("h1 a").addEventListener("click", roll);


