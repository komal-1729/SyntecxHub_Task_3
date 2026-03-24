const questions = [
    {q:"HTML stands for?", o:["Hyper Text Markup Language","None","High Text"], a:0, d:"easy"},
    {q:"CSS is used for?", o:["Logic","Styling","DB"], a:1, d:"easy"},
    {q:"Which HTML tag is used to define a paragraph?", o:["<p>","<div>","<span>"], a:0, d:"easy"},
    {q:"Which is backend?", o:["Node.js","HTML","CSS"], a:0, d:"medium"},
    {q:"React is?", o:["Library","Language","DB"], a:0, d:"medium"},
    {q:"Which is DB?", o:["MongoDB","CSS","HTML"], a:0, d:"medium"},
    {q:"Which tag for JS?", o:["script","js","code"], a:0, d:"easy"},
    {q:"Which is NOT language?", o:["HTML","Python","Java"], a:0, d:"hard"},
    {q:"CSS property?", o:["color","bg","font"], a:0, d:"easy"},
    {q:"JS runs in?", o:["Browser","Server","Both"], a:2, d:"hard"}
];

questions.sort(()=>Math.random()-0.5);

let i=0, score=0, selected=null, timer, time=10;

const qEl=document.getElementById("question");
const optEl=document.getElementById("options");
const nextBtn=document.getElementById("nextBtn");
const timerEl=document.getElementById("timer");
const progress=document.getElementById("progress");

function loadQ(){
    resetTimer();
    time=10;
    startTimer();

    selected=null;

    let q=questions[i];
    qEl.textContent=q.q;

    document.getElementById("qCount").textContent=`${i+1}/10`;

    let diff=document.getElementById("difficulty");
    diff.textContent=q.d.toUpperCase();
    diff.className=q.d;

    optEl.innerHTML="";
    q.o.forEach((opt,index)=>{
        let div=document.createElement("div");
        div.className="option";
        div.textContent=opt;

        div.onclick=()=>select(div,index);

        optEl.appendChild(div);
    });

    updateProgress();
}

function select(el,index){
    if(selected!==null) return;

    selected=index;
    clearInterval(timer);

    let correct=questions[i].a;
    let all=document.querySelectorAll(".option");

    all.forEach((opt,idx)=>{
        if(idx===correct) opt.classList.add("correct");
        if(idx===index && idx!==correct) opt.classList.add("wrong");
    });

    if(index===correct){
        score++;
        correctSound.play();
    } else {
        wrongSound.play();
    }
}

nextBtn.onclick=()=>{
    if(selected===null){
        alert("Select an option!");
        return;
    }

    i++;
    if(i<questions.length) loadQ();
    else showResult();
};

function showResult(){
    document.getElementById("quizBox").classList.add("hide");
    document.getElementById("resultBox").classList.remove("hide");

    document.getElementById("scoreText").textContent=`Score: ${score}/10`;

    let msg=score===10?"🔥 Perfect":
            score>=7?"👏 Great":
            score>=4?"👍 Good":"💪 Practice more";

    document.getElementById("performance").textContent=msg;

    let high=localStorage.getItem("highScore")||0;
    if(score>high){
        localStorage.setItem("highScore",score);
        high=score;
    }

    document.getElementById("highScore").textContent=`High Score: ${high}`;
}

function restartQuiz(){
    i=0; score=0;
    questions.sort(()=>Math.random()-0.5);

    document.getElementById("quizBox").classList.remove("hide");
    document.getElementById("resultBox").classList.add("hide");

    loadQ();
}

function startTimer(){
    timerEl.textContent=time+"s";

    timer=setInterval(()=>{
        time--;
        timerEl.textContent=time+"s";

        if(time<=0){
            clearInterval(timer);
            nextBtn.click();
        }
    },1000);
}

function resetTimer(){
    clearInterval(timer);
}

function updateProgress(){
    progress.style.width=((i+1)/10)*100+"%";
}

const toggle = document.getElementById("themeToggle");

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    toggle.checked = true;
}

toggle.addEventListener("change", () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
});


if(localStorage.getItem("theme")==="dark"){
    document.body.classList.add("dark");
}

loadQ();

const box = document.getElementById("quizBox");
box.style.opacity = 0;
box.style.transform = "translateX(50px)";

setTimeout(() => {
    box.style.opacity = 1;
    box.style.transform = "translateX(0)";
}, 150);