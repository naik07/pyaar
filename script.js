const targetDate = new Date("February 14, 2027 00:00:00");

setInterval(() => {

const now = new Date();

const difference = targetDate - now;

const days = Math.floor(difference/(1000*60*60*24));

const hour =
new Date().getHours();

if(hour>=18 || hour<=6){

document.body.classList.add("dark");
}

const hours = Math.floor(
(difference%(1000*60*60*24))/(1000*60*60)
);

const minutes = Math.floor(
(difference%(1000*60*60))/(1000*60)
);

const seconds = Math.floor(
(difference%(1000*60))/1000
);

document.getElementById("days").innerText = days;
document.getElementById("hours").innerText = hours;
document.getElementById("minutes").innerText = minutes;
document.getElementById("seconds").innerText = seconds;

},1000);

function calculateLove(){

let love=Math.floor(Math.random()*31)+70;

document.getElementById("result").innerHTML=
"❤️ Love Score : "+love+"%";
}

function daysTogether(){

const start =
new Date(document.getElementById("anniversaryDate").value);

const today=new Date();

const diff=today-start;

const days=Math.floor(diff/(1000*60*60*24));

document.getElementById("daysResult").innerHTML=
"❤️ Together for "+days+" Days";
if(difference<=0){

document.body.innerHTML +=
"<h1>❤️ Forever Together ❤️</h1>";

const fireworks =
new Fireworks.default(document.body);

fireworks.start();
}

}

function showLetter(){
document.getElementById("letterPopup").style.display="block";
}

function closeLetter(){
document.getElementById("letterPopup").style.display="none";
}

function sendRose(){
document.getElementById("roseMessage").innerHTML =
"🌹 Rose Delivered With Love ❤️";
}

function toggleMusic(){

const music = document.getElementById("bgMusic");

if(music.paused){
music.play();
}else{
music.pause();
}
}

function unlockLetter(){

const today=
new Date().toISOString().slice(5,10);

if(today==="02-14"){

document.getElementById("secret").innerHTML=
"❤️ Happy Valentine's Day My Love ❤️";

}else{

document.getElementById("secret").innerHTML=
"🔒 Unlocks on Valentine's Day";
}
}

document.getElementById("themeBtn").onclick = () =>{
document.body.classList.toggle("dark");

for(let i=0;i<100;i++){

let heart=document.createElement("div");

heart.innerHTML="❤️";

heart.classList.add("heart");

heart.style.left=Math.random()*100+"%";

heart.style.animationDuration=
(Math.random()*5+5)+"s";

document.body.appendChild(heart);
}
document
.getElementById("upload")
.addEventListener("change",function(e){

let gallery=
document.getElementById("gallery");

gallery.innerHTML="";

Array.from(e.target.files).forEach(file=>{

let img=document.createElement("img");

img.src=URL.createObjectURL(file);

gallery.appendChild(img);

});
});
};