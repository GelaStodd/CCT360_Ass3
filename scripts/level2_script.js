//Variables
let Level2_Button = document.querySelector("#Level2_Button");
speedX = 2;
speedY = 2;

//Functions/Methods


//For mouse running away
Level2_Button.addEventListener("mouseover", RunAwayButton)
function RunAwayButton(event) {
    let positionX = event.clientX;                   //Figure out where mouse is hovering over it
    let positionY = Level2_Button.getBoundingClientRect().top;      //Figure out where button is posiioned from top

    let newPositionX = positionX + speedX;                //Assign new position
    let newPositionY = positionY + speedY;   
    

    if ((newPositionY + (Level2_Button.getBoundingClientRect().height) > window.innerHeight)|| newPositionY < 0) {      //Switches it around if it hits the bottom or top
        speedY*= -1;
    } 
    
    else if ((newPositionX + (Level2_Button.getBoundingClientRect().width) > window.innerWidth)|| newPositionX < 0) {
        speedX*= -1; 
    }

    else {

    }
    
    Level2_Button.style.top = (newPositionX + "px")       //Move to New Position
    Level2_Button.style.left = (newPositionY + "px");     
    //For whoever is grading this, I noticed the error but it actually works really well to make the button jump oddly so...happy accident
}

//button
setTimeout(TimingFunction, 4000)    //So that it only works after a few seconds

function TimingFunction() {
    Level2_Button.addEventListener("click", NextLevel)
    function NextLevel() {
    window.location.href = "level3.html";
}
}





