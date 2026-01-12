const prompt = require("prompt-sync")({ sigint: true });
const gameData = require("./gameData");

function displayMenu() {
  console.log(`
Menu:
1. Play Round
2. View Stats
3. Exit
`);
}

function getMenuChoice() {
  return prompt("Choose an action (Enter 1-3): ").trim();
}

function playRound() {
  let userMove = "";

  while (!["rock", "paper", "scissors"].includes(userMove)) {
    userMove = prompt("Choose a move (rock, paper, or scissors): ")
      .trim()
      .toLowerCase();

    if (!["rock", "paper", "scissors"].includes(userMove)) {
      console.log("⚠️ Invalid choice. Please try again.\n");
    }
  }

  const result = gameData.playGame(userMove);
  console.log(result.message);
}

function runMenu() {
  let isRunning = true;

  while (isRunning) {
    displayMenu();
    const choice = getMenuChoice();

    if (choice === "1") {
      playRound();
    } else if (choice === "2") {
      gameData.displayStats();
    } else if (choice === "3") {
      console.log("\nThanks for playing! Final stats:");
      gameData.displayStats();
      isRunning = false;
    } else {
      console.log("⚠️ Invalid menu option. Please try again.\n");
    }
  }
}

module.exports = runMenu;
