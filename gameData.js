const gameStats = {
  wins: 0,
  losses: 0,
  ties: 0
};

const moves = ["rock", "paper", "scissors"];

function getRandomMove() {
  const index = Math.floor(Math.random() * moves.length);
  return moves[index];
}

function determineWinner(player, computer) {
  if (player === computer) return "tie";

  if (
    (player === "rock" && computer === "scissors") ||
    (player === "scissors" && computer === "paper") ||
    (player === "paper" && computer === "rock")
  ) {
    return "win";
  }

  return "loss";
}

function playGame(playerMove) {
  const computerMove = getRandomMove();
  const result = determineWinner(playerMove, computerMove);

  let message = `
You chose: ${playerMove}
Computer chose: ${computerMove}
`;

  if (result === "win") {
    gameStats.wins++;
    message += `${playerMove} beats ${computerMove}! You win!\n`;
  } else if (result === "loss") {
    gameStats.losses++;
    message += `${computerMove} beats ${playerMove}! You lose!\n`;
  } else {
    gameStats.ties++;
    message += "It's a tie!\n";
  }

  return { message };
}

function displayStats() {
  const totalGames = gameStats.wins + gameStats.losses + gameStats.ties;
  const winRate =
    totalGames === 0 ? 0 : Math.round((gameStats.wins / totalGames) * 100);

  console.log(`
Current Statistics:
Games Won: ${gameStats.wins}
Games Lost: ${gameStats.losses}
Games Tied: ${gameStats.ties}
Total Games: ${totalGames}
Win Rate: ${winRate}%
`);
}

module.exports = {
  playGame,
  displayStats
};
