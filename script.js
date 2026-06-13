const quizData = [
{
question:"Which language is used for styling web pages?",
options:["HTML","CSS","Python","Java"],
answer:"CSS"
},
{
question:"Which company developed Java?",
options:["Google","IBM","Sun Microsystems","Microsoft"],
answer:"Sun Microsystems"
},
{
question:"What does CPU stand for?",
options:[
"Central Processing Unit",
"Control Processing Unit",
"Computer Processing Unit",
"Core Processing Unit"
],
answer:"Central Processing Unit"
},
{
question:"Which symbol is used for CSS ID selector?",
options:["#",".","@","&"],
answer:"#"
},
{
question:"Which tag creates a hyperlink?",
options:["<p>","<a>","<img>","<h1>"],
answer:"<a>"
}
];

let currentQuestion=0;
let score=0;
let streak=0;
let highestStreak=0;
let timeLeft=60;
let timer;
let username="";

const startScreen=document.getElementById("startScreen");
const quizScreen=document.getElementById("quizScreen");
const resultScreen=document.getElementById("resultScreen");

const question=document.getElementById("question");
const options=document.getElementById("options");
const nextBtn=document.getElementById("nextBtn");

function startQuiz(){

username=document.getElementById("username").value;

if(username===""){
alert("Enter your name");
return;
}

const difficulty=
document.getElementById("difficulty").value;

if(difficulty==="easy"){
timeLeft=90;
}
else if(difficulty==="medium"){
timeLeft=60;
}
else{
timeLeft=40;
}

quizData.sort(()=>Math.random()-0.5);

startScreen.classList.add("hidden");
quizScreen.classList.remove("hidden");

document.getElementById("playerName").innerText=username;

startTimer();

loadQuestion();
}

function startTimer(){

document.getElementById("timer").innerText=timeLeft;

timer=setInterval(()=>{

timeLeft--;

document.getElementById("timer").innerText=timeLeft;

if(timeLeft<=0){
showResult();
}

},1000);
}

function loadQuestion(){

let q=quizData[currentQuestion];

question.innerText=q.question;

options.innerHTML="";

document.getElementById("progressBar").style.width=
`${(currentQuestion/quizData.length)*100}%`;

q.options.forEach(option=>{

const btn=document.createElement("div");

btn.classList.add("option");

btn.innerText=option;

btn.onclick=()=>selectAnswer(btn,option);

options.appendChild(btn);

});

nextBtn.style.display="none";
}

function selectAnswer(btn,selected){

const correct=quizData[currentQuestion].answer;

document.querySelectorAll(".option")
.forEach(option=>{

option.style.pointerEvents="none";

if(option.innerText===correct){
option.classList.add("correct");
}

});

if(selected===correct){

score++;
streak++;

if(streak>highestStreak){
highestStreak=streak;
}

document.getElementById("score").innerText=score;
document.getElementById("streak").innerText=streak;

}
else{

streak=0;

document.getElementById("streak").innerText=0;

btn.classList.add("wrong");
}

nextBtn.style.display="block";
}

nextBtn.addEventListener("click",()=>{

currentQuestion++;

if(currentQuestion<quizData.length){
loadQuestion();
}
else{
showResult();
}

});

function showResult(){

clearInterval(timer);

quizScreen.classList.add("hidden");

resultScreen.classList.remove("hidden");

let percentage=
(score/quizData.length)*100;

let badge="";
let performance="";

if(percentage===100){
badge="🏆 Quiz Champion";
performance="🌟 Perfect Score!";
}
else if(percentage>=80){
badge="🥇 Gold Performer";
performance="🚀 Excellent Work!";
}
else if(percentage>=60){
badge="🥈 Silver Performer";
performance="👍 Great Job!";
}
else{
badge="🥉 Keep Practicing";
performance="📚 Practice More!";
}

document.getElementById("resultName").innerText=
`👤 ${username}`;

document.getElementById("finalScore").innerText=
`⭐ Score : ${score}/${quizData.length}`;

document.getElementById("timeTaken").innerText=
`⏱ Time Used : ${60-timeLeft} sec`;

document.getElementById("highestStreak").innerText=
`🔥 Highest Streak : ${highestStreak}`;

document.getElementById("performance").innerText=
performance;

document.getElementById("badge").innerText=
badge;
}