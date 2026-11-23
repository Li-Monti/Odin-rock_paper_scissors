

function getComputerChoice(){
    let choice = getRandomInt(3);

    switch(choice){
        case 0:
            return "paper";
        case 1:
            return "rock";
        case 2:
            return "scissors"
    };
};

function getRandomInt(max){
    return Math.floor(Math.random() * max)
}

function getHumanChoice(){
    let choice = prompt("Rock, Paper and Scissors");
    if(choice==="rock"){
        return "rock";

    }else if(choice === "paper"){
        return "paper"
    
    }else if(choice === "scissors"){
        return "scissors"
    }else{
        alert("Invalido")
        choice = prompt("Rock, Paper and Scissors")
    }
    return choice
}


function playRound(){
    const human = getHumanChoice();
    const computer = getComputerChoice();

    console.log(`Human: ${human}`)
    console.log(`Computer: ${computer}`)

    return winnerRound(human, computer)
    
}

function winnerRound(human, computer){
    if(human === computer){
        return "tie"
    }
    
    if(human === "paper" && computer === "rock"){
        return "human"
    }else if(computer === "paper" && human === "rock"){
        return "computer"
    }

    if(human==="rock" && computer === "scissors"){
        return "human"
    }else if(computer==="rock" && human === "scissors"){
        return "computer"
    }

    if(human==="scissors" && computer === "paper"){
        return "human"
    }else if(computer ==="scissors" && human ==="paper"){
        return computer;
    }
}

function playGame(){
    let humanScore = 0;
    let computerScore = 0;

    

    for(let i =0;i<5;i++){
        winner = playRound();

        if(winner === "human"){
            humanScore++;
            console.log(`Score: ${humanScore}-${computerScore}`)
            console.log("-----------------------------------------")

        }else if(winner = "computer"){
            computerScore++;
            console.log(`Score: ${humanScore}-${computerScore}`)
            console.log("-----------------------------------------")
        }else{
            console.log("it's a tie")
            console.log(`Score: ${humanScore}-${computerScore}`)
            console.log("-----------------------------------------")
        }
    }
    if(humanScore === computerScore){
        console.log("It's a tie")
    }else if(humanScore > computerScore){
        console.log("You win")
    }else if (computerScore > humanScore){
        console.log("Computer win")
    }


}
