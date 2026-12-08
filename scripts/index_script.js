// Variables
let counter = 0;     //Counter var to make sure user doesn't skip steps.
let Green_Button = document.querySelector(".Green_Button");
let Instruction_Container = document.querySelector(".Instruction_Container");
let Body = document.querySelector("body");

//Event Listeners
Green_Button.addEventListener("click", FigureOutWhich);
Instruction_Container.addEventListener("click", FakeStart2);
Body.addEventListener("click", FakeStart3);


//Functions
function FigureOutWhich(event) {     //Decides whether it's button click 1 or click 2
    if (counter == 0) {
        FakeStart1(event);
    } 
    else if (counter == 3) {     
        FakeStart4(event);
    }
}

function FakeStart1(event) {
    event.stopPropagation(); 
    if (counter == 0) {
        counter++;
        Green_Button.textContent = "Hehe I lied, click the white square";
    }
}

function FakeStart2(event) {
    event.stopPropagation();
    if (counter == 1 && event.target.id !== "Green_Button") {         //Excludes it from working when you click the button only
        counter++;
        Green_Button.textContent = "Actually, click the gray part to the left of the white square.";
    }
   
}

function FakeStart3(event) {
    event.stopPropagation();
    if (counter == 2) {
        counter++;
        Green_Button.textContent = "Hehe nevermind, click here";
    }
}

function FakeStart4(event) {
    event.stopPropagation();
    window.location.href = "level1.html";
}
