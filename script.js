const container = document.querySelector("#container");
const result = document.querySelector("#results");
const buttons = document.querySelectorAll("button");
const resultMsg = document.querySelector("#resultMsg");
let humanScore = document.querySelector("#humanScore");
let computerScore = document.querySelector("#computerScore");
let hS = 0;
let cS = 0;

function getComputerChoice(){
    let randomChoice = Math.floor(Math.random() * 3);
    
    if(randomChoice === 0)
    return "rock";
    
    else if(randomChoice === 1)
    return "paper";

    return "scissors";
}

function playRound(humanChoice, computerChoice){
    let msg = document.createElement("p");

    //if draw occurs
    if(humanChoice === computerChoice){
        msg.textContent = "Draw! Both Choices are Same!"; 
    }

    //if human wins
    else if(humanChoice === "rock" && computerChoice === "scissors"){
        hS++;
        msg.textContent = "You win! Rock beats Scissors!";
    }

    else if(humanChoice === "paper" && computerChoice === "rock"){
        hS++; 
        msg.textContent = "You win! Paper beats Rock!";
    }

    else if(humanChoice === "scissors" && computerChoice === "paper"){
        hS++; 
        msg.textContent = "You win! Scissors beats Paper!";
    }

    //if computer wins
    else if(humanChoice === "rock" && computerChoice === "paper"){
        cS++;
        msg.textContent = "You lose! Paper beats Rock!";
    }

    else if(humanChoice === "paper" && computerChoice === "scissors"){
        cS++;
        msg.textContent = "You lose! Scissors beats Paper!";
    }

    else if(humanChoice === "scissors" && computerChoice === "rock"){
        cS++;
        msg.textContent = "You lose! Rock beats Scissors!";
    }

    humanScore.textContent = `Your Score : ${hS}`;
    computerScore.textContent = `Computer Score : ${cS}`;

    resultMsg.textContent = msg.textContent;
    resultMsg.style.fontWeight = "bold";
    resultMsg.style.fontSize = "20px";
    resultMsg.style.backgroundColor = "lightblue";
}

function validatePlayAgainChoice(){
    const playAgain = document.createElement("button");
    container.appendChild(playAgain);

    playAgain.style.gap = "20px";
    playAgain.style.fontWeight = "bold";

    playAgain.style.width = "135px";
    playAgain.style.height = "56px";

    playAgain.style.marginLeft = "auto";
    playAgain.style.marginRight = "auto";

    playAgain.style.backgroundColor = "lightgray"
    playAgain.textContent = "Play Again";

    playAgain.addEventListener("click", () =>{
        hS = 0;
        cS = 0;
        
        buttons.forEach( (button) => {
           button.disabled = false;
        })

        humanScore.textContent = "Your Score : 0";
        computerScore.textContent = "Computer Score : 0";
        resultMsg.innerHTML = "";
        finalResult.innerHTML = "";

        container.removeChild(playAgain);
    });
}

function playGame(){
        hS = 0;
        cS = 0;

        humanScore.textContent = "Your Score : 0";
        computerScore.textContent = "Computer Score : 0";

        buttons.forEach( (button) => {

         button.addEventListener("click" , () => {
              const computerChoice = getComputerChoice();
              playRound(button.textContent.toLowerCase().trim(), computerChoice);
              
              if(hS === 5 || cS === 5){
                    const finalResult = document.querySelector("#finalResult");
                    let finalWinner = document.createElement("p");
                    if(hS === 5)
                    finalWinner.textContent = `You Win the Game!`;
                    
                    else if(cS === 5)
                    finalWinner.textContent = `You Lose the Game!`;
                    
                    finalResult.appendChild(finalWinner);
                    finalResult.style.fontWeight = "bold";
                    finalResult.style.fontSize = "30px";

                    buttons.forEach( (button) => {
                        button.disabled = true;
                    })

                    validatePlayAgainChoice();
                    }
                }) 
            });
        }

playGame();