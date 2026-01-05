//this is the ui version 

let humanScore = 0;
let computerScore = 0;



const getComputerChoice = () => {
    const choices = ['rock', 'paper', 'scissors'];
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}



const playRound = (humanChoice, computerChoice) => {
    //actual gameplay
    const container = document.querySelector(".results")
    const h3tag = document.createElement("h3")

    let humanChoiceCorrected = humanChoice.toLowerCase();

    switch (humanChoiceCorrected){
        case 'rock':
            if (computerChoice === 'scissors'){
                h3tag.textContent = "human wins"
            } else if (humanChoiceCorrected == computerChoice) {
                h3tag.textContent = "tie"

            } else {
                h3tag.textContent = 'computer wins'
            }
            break;

        case 'paper':
            if (computerChoice === 'rock'){
                h3tag.textContent = "human wins"

            } else if (humanChoiceCorrected == computerChoice) {
                h3tag.textContent = "tie"


            } else {
                h3tag.textContent = 'computer wins'

            }
            break;
        
        case 'scissors':
            if (computerChoice === 'paper'){
                h3tag.textContent = "human wins"

            } else if (humanChoiceCorrected == computerChoice) {
                h3tag.textContent = "tie"


            } else {
                h3tag.textContent = 'computer wins'

            }
            break;
        
        

    }

    container.appendChild(h3tag)

}

const playGame = () => {
    const container = document.querySelector(".buttons")

    // Create buttons only once
    const rockbutton = document.createElement("button")
    const paperbutton = document.createElement("button")
    const scissorbutton = document.createElement("button")

    // Add button text
    rockbutton.textContent = "Rock"
    paperbutton.textContent = "Paper"
    scissorbutton.textContent = "Scissors"

    // Add event listeners
    rockbutton.addEventListener("click", () =>{
        const computerSelection = getComputerChoice();
        playRound("rock", computerSelection);
    })

    paperbutton.addEventListener("click", () =>{
        const computerSelection = getComputerChoice();
        playRound("paper", computerSelection);
    })

    scissorbutton.addEventListener("click", () =>{
        const computerSelection = getComputerChoice();
        playRound("scissors", computerSelection);
    })

    // Append buttons to container
    container.appendChild(rockbutton)
    container.appendChild(paperbutton)
    container.appendChild(scissorbutton)
}

playGame();




