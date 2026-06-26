const result = document.querySelector("#results")
let computerScore = 0;
let humanScore = 0;

function getComputerChoice(){
    let randomChoice = Math.ceil( Math.floor(Math.random() * 10) % 3);
    
    if(randomChoice === 0)
    return "rock";
    
    else if(randomChoice === 1)
    return "paper";

    return "scissors";
}

function getHumanChoice(){
    let choice = prompt("Enter your Choice (Rock, Paper or Scissors): ", '').toLowerCase();

    while( ! (choice === "rock" || choice === "scissors" || choice === "paper" ) )
    choice = prompt("Invalid Choice! Enter Your Choice Again (Rock, Paper or Scissors):", '');

    return choice;
}

function playRound(humanChoice, computerChoice){
    let winner = document.createElement("p");

    //if draw occurs
    if(humanChoice === computerChoice){
        winner.textContent = "Draw! Both Choices are Same!";   
        result.appendChild(winner);
    }

    //if human wins
    else if(humanChoice === "rock" && computerChoice === "scissors"){
        winner.textContent = "You win! Rock beats Scissors!";
        result.appendChild(winner);
        humanScore++;
    }

    else if(humanChoice === "paper" && computerChoice === "rock"){
        winner.textContent = "You win! Paper beats Rock!";
        result.appendChild(winner);
        humanScore++;
    }

    else if(humanChoice === "scissors" && computerChoice === "paper"){
        winner.textContent = "You win! Scissors beats Paper!";
        result.appendChild(winner);
        humanScore++;
    }

    //if computer wins
    else if(humanChoice === "rock" && computerChoice === "paper"){
        winner.textContent = "You lose! Paper beats Rock!";
        result.appendChild(winner);
        computerScore++;
    }

    else if(humanChoice === "paper" && computerChoice === "scissors"){
        winner.textContent = "You lose! Scissors beats Paper!";
        result.appendChild(winner);
        computerScore++;
    }

    else if(humanChoice === "scissors" && computerChoice === "rock"){
        winner.textContent = "You lose! Rock beats Scissors!";
        result.appendChild(winner);
        computerScore++;
    }
}

function validatePlayAgainChoice(){
    let choice = prompt("Do you want to play again? (Y/N): " , '').toLowerCase();
    
    while( !(choice === "y" || choice === "n"))
    choice = prompt("Invalid Choice! Do you want to play again? (Y/N): ", '');

    if(choice === "y")
    return true;

    return false;
}

function playGame(){

    for(let i = 0; i < 1; i++){
        computerScore = 0;
        humanScore = 0;

        for(let j = 0; j < 5; j++){
        const computerChoice = getComputerChoice();
        console.log(computerChoice);
        
        const humanChoice = getHumanChoice();
        console.log(humanChoice);
           
        let heading = document.createElement("p");
        heading.textContent = `Round ${j + 1} : `;
        result.appendChild(heading);

        playRound(humanChoice, computerChoice);
        }

        let finalWinner = document.createElement("p");
        if(humanScore > computerScore)
        finalWinner.textContent = `You Win the Game! Final Score => You : ${humanScore} | Computer : ${computerScore}`;
        
        else if(computerScore > humanScore)
        finalWinner.textContent = `You Lose the Game! Final Score => You : ${humanScore} | Computer : ${computerScore}`;
        
        else
        finalWinner.textContent = `The Game is a Draw! Final Score => You : ${humanScore} | Computer : ${computerScore}`;

        result.appendChild(finalWinner);

        let playAgainChoice = validatePlayAgainChoice();
        
        if(playAgainChoice){
            let playAgainHeading = document.createElement("p");
            playAgainHeading.textContent = "---------------------------------Let's Play Again!----------------------------------------------"; 
            result.appendChild(playAgainHeading);
            i--;
            }
        }
    }

setTimeout(playGame, 0);