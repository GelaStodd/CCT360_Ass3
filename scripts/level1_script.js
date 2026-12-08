//Variables
let counter = 5; //For Countdown Message
let Countdown_Message = document.getElementById("Countdown_Message")
let Round2 = false;

let parentContainer = document.querySelector(".Instruction_Container");  //For appending buttton
let NewButton = document.createElement("button");

//Functions/Methods

//Countdown Message
myCountdown = setInterval(CountdownMessage, 1000);
function CountdownMessage() {
    counter--;;
    Countdown_Message.textContent = counter;
    
    
    if (counter == 0 && Round2 == false) {
        counter = 4; // Reset the counter
        Round2 = true;
    } 
    else if (counter == 0 && Round2 == true) {
        clearInterval(myCountdown);
    }
    else {

    }
}
//Actual Countdown functions      
setTimeout(WaitAnotherSec, 5000);
function WaitAnotherSec() {
    
    document.querySelector(".Instruction_Text").textContent = "Nevermind wait another 4 seconds...say please.";
    setTimeout(WaitAnotherSec2, 4000);
}

function WaitAnotherSec2() {
    //Open Pop-ups
    for (let i = 0; i < 10; i++) {
        randomPositionLeft = Math.floor(Math.random() * (window.innerWidth - 250));
        randomPositionTop = Math.floor(Math.random() * (window.innerHeight - 200));
        window.open("pop_up_windows/pop_up" + (i + 1) + ".html", "_blank", "width=250, height=200, left= " + randomPositionLeft + ", top= " + randomPositionTop);       
    }
    //Instructions Page
    window.open("pop_up_windows/pop_up_instructions.html", "_blank", "width=500, height=400, left= " + (window.innerWidth / 2 - 250) + ", top= " + (window.innerHeight / 2 - 200));

    //Adding Button
    NewButton.textContent = "Next Level";
    NewButton.className = "Green_Button";
    parentContainer.appendChild(NewButton);

    //Hide Other 2 messages for clarity
    Countdown_Message.style.display = "none";
    document.getElementById("Hidden_After").style.display = "none";

}
//Making button functional
NewButton.addEventListener("click", NextLevel);
function NextLevel() {
    window.location.href = "level2.html";
}

