const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
});

document.getElementById("welcomeBtn")
.addEventListener("click", () => {

document.getElementById("message")
.innerHTML = "👋Hello guy's Welcome to my portfolio website!";

});

const text = "Frontend Developer";
let i = 0;

function typingEffect(){

if(i < text.length){

document.getElementById("typing")
.innerHTML += text.charAt(i);

i++;

setTimeout(typingEffect,100);

}

}

typingEffect();

function contactMe(){

alert("Thank you for visiting my portfolio!");

}