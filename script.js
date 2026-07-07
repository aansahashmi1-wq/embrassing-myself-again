/* =====================================
   Happy Birthday Tehreem ❤️
   Script Part 3A
===================================== */

// --------- Elements ---------

const loader = document.getElementById("loader");

const enterBtn = document.getElementById("enterBtn");
const continueBtn = document.getElementById("continue");

const hero = document.getElementById("hero");
const letterSection = document.getElementById("letterSection");
const memory = document.getElementById("memory");
const fortuneSection = document.getElementById("fortuneSection");
const gameSection = document.getElementById("gameSection");
const wishSection = document.getElementById("wishSection");
const ending = document.getElementById("ending");

const typewriter = document.getElementById("typewriter");

// ---------- Loader ----------

window.addEventListener("load", () => {

    setTimeout(() => {

        loader.style.opacity = "0";

        setTimeout(() => {
            loader.style.display = "none";
        }, 1000);

    }, 2000);

});

// ---------- Typewriter Letter ----------

const letter = `Hi Tehreem ❤️

Happy Birthday, Babe.

I didn't want to send just another text message.

So I decided to make something that was only for you.

I hope this little website makes you smile.

May this year bring you peace, happiness, endless laughter, and every success you dream about.

Keep smiling.
Keep shining.
Keep being the amazing person you already are.

And remember...

You deserve beautiful things.

Happy Birthday, Wifeyy. ❤️`;

let index = 0;

function typeLetter() {

    typewriter.innerHTML = "";

    index = 0;

    function typing() {

        if (index < letter.length) {

            typewriter.innerHTML += letter.charAt(index);

            index++;

            setTimeout(typing, 35);

        }

    }

    typing();

}

// ---------- Navigation ----------

enterBtn.addEventListener("click", () => {

    hero.style.display = "none";

    letterSection.style.display = "flex";

    typeLetter();

});

continueBtn.addEventListener("click", () => {

    letterSection.style.display = "none";

    memory.style.display = "flex";

    createStars();

});

// ---------- Hidden Messages ----------

const messages = [

"You're stronger than you think ❤️",

"Keep smiling 😊",

"You deserve the world 🌎",

"Never stop dreaming ✨",

"You make people happy 🌸",

"You have a beautiful heart 💖",

"You matter more than you know 🌙",

"Your future is bright ⭐",

"Stay kind ❤️",

"You'll always be special 🌹",

"You're enough 💛",

"The best is yet to come 🌠"

];

function createStars(){

const container=document.getElementById("floatingStars");

container.innerHTML="";

for(let i=0;i<25;i++){

let star=document.createElement("div");

star.className="star";

star.innerHTML="⭐";

star.style.left=Math.random()*90+"%";

star.style.top=Math.random()*90+"%";

star.onclick=()=>{

const msg=messages[Math.floor(Math.random()*messages.length)];

alert(msg);

};

container.appendChild(star);

}

}

// ---------- Canvas Stars ----------

const canvas=document.getElementById("stars");

const ctx=canvas.getContext("2d");

function resize(){

canvas.width=window.innerWidth;
canvas.height=window.innerHeight;

}

resize();

window.addEventListener("resize",resize);

const stars=[];

for(let i=0;i<220;i++){

stars.push({

x:Math.random()*canvas.width,

y:Math.random()*canvas.height,

r:Math.random()*2,

a:Math.random()

});

}

function animateStars(){

ctx.clearRect(0,0,canvas.width,canvas.height);

stars.forEach(star=>{

ctx.beginPath();

ctx.arc(star.x,star.y,star.r,0,Math.PI*2);

ctx.fillStyle="rgba(255,255,255,"+(0.3+Math.random()*0.7)+")";

ctx.fill();

});

requestAnimationFrame(animateStars);

}

animateStars();
// ---------- Shooting Star ----------

let shootingStars = 0;

