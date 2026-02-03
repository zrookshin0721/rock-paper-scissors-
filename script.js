
console.log ("Hello");

function getComputerChoice(){
  switch (Math.floor(Math.random() * 3) + 1) {
    case 1:
      return "rock"
      break;
    case 2:
      return "paper"
      break;
    case 3:
      return "scissors"
      break
  }
  
}

console.log(getComputerChoice())

function getHumanChoice(){
  const answer = prompt();
  return answer 
}

console.log(getHumanChoice())