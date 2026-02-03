
function getComputerChoice(){
  switch (Math.floor(Math.random() * 3) + 1) {
    case 1:
      return "rock"
      
    case 2:
      return "paper"
      
    case 3:
      return "scissor"
      
  }
}

function getHumanChoice(){
  let answer = prompt();
  answer = String(answer);
  return answer.toLowerCase();
}



function playRound (humanChoice, computerChoice){
  if (humanChoice==="rock" && computerChoice==="scissor" || humanChoice==="scissor" && computerChoice==="paper" || humanChoice==="paper" && computerChoice==="rock") {
    humanScore = humanScore + 1
    
    alert(`You win! ${humanChoice} beats ${computerChoice}\n Your score: ${humanScore}\n Computer's score: ${computerScore}\n`)

  
  } else if (humanChoice==="scissor" && computerChoice==="rock" || 
    humanChoice==="paper" && computerChoice==="scissor" ||
    humanChoice==="rock" && computerChoice==="paper") {
    computerScore = computerScore+ 1
    
    alert(`You lose! ${computerChoice} beats ${humanChoice}\n Your score: ${humanScore}\n Computer's score: ${computerScore}\n`)
    
    
  
  } else {
    alert(`It is a tie, play again.\n Your score: ${humanScore}\n Computer's score: ${computerScore}\n`)
    
  }
//r-r,s-s,p-p; p-r, s-p, r-s; r-p, p-s, s-r
}



let humanScore = 0;
let computerScore = 0;

function playGame(){
  
  for (let i = 0; i < 5; i++){
    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();  
    playRound(humanSelection, computerSelection);
    
  }
  console.log("Thank you for playing")
}

playGame()