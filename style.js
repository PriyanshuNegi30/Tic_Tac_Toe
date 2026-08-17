let box = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset");
let msg = document.querySelector("#winmsg");
let isZero = true;
let end = false;

resetBtn.onclick = ()=>{

    for(let boxes of box){
        boxes.innerText = "";
    }

    msg.style.display = "none";
    isZero = true;
    end = false;
}

const winner = [ 
    [0,1,2], 
    [3,4,5], 
    [6,7,8], 
    [0,3,6], 
    [1,4,7], 
    [2,5,8], 
    [0,4,8], 
    [2,4,6],
];

const checkwinner = ()=>{

    for(let pattern of winner){
        let pos1val = box[pattern[0]].innerText;
        let pos2val = box[pattern[1]].innerText;
        let pos3val = box[pattern[2]].innerText;

        if(pos1val !== "" && pos2val !== "" && pos3val !== ""){

            if(pos1val === pos2val && pos2val === pos3val){
                msg.innerText = `Winner is ${pos1val}`;
                msg.style.display = "inline";
                end = true;
                return;
            }

        }
    }

    let isDraw = true;

    for(let choice of box){

        if(choice.innerText === ""){
            isDraw = false;
        }
    }

    if(isDraw){
        
        msg.innerText = `DRAW`;
        msg.style.display = "inline";
        end =true;
        return;
        
    }
}

box.forEach( (choice)=>{

    choice.addEventListener("click", ()=> {

        if(choice.innerText === "" && end === false){

            if(isZero){
                choice.innerText ="O";
                isZero = false;
            }else{
                choice.innerText = "X"
                isZero = true;
            }

            checkwinner();
        }

    });
});