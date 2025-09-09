let userScore = 0;  /*user ka score track krne keliye*/
let compScore = 0;  /* Conmp ka score trsck krne keliye*/


const choices = document.querySelectorAll(".choice");  /*access kiya hmne sb choices ko*/
const msg = document.querySelector("#msg");
const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");


//creating random choice for rock, paper,cieser //CompCHOISE
const genCompChoice = () => {
    const options = ["rock","paper","scissors"];  //array ka random index humne generate kiya using random math fun      
    const randIdx = Math.floor(Math.random() * 3);   /* math,random fun ka use krke hum koi bhi valur from 0-2 tk laaskte hai */
    return options[randIdx];
};

const drawGame = () => {
    // console.log("game was Draw");  //game draw hua toh uskeliye ek fun 
    msg.innerText = "Game was Draw. Play agaiin!";
    msg.style.backgroundColor = "#32012F";
}

const showWinner = (userWin , userChoice , compChoice) => {     // winner show krne kliyw fun
    if(userWin){
        // console.log("You Win");
        userScore++;     // uper hmne pehele hi variable me usee initialize kiya hai
        userScorePara.innerText = userScore;
        msg.innerText = `You Win!  your ${userChoice} beats ${compChoice}`; //hum show karaye ki kisne kisko beat karaaya useChoice and compChoice ko pass karvake fun call ke aur showWinner ke parameter me 
        msg.style.backgroundColor = "green"; 
    }else{
        // console.log("You loss");
        userScore++;      //uper hmne peheel hi cipScore variable likhi h usme initialize kiya hai
        compScorePara.innerText = compScore;   
        msg.innerText = `You lose! ${userChoice} beats your ${compChoice}`; 
        msg.style.backgroundColor = "red";  
    }
};

/*Implementing game logic and user vs computer choices*/
const playGame = (userChoice) =>{
    console.log("user Choice = " ,userChoice);
    const compChoice = genCompChoice();
    console.log("comp Choice = " ,compChoice); //hum tph click rhe h apne mtln userchoice but com apni random choice derha hai*/
    
    if(userChoice === compChoice){    //implementing conditions for user-computer game interaction    
        //draw condition
        drawGame();
    }else{
        let userWin = true;          
        if(userChoice ==="rock"){
            //scieser,paper comp ne choose kiya rhega
             userWin = compChoice ==="paper" ? false : true;   /* comp ne paper choose kiya toh user loose hoga toh userWin ko false set kiya nhi toh (:) user jitega*/     
        }else if(userChoice === "paper"){
            // rock ya scissoer choose krega comp paper toh nhi kr skta kyumki phir cin draw hogi*/
            userWin = compChoice === "scissors" ? false : true;
        }else if(userChoice === "scissors"){
            // comp rock ya paper choose krega agr scissore choose kiya toh con draw hojayegi*/
             userChoice = compChoice === "rock" ? false : true;
        }
        showWinner(userWin , userChoice , compChoice);
    }
};
//Accessing and tracking choices and click events
choices.forEach((choice) => {
    choice.addEventListener("click", () =>{          /*har ek choice pe event listener add kiya 3 div h toh alg alg add krne se acha for each loop se tino ko kr diya*/
        const userChoice = choice.getAttribute("id");   /*hmne konse choice pe click kiye voh store kiya tha id deke us choice ka nam toh us attribute ko access kiya*/
        console.log("choice was clicked", userChoice );
        playGame(userChoice);
    });   
});
    
    
