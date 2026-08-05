// Student ID Card Animation

const card = document.querySelector(".card");

card.addEventListener("mouseenter", () => {
    card.style.transform = "scale(1.05)";
    card.style.transition = "0.4s ease";
});

card.addEventListener("mouseleave", () => {
    card.style.transform = "scale(1)";
});

// Photo Blink Effect
const photo = document.querySelector(".photo img");

setInterval(() => {
    photo.style.opacity = "0.5";

    setTimeout(() => {
        photo.style.opacity = "1";
    }, 300);

}, 2500);

// Card Shadow Animation
setInterval(() => {
    card.style.boxShadow = "0 0 35px #6a5acd";

    setTimeout(() => {
        card.style.boxShadow = "0 10px 30px rgba(0,0,0,.3)";
    }, 600);

}, 3000);
// Double click to flip

const flip = document.querySelector(".flip-inner");

document.addEventListener("dblclick",()=>{

if(flip.style.transform=="rotateY(180deg)"){

flip.style.transform="rotateY(0deg)";

}else{

flip.style.transform="rotateY(180deg)";

}

});
