let gameseq=[];
let userseq=[];

let btns = ["yellow","green","purple","red"];

let btn = document.querySelectorAll(".btn")
let started = false ;
let level = 0;
let highScore = 0;
let h2 = document.querySelector("h2")

document.addEventListener("keypress",function(){
    if(started == false){
        console.log("game started");
        started = true;
        levelup();
    }
})
function btnFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash")
    },200)
}
function userFlash(btn){
    btn.classList.add("user-flash");
    setTimeout(function(){
        btn.classList.remove("user-flash")
    },200)
}


function levelup(){
    userseq=[];
    level++;
    h2.innerText = `Your level is ${level}`;
    let randIdx = Math.floor(Math.random()*4);
    let randColor = btns[randIdx];
    let randbtn = document.querySelector(`.${randColor}`)
    gameseq.push(randColor);
    console.log(gameseq);
    btnFlash(randbtn);
}
function checkAns(index){
    console.log("curr lvl", level)
    if(userseq[index]===gameseq[index]) {
        if(userseq.length==gameseq.length){
            setTimeout(function(){
        if (started) {   
            levelup();}
        },1000);
}

    }
    else{
        h2.innerText = `Game Over!! Your Score was : ${level} 
        Press any key to start again`;
        reset();
    }
}

function btnPress() {
    let btn = this;
    let getId = btn.getAttribute("id");
    userseq.push(getId);
    userFlash(btn);
    console.log(userseq)
    checkAns(userseq.length-1);
}

let allBtns = document.querySelectorAll(".btn");
for(button of allBtns){
    button.addEventListener("click",btnPress); 
}

function reset(){
    if(level > highScore){
        highScore = level;
        document.querySelector("#high-score").innerText = `High Score: ${highScore}`;
    }
    started = false;
    gameseq=[];
    userseq=[];
    level = 0;
}

