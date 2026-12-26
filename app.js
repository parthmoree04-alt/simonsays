let gameseq=[];
let userseq=[];
let btns=["red","orange","green","purple"]
let started=false;
let level=0;
 let h2=document.querySelector("h2");

document.addEventListener("keypress",function(){
   if(started==false){
     console.log("Game starts Now");
     started=true;    
     levelup();
    }
})
function btnflash(btn){
 btn.classList.add("flash");
 setTimeout(function(){
    btn.classList.remove("flash")
 },1000);
}
function userflash(btn){
 btn.classList.add("userflash");
 setTimeout(function(){
    btn.classList.remove("userflash")
 },1000);
}

function levelup(){
    userseq=[];
    level++;
    h2.innerText=`level ${level}`;
    let randidx=Math.floor(Math.random()*btns.length);
    let randomcolor=btns[randidx];
    let randombtn=document.querySelector(`#${randomcolor}`)
    console.log(randomcolor);
    gameseq.push(randomcolor);
    btnflash(randombtn);
}
function checkans(idx){
    
  if(userseq[idx]==gameseq[idx]){
    if(userseq.length==gameseq.length){
       setTimeout(levelup,1000) 
    }
    
  }else{
    console.log("Wrong value");
    h2.innerHTML=`Game over!<b> ${level} </b><br>Press any key to start again` 
    document.querySelector("body").style.backgroundColor = "red";
    setTimeout(function(){
     document.querySelector("body").style.backgroundColor = "white";;
    },1000)
    reset(); 

}

}
function buttonpress(){
    console.log(this);
    let btn=this;
   let  usercolor=btn.getAttribute("id");
    console.log(usercolor);
    userseq.push(usercolor);
    userflash(btn);
    let idx =userseq.length-1;
    checkans(idx);
}

let allbtns=document.querySelectorAll(".btn");
for(btn of allbtns){
 btn.addEventListener("click",buttonpress)
}
function reset(){
    level=0;
    started=false;
    gameseq=[];
    userseq=[];
}