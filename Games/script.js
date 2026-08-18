let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

const genComputerChoice = () => {
    const options = ["rock", "paper", "scissors"];
    const randomIdx = Math.floor(Math.random() * 3);
    return options[randomIdx];
}

const showWinner = (userWin, userChoice, compChoice) => {
    if(userWin){
        userScore++;
        userScorePara.innerText = userScore;
        msg.innerText = `You win! Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green";
        msg.style.fontWeight = "bold";
    } else {
        compScore++;
        compScorePara.innerText = compScore;
        msg.innerText = `You lost. ${compChoice} beats your ${userChoice}, Try again`;
        msg.style.backgroundColor = "red";
        msg.style.fontWeight = "bold";
    }
}

const playGame = (userChoice) => {
    //console.log("user choice =  ", userChoice);
    const compChoice = genComputerChoice();
    //console.log("computer choice =  ", compChoice);

    if(compChoice === userChoice){
        drawGame();
    } else {
        let userWin = true;
        if(userChoice === "rock"){
            userWin = compChoice === "paper" ? false : true;
        } else if(userChoice === "paper"){
            userWin = compChoice === "scissors" ? false : true;
        } else {
            userWin = compChoice === "rock" ? false : true;
        }
        showWinner(userWin, userChoice, compChoice);
    }
}

const drawGame = () => {
    //console.log("It's draw");
    msg.style.backgroundColor = "#081b31";
    // msg.style.color = "black";
    msg.innerText = "It's a draw, play again";
    msg.style.fontWeight = "bold";
}

choices.forEach((choice) => {
    //console.log(choice);
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        //console.log(choiceId);
        //console.log("choice was clicked", userChoice);
        playGame(userChoice);
        // let comChoice = genComputerChoice();
        // console.log(comChoice);
    })
    //console.log(choice);
});

const modeBtn = document.querySelector(".mode");
const body = document.querySelector("body");
modeBtn.addEventListener("click", () => {
    if (body.style.backgroundColor === "black") {
        //modeBtn.innerText = "Switch to light";
        body.style.backgroundColor = "white";
        modeBtn.style.color = "black";
        modeBtn.style.backgroundColor = "white";   
    }else {
        //modeBtn.innerText = "Switch to light";
        modeBtn.style.backgroundColor = "black";
        modeBtn.style.color = "white";
        body.style.backgroundColor = "black";
    }

})

// const choiceBorder = document.querySelectorAll(".choice");
// choiceBorder.addEventListener("click", () => {
//     choiceBorder.style.opacity = "0.5";
// })









// let comChoice = genComputerChoice();
// console.log(comChoice);

// let num = Math.floor(Math.random()*3);
// console.log(num);