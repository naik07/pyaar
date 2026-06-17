function yes(){

document.getElementById("answer")
.innerHTML=
"❤️ Best Day Of My Life ❤️";
}

const noBtn=
document.getElementById("noBtn");

noBtn.addEventListener("mouseover",()=>{

noBtn.style.position="absolute";

noBtn.style.left=
Math.random()*90+"%";

noBtn.style.top=
Math.random()*90+"%";
});