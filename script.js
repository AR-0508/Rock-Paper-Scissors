const result = document.querySelector("#results");
const buttons = document.querySelectorAll("button");
let computerScore = 0;
let humanScore = 0;
let i = 1;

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
    let score = document.createElement("p");
    score.style.backgroundColor = "lightgray";

    const paragraph = document.createElement("p");
    paragraph.textContent = `You chose ${humanChoice} - Computer chose ${computerChoice}`;
    result.appendChild(paragraph);

    //if draw occurs
    if(humanChoice === computerChoice){
        msg.textContent = "Draw! Both Choices are Same!"; 
    }

    //if human wins
    else if(humanChoice === "rock" && computerChoice === "scissors"){
        humanScore++;
        msg.textContent = "You win! Rock beats Scissors!";
    }

    else if(humanChoice === "paper" && computerChoice === "rock"){
        humanScore++; 
        msg.textContent = "You win! Paper beats Rock!";
    }

    else if(humanChoice === "scissors" && computerChoice === "paper"){
        humanScore++; 
        msg.textContent = "You win! Scissors beats Paper!";
    }

    //if computer wins
    else if(humanChoice === "rock" && computerChoice === "paper"){
        computerScore++;
        msg.textContent = "You lose! Paper beats Rock!";
    }

    else if(humanChoice === "paper" && computerChoice === "scissors"){
        computerScore++;
        msg.textContent = "You lose! Scissors beats Paper!";
    }

    else if(humanChoice === "scissors" && computerChoice === "rock"){
        computerScore++;
        msg.textContent = "You lose! Rock beats Scissors!";
    }

    score.textContent = `Current Score => You : ${humanScore} | Computer : ${computerScore}`;

    console.log(msg.textContent);
    result.appendChild(msg);
    result.appendChild(score);
}

function validatePlayAgainChoice(){
    const playAgainSec = document.getElementById("playAgain");
    const btn1 = document.createElement("button");
    const btn2 = document.createElement("button");

    playAgainSec.style.gap = "20px";
    playAgainSec.style.fontWeight = "bold";

    btn1.textContent = "Yes";
    btn2.textContent = "No";

    btn1.style.fontWeight = "bold";
    btn2.style.fontWeight = "bold";

    btn1.style.padding = "16px 40px 16px 40px";
    btn2.style.padding = "16px 40px 16px 40px";

    btn1.style.backgroundColor = "green";
    btn2.style.backgroundColor = "yellow";
   
    playAgainSec.textContent = "Do you want to play again?: ";
    playAgainSec.appendChild(btn1);
    playAgainSec.appendChild(btn2);

    btn1.addEventListener("click", () =>{
        humanScore = 0;
        computerScore = 0;
        i = 1;

        result.innerHTML = ""; 
        playAgainSec.innerHTML = "";
    });

    btn2.addEventListener("click", () => {
        buttons.forEach( (button) => {
         button.disabled = true;
         });

         const finalMsg = document.createElement("p");
         finalMsg.textContent = "See you Soon! Ggs!";
         finalMsg.style.fontWeight = "100px";

         playAgainSec.appendChild(finalMsg);
         return;
    });
}

function playGame(){
        computerScore = 0;
        humanScore = 0;

        buttons.forEach( (button) => {

         button.addEventListener("click" , () => {
              const computerChoice = getComputerChoice();

              let heading = document.createElement("p"); 
              heading.textContent = `Round ${i++} : `;
              result.appendChild(heading);

              playRound(button.textContent.toLowerCase().trim(), computerChoice);
              
              if(humanScore === 5 || computerScore === 5){
                    let finalWinner = document.createElement("p");
                    if(humanScore === 5)
                    finalWinner.textContent = `You Win the Game! Final Score => You : ${humanScore} | Computer : ${computerScore}`;
                    
                    else if(computerScore === 5)
                    finalWinner.textContent = `You Lose the Game! Final Score => You : ${humanScore} | Computer : ${computerScore}`;

                    result.appendChild(finalWinner);

                    validatePlayAgainChoice();
                    }
                }) 
            });
        }

playGame();