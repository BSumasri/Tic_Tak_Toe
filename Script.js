let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#reset-btn");
let newGameBtn=document.querySelector("#new-btn");
let msgContainer =document.querySelector(".msg-container");
let msg= document.querySelector(".msg");
let turn0 = true; // playerX, playerO

const winpatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6], // FIXED: Added missing comma
    [3, 4, 5],
    [6, 7, 8],
];

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (turn0) { // playerO
            box.innerText = "O";
            turn0 = false;
        } else { // playerX
            box.innerText = "X";
            turn0 = true;
        }
        box.disabled = true;
        checkwinner();
    });
});
const disableboxes =() => {
     for ( let  box of boxes){
        box.disabled = true;
     }
}
const enableboxes =() => {
     for ( let  box of boxes){
        box.disabled = false;
        box.innerText="";
     }
}


const showWinner=(winner) => {
     msg.innerText="Congratulations, Winner is "+ winner;
     msgContainer.classList.remove("hide");
     disableboxes();
}

const checkwinner = () => {
    for (let pattern of winpatterns) {
        let pos1val = boxes[pattern[0]].innerText;
        let pos2val = boxes[pattern[1]].innerText;
        let pos3val = boxes[pattern[2]].innerText; // FIXED: Typo 'innerTeSxt' changed to 'innerText'

        if (pos1val != "" && pos2val != "" && pos3val != "") {
            // FIXED: Chained comparison '===' changed to explicit comparison '&&'
            if (pos1val === pos2val && pos2val === pos3val) {
                console.log("Winner",pos1val);
                // NOTE: Game stoppage logic (disabling boxes) is still missing here
                showWinner(pos1val);
            }
        }
    }
}
const resetGame = () => {
     turn0 =true;
     enableboxes();
     msgContainer.classList.add("hide");
     }
newGameBtn.addEventListener("click",resetGame);
resetbtn.addEventListener("click",resetGame);
