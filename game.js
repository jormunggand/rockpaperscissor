// Rock Paper Scissor game

function isValid(choice) {
    return (choice == "rock" || choice == "paper" || choice == "scissors")
}

function randomPick() {
    let choice = Math.floor(Math.random() * 3);
    switch (choice) {
        case 0:
            return "rock";
        case 1:
            return "paper";
        case 2:
            return "scissors"
    }
}

// returns true if choice1 beats choice2 in Rock Paper Scissor
function isWinning(choice1, choice2) {
    return (choice1 == "rock" && choice2 == "scissors") ||
           (choice1 == "paper" && choice2 == "rock") ||
           (choice1 == "scissors" && choice2 == "paper")
}

function displayScore(playerCnt, computerCnt) {
    console.log(`Player ${playerCnt} - Computer ${computerCnt}`)
}

function askPlayAgain() {
    let input = prompt("Do you want to play again (y/n)?");
    while (input != "y" && input != "n")
        input = prompt("Do you want to play again (y/n)?");

    return input == "y";
}



console.log("Welcome to the game of Rock Paper Scissors")
console.log("You know the rules and so do I")
let playerCount = 0;
let computerCount = 0;

let playing = true;
let playerChoice = "";
let computerChoice = "";
while (playing) {
    displayScore(playerCount, computerCount)

    playerChoice = prompt("Input your choice (rock, paper or scissors):").toLowerCase()
    while (!isValid(playerChoice)) {
        console.log("Invalid choice.")
        playerChoice = prompt("Input your choice (rock, paper or scissors):").toLowerCase()
    }

    computerChoice = randomPick();
    console.log("I chose" + " " + computerChoice)
    if (playerChoice == computerChoice) {
        console.log("Draw !")
    }
    else if (isWinning(playerChoice, computerChoice)) {
        console.log("You win !")
        playerCount++;
    } else {
        console.log("I win !")
        computerCount++;
    }

    playing = askPlayAgain();
}

displayScore(playerCount, computerCount);
console.log("Goodbye")
if (computerCount > playerCount)
    console.log("(I won)")