const choices = ["rock", "paper", "scissors"];
let playerScore = 0;
let computerScore = 0;
let round = 0;

const roundDisplay = document.getElementById("round");
const playerDisplay = document.getElementById("player-score");
const computerDisplay = document.getElementById("computer-score");
const resultMessage = document.getElementById("result-message");
const replayButton = document.getElementById("replay");

const clickSound = new Audio("assets/click.mp3");
const winSound = new Audio("assets/win.mp3");
const loseSound = new Audio("assets/lose.mp3");
const drawSound = new Audio("assets/draw.mp3");

document.querySelectorAll("#choices button").forEach(button => {
  button.addEventListener("click", () => {
    if (round >= 5) return;
    clickSound.play();
    const playerChoice = button.dataset.choice;
    const computerChoice = choices[Math.floor(Math.random() * 3)];
    const winner = getWinner(playerChoice, computerChoice);
    updateScores(winner);
    round++;
    roundDisplay.textContent = round;
    showResult(playerChoice, computerChoice, winner);
    if (round === 5) endGame();
  });
});

replayButton.addEventListener("click", () => {
  playerScore = 0;
  computerScore = 0;
  round = 0;
  roundDisplay.textContent = round;
  playerDisplay.textContent = playerScore;
  computerDisplay.textContent = computerScore;
  resultMessage.textContent = "";
});

function getWinner(player, computer) {
  if (player === computer) return "tie";
  if (
    (player === "rock" && computer === "scissors") ||
    (player === "scissors" && computer === "paper") ||
    (player === "paper" && computer === "rock")
  ) return "player";
  return "computer";
}

function updateScores(winner) {
  if (winner === "player") playerScore++;
  else if (winner === "computer") computerScore++;
  playerDisplay.textContent = playerScore;
  computerDisplay.textContent = computerScore;
}

function showResult(player, computer, winner) {
  if (winner === "tie") {
    resultMessage.textContent = `Both chose ${player}. It's a tie!`;
    drawSound.play();
  } else {
    resultMessage.textContent = `You chose ${player}, computer chose ${computer}. ${winner === "player" ? "You win!" : "Computer wins!"}`;
    winner === "player" ? winSound.play() : loseSound.play();
  }
}

function endGame() {
  if (playerScore > computerScore) {
    resultMessage.textContent = "🎉 Congratulations! You Won The Game!";
  } else if (computerScore > playerScore) {
    resultMessage.textContent = "💀 Game Over! Computer Wins The Game!";
  } else {
    resultMessage.textContent = "🤝 It's a Tie Game! Try Again!";
  }
}