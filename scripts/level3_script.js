//Variables
let Circle_Canvas = document.querySelector("#Circle_Canvas");
let ctx = Circle_Canvas.getContext("2d");

let Bell_Sound = document.getElementById("Bell_Sound");

let parentContainer = document.querySelector("#Level3_Body");  //For appending buttton
let NewButton = document.createElement("button");


//Functions and Methods 
function CircleSetup(x, y, radius) {
  ctx.fillStyle = "rgb(255, 30, 0)";
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
}

function DrawCircles(){           //Set up the space
    Circle_Canvas.width = window.innerWidth;      //sets up the canvas's huge size
    Circle_Canvas.height = window.innerHeight;  

    for (let i = 0; i < 15; i++) {                      //Drawing all the actual circles
        let x = Math.random() * Circle_Canvas.width;        
        let y = Math.random() * Circle_Canvas.height;
        let radius = 20 + Math.random() * 30;

        CircleSetup(x, y, radius);
  }

    //Adding "Secret" Button
    NewButton.textContent = "";
    NewButton.id = "Circle_Button";

    //choose the position: 
    let PositionX = Math.random() * Circle_Canvas.width;
    let PositionY = Math.random() * Circle_Canvas.height;
    let CancelingLimitsPositionX = Math.min(Math.max(0, PositionX), Circle_Canvas.width - NewButton.offsetWidth);
    let CancelingLimitsPositionY = Math.min(Math.max(0, PositionY), Circle_Canvas.height - NewButton.offsetHeight);
    NewButton.style.top = CancelingLimitsPositionY + "px";
    NewButton.style.left = CancelingLimitsPositionX + "px";
    parentContainer.appendChild(NewButton);

    Bell_Sound.volume = 0.2 //Set up initial volume for Bell

}

DrawCircles();

//When click anywhere not button, make audio sound and increase volume

Circle_Canvas.addEventListener("click", AudioTorture)
function AudioTorture(event){
    if ((event.target.id !== "Circle_Button") && (Bell_Sound.volume < 1)) {
        Bell_Sound.play();
        Bell_Sound.volume = Bell_Sound.volume + .1;
        Bell_Sound.playbackRate = 1.5;   //Speed it up a bit
        Bell_Sound.currentTime = .3;     //Start it when the bell sound actually starts
    }
}


//Button enabled
NewButton.addEventListener("click", SuccessPage)

function SuccessPage(){
    window.location.href = "success.html";
}

//Button