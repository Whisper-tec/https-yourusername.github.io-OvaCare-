// ==========================
// OvaCare JavaScript
// ==========================

// Splash Screen
window.addEventListener("load", () => {
    setTimeout(() => {
        const splash = document.getElementById("splash");

        splash.style.opacity = "0";

        splash.style.pointerEvents = "none";

        setTimeout(() => {
            splash.style.display = "none";
        }, 800);

    }, 2200);
});


// ==========================
// Mood Tracker
// ==========================

const moodButtons = document.querySelectorAll(".mood button");

moodButtons.forEach(button => {

    button.addEventListener("click", () => {

        moodButtons.forEach(btn => {

            btn.style.background = "white";

            btn.style.transform = "scale(1)";

        });

        button.style.background = "#F8BBD0";

        button.style.transform = "scale(1.2)";

        localStorage.setItem("mood", button.innerText);

        showToast("Mood Saved ❤️");

    });

});


// Load Saved Mood

const savedMood = localStorage.getItem("mood");

if(savedMood){

    moodButtons.forEach(button=>{

        if(button.innerText===savedMood){

            button.style.background="#F8BBD0";

            button.style.transform="scale(1.2)";

        }

    });

}



// ==========================
// Learn More Button
// ==========================

const learnBtn=document.getElementById("learnBtn");

learnBtn.addEventListener("click",()=>{

    document.querySelector(".info").scrollIntoView({

        behavior:"smooth"

    });

});



// ==========================
// Card Animation
// ==========================

const cards=document.querySelectorAll(".card");

cards.forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.transform="translateY(-10px)";

});

card.addEventListener("mouseleave",()=>{

card.style.transform="translateY(0px)";

});

});



// ==========================
// Toast Notification
// ==========================

function showToast(message){

let toast=document.createElement("div");

toast.innerText=message;

toast.style.position="fixed";

toast.style.bottom="30px";

toast.style.left="50%";

toast.style.transform="translateX(-50%)";

toast.style.background="#EC407A";

toast.style.color="white";

toast.style.padding="14px 25px";

toast.style.borderRadius="50px";

toast.style.boxShadow="0 10px 25px rgba(0,0,0,.2)";

toast.style.zIndex="99999";

toast.style.animation="fadeToast .3s";

document.body.appendChild(toast);

setTimeout(()=>{

toast.remove();

},2000);

}



// ==========================
// Add Toast Animation
// ==========================

const style=document.createElement("style");

style.innerHTML=`

@keyframes fadeToast{

from{

opacity:0;

transform:translate(-50%,20px);

}

to{

opacity:1;

transform:translate(-50%,0);

}

}

`;

document.head.appendChild(style);



// ==========================
// Ripple Effect
// ==========================

document.querySelectorAll("button").forEach(button=>{

button.addEventListener("click",function(e){

let ripple=document.createElement("span");

let x=e.offsetX;

let y=e.offsetY;

ripple.style.left=x+"px";

ripple.style.top=y+"px";

ripple.classList.add("ripple");

this.appendChild(ripple);

setTimeout(()=>{

ripple.remove();

},600);

});

});



// ==========================
// Ripple CSS
// ==========================

const ripple=document.createElement("style");

ripple.innerHTML=`

button{

position:relative;

overflow:hidden;

}

.ripple{

position:absolute;

width:15px;

height:15px;

background:rgba(255,255,255,.7);

border-radius:50%;

transform:scale(0);

animation:ripple .6s linear;

}

@keyframes ripple{

to{

transform:scale(20);

opacity:0;

}

}

`;

document.head.appendChild(ripple);



// ==========================
// Welcome Message
// ==========================

setTimeout(()=>{

showToast("Welcome to OvaCare 🌸");

},3000);



// ==========================
// Save Last Visit
// ==========================

const today=new Date().toLocaleDateString();

localStorage.setItem("lastVisit",today);



// ==========================
// Console Message
// ==========================

console.log("OvaCare Loaded Successfully.");