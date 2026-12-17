<<<<<<< Updated upstream
=======
const computerScore = document.querySelector("#computer-score");
let scoreC = 0;
const humanScore = document.querySelector("#human-score");
let scoreH = 0;
const gameButtons = document.querySelectorAll(".buttonGame");

const infoWinner = document.querySelector("#info-winner");

const textRound = document.querySelector("#rounds");
let round = 0;
let maxRounds =5;

const playButton = document.querySelector("#playButton");
const resetButton = document.querySelector("#resetButton");
let value = "";
//Deshabilitamos los botones del juego
gameButtons.forEach((button)=>{
    button.disabled = true;
})

playButton.addEventListener("click", ()=>{
    //Reactivamos los botones del juego
    gameButtons.forEach((button)=>{
        button.disabled = false;
    });
    
    //Desactivamos el boton de play
    playButton.disabled= true;


    //seteamos en cero los valores
    textRound.innerHTML = `<h2>Round: ${round}/${maxRounds}</h2>`
    
    computerScore.textContent = `Computer: ${scoreC}`;
    humanScore.textContent = `Human: ${scoreH}`;

});


gameButtons.forEach((button)=>{
    button.addEventListener("click",()=>{
        value = button.id;
        
        playGame();
    });
});


resetButton.addEventListener("click", ()=>{
    maxRounds = 0;
    round = 0;
    scoreC = 0;
    scoreH = 0;
    textRound.innerHTML = `<h2>Round: ${round}/${maxRounds}</h2>`
    
    computerScore.textContent = `Computer: ${scoreC}`;
    humanScore.textContent = `Human: ${scoreH}`;
    infoWinner.textContent = "";

    resetButton.disabled = true;

    gameButtons.forEach((button)=>{
    button.disabled = true;
    });

    playButton.disabled = false;
});




function getComputerChoice(){
    let choice = getRandomInt(3);

    switch(choice){
        case 0:
            return "rock";
        case 1:
            return "paper";
        case 2:
            return "scissors"
    };
};

function getRandomInt(max){
    return Math.floor(Math.random() * max)
}




function playRound(){
    const human = value;
    const computer = getComputerChoice();

    return winnerRound(human, computer)
    
}

function winnerRound(human, computer){
    console.log(human);
    console.log(computer);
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
        return "computer";
    }
}

function playGame(){
    // console.log(round)
    round++;
    console.log(scoreH);
    console.log(scoreC)
    if(round===maxRounds){
        endGame();
    }

    textRound.innerHTML = `<h2>Round: ${round}/${maxRounds}</h2>`

    let winner = playRound();
    
    if (winner == "tie"){
        infoWinner.textContent = `Ganador: empate!!`;
        maxRounds++;
        return
    }

    if(winner === "human"){
        scoreH++;
        humanScore.textContent = `Human: ${scoreH}`;
        infoWinner.textContent = `Ganador: ${winner}`;
    }else if(winner = "computer"){
        scoreC++;
        computerScore.textContent = `Computer: ${scoreC}`;
        infoWinner.textContent = `Ganador: ${winner}`;
    }
    
    

    function endGame(){

    gameButtons.forEach((button)=>{
        button.disabled = true;
    })

    playButton.disabled = true;


    if(scoreH === scoreC){
        setTimeout(()=>{alert("Es un empate")},2500);
        
    }else if(scoreH > scoreC){
        setTimeout(()=>{alert("Ganaste")},2500);

    }else if (scoreC > scoreH){
        setTimeout(()=>{alert("La computadora gano")},2500);
    
    }
}
}


>>>>>>> Stashed changes