const shootingInterval = setInterval(() => {

    let x = Math.random() * canvas.width;
    let y = Math.random() * 200;

    let len = 120;
    let progress = 0;

    const shoot = setInterval(() => {

        ctx.beginPath();
        ctx.strokeStyle = "white";
        ctx.lineWidth = 2;

        ctx.moveTo(x + progress, y + progress * 0.5);
        ctx.lineTo(x + progress - len, y + progress * 0.5 - 20);

        ctx.stroke();

        progress += 15;

        if (progress > 400) {

            clearInterval(shoot);

            shootingStars++;

            // After 5 shooting stars, go to ending
            if (shootingStars >= 5) {

                clearInterval(shootingInterval);

                memory.style.display = "none";
                ending.style.display = "flex";

                window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                });

            }

        }

    }, 25);

}, 3000);
const choiceGame=document.getElementById("choiceGame");
const choiceContent=document.getElementById("choiceContent");

let opened=0;

function startChoiceGame(){

memory.style.display="none";

choiceGame.style.display="flex";

}

cakeBtn.onclick=function(){

choiceContent.innerHTML=`

<h2>🎂</h2>

<p>Click the cake!</p>

<button id="cutCake">Cut Cake 🍰</button>

`;

document.getElementById("cutCake").onclick=function(){

choiceContent.innerHTML=`

<h1>🎂</h1>

<h2>Happy Birthday Babe ❤️</h2>

`;

checkDone();

}

}

giftBtn.onclick=function(){

choiceContent.innerHTML=`

<h1>🎁</h1>

<button id="openGift">Open Gift</button>

`;

document.getElementById("openGift").onclick=function(){

choiceContent.innerHTML=`

<div class="bigGift">

❤️ I AM YOUR GIFT ❤️

</div>

`;

checkDone();

}

}

kissBtn.onclick=function(){

choiceContent.innerHTML=`

<div style="font-size:90px">

💋

</div>

<h2>Mwahhhhh 😘❤️</h2>

`;

checkDone();

}

function checkDone(){

opened++;

if(opened>=3){

finishChoices.style.display="inline-block";

}

}

finishChoices.onclick=function(){

choiceGame.style.display="none";

showEnding();

}

// ===============================
// Beautiful Ending
// ===============================

function showEnding() {

    memory.style.display = "none";

    ending.style.display = "flex";

    document.body.style.overflow = "hidden";

    const title = ending.querySelector("h1");
    const paragraph = ending.querySelector("p");

    title.innerHTML = `
        Happy Birthday
        <span>Tehreem ❤️</span>
    `;

    paragraph.innerHTML = `
        Dear Babe,<br><br>

        I know this isn't the biggest gift in the world,
        but I wanted to make something that was just for you.

        I hope your birthday is filled with genuine smiles,
        unforgettable moments, and all the happiness you deserve.

        Thank you for being the wonderful person you are.

        Never stop dreaming.
        Never stop smiling.
        Never stop being yourself.

        <br><br>

        ❤️ Happy Birthday, Wifeyy ❤️
    `;

}

const celebrateBtn = document.getElementById("celebrate");

celebrateBtn.addEventListener("click", () => {

    celebrateBtn.innerHTML = "💖 Happy Birthday Tehreem 💖";

    for(let i=0;i<250;i++){

        const e=document.createElement("div");

        const emojis=["🎉","🎈","✨","💖","🌸","🎂","🥳","❤️"];

        e.innerHTML=emojis[Math.floor(Math.random()*emojis.length)];

        e.style.position="fixed";
        e.style.left=Math.random()*100+"vw";
        e.style.top="-30px";
        e.style.fontSize=(20+Math.random()*25)+"px";
        e.style.transition="6s linear";
        e.style.pointerEvents="none";

        document.body.appendChild(e);

        setTimeout(()=>{
            e.style.top="110vh";
            e.style.transform=`rotate(${Math.random()*720}deg)`;
        },20);

        setTimeout(()=>{
            e.remove();
        },6500);

    }

    setTimeout(()=>{
        alert("❤️ Happy Birthday Tehreem ❤️\n\nThank you for opening this little surprise.\nI hope it made you smile. 😊");
    },1000);

});