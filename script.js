// Welcome message when website loads

window.onload = function(){

    console.log("Welcome to Ali ❤️ Nazal Anniversary Website");

};



// Create floating hearts effect

function createHeart(){

    const heart = document.createElement("div");

    heart.innerHTML = "❤️";

    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.bottom = "-20px";
    heart.style.fontSize = Math.random() * 25 + 15 + "px";
    heart.style.animation = "heartMove 5s linear";

    document.body.appendChild(heart);


    setTimeout(function(){

        heart.remove();

    },5000);

}


setInterval(createHeart,800);




// Anniversary countdown

let anniversaryDate = new Date("2026-01-01 00:00:00").getTime();


function countdown(){

    let now = new Date().getTime();

    let distance = anniversaryDate - now;


    if(distance < 0){

        document.getElementById("countdown").innerHTML =
        "❤️ Happy Anniversary Ali & Nazal ❤️";

        return;

    }


    let days = Math.floor(
        distance/(1000*60*60*24)
    );


    let hours = Math.floor(
        (distance%(1000*60*60*24))/(1000*60*60)
    );


    let minutes = Math.floor(
        (distance%(1000*60*60))/(1000*60)
    );


    let seconds = Math.floor(
        (distance%(1000*60))/1000
    );


    let box=document.getElementById("countdown");


    if(box){

        box.innerHTML =
        days+" Days ❤️ "+
        hours+" Hours ❤️ "+
        minutes+" Minutes ❤️ "+
        seconds+" Seconds";

    }

}


setInterval(countdown,1000);