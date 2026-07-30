// =========================// ELEMENTS
// =========================

const pages = document.querySelectorAll(".page");

const openBtn = document.getElementById("openBtn");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const continueBtn = document.getElementById("continueBtn");
const nextBtn = document.getElementById("nextBtn");
const exitBtn = document.getElementById("exitBtn");

const funText = document.getElementById("funText");
const letterBox = document.getElementById("letterBox");

// =========================
// PAGE CHANGE
// =========================

function showPage(id){

    pages.forEach(page=>{
        page.classList.remove("active");
    });

    document.getElementById(id).classList.add("active");

}

// =========================
// PAGE 1
// =========================

openBtn.addEventListener("click",()=>{

    showPage("page2");

});

// =========================
// YES BUTTON
// =========================

let scale = 1;

const funny = [

"Huhhh 🥱",

"kaddu bhi hath ni ayega mera 😗",

"bhkkk 😆",

"moye moye 😂",

"itna gnda try...chi chii 🤮",

"Again? 🤭"

];

yesBtn.addEventListener("mouseenter",()=>{

    const area=document.querySelector(".choice-area");

    const x=Math.random()*(area.clientWidth-110);

    const y=Math.random()*(area.clientHeight-60);

    yesBtn.style.left=x+"px";

    yesBtn.style.top=y+"px";

    scale-=0.12;

    if(scale<=0.25){

        yesBtn.style.display="none";

        funText.innerHTML="😂 Now only NO is left.";

        return;

    }

    yesBtn.style.transform=`scale(${scale})`;

    funText.innerHTML=

    funny[Math.floor(Math.random()*funny.length)];

});

// =========================
// NO BUTTON
// =========================

noBtn.addEventListener("click",()=>{

    showPage("page3");

});

// =========================
// NEXT
// =========================

continueBtn.addEventListener("click",()=>{

    showPage("page4");

});

nextBtn.addEventListener("click",()=>{

    showPage("page5");

});

exitBtn.addEventListener("click",()=>{

    document.body.innerHTML=`

    <div style="height:100vh;
    display:flex;
    justify-content:center;
    align-items:center;
    flex-direction:column;
    background:#090909;
    color:white;
    font-family:Poppins;">

    <h1 style="color:#ff69b4;font-size:55px;">
    Thank You ❤️
    </h1>

    <p style="margin-top:15px;">
    Made with Love 💖
    </p>

    </div>

    `;

});
// =========================
// FLOATING HEARTS
// =========================

const floating = document.getElementById("floating-hearts");

function createHeart(){

    const heart = document.createElement("div");

    heart.className = "bg-heart";

    heart.innerHTML = Math.random() > 0.5 ? "❤" : "💗";

    heart.style.left = Math.random()*100 + "vw";

    heart.style.fontSize = (12 + Math.random()*18) + "px";

    heart.style.animationDuration = (6 + Math.random()*5) + "s";

    heart.style.opacity = Math.random();

    floating.appendChild(heart);

    setTimeout(()=>{
        heart.remove();
    },11000);

}

setInterval(createHeart,350);

// =========================
// LOVE LETTER
// =========================

letterBox.innerHTML = `

To The Love Of My Life ❤️

<br><br>

I don't know if words will ever be enough to express how much you truly mean to me, but today I just want you to know that I really love you... 🫶🏻

<br><br>

I love you more than I could ever put into words..... Every single day, my love for you grows stronger. I never thought it was possible to love someone more than I did yesterday, but somehow, every new day proves me wrong. My heart keeps finding new reasons to love you even more again and again....

<br><br>

You are one of the most important people in my life.... You are one of the most precious parts of my life.... My heart feels at peace when I'm with you, and you make my world brighter just by being in it.... 🫠💗

<br><br>

I hope you never doubt how special you are to me...... and you'll always have a very special place in my heart.... 🙃💕

<br><br>

No matter what life brings, my feelings for you will never change. I'll keep loving you with the same heart—only a little more with each passing day...

<br><br>

You are my favorite person... my biggest happiness, and a part of my heart that I never want to lose.... 🫂🫶🏻

<br><br>

I love you endlessly sweetheart, today, tomorrow, and always... ❤️

`;

// =========================
// SMALL HEART BURST
// =========================

noBtn.addEventListener("click",()=>{

    for(let i=0;i<18;i++){

        const h=document.createElement("div");

        h.innerHTML="💖";

        h.style.position="fixed";
        h.style.left=(45+Math.random()*10)+"vw";
        h.style.top=(45+Math.random()*10)+"vh";
        h.style.fontSize=(15+Math.random()*20)+"px";
        h.style.pointerEvents="none";
        h.style.transition="1.5s";

        document.body.appendChild(h);

        setTimeout(()=>{

            h.style.transform=`translate(${(Math.random()-0.5)*350}px,${(Math.random()-0.5)*350}px) scale(0)`;

            h.style.opacity="0";

        },50);

        setTimeout(()=>{

            h.remove();

        },1600);

    }

});