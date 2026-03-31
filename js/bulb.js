let btn1Element = document.querySelector(".on");
let btn2Element = document.querySelector(".off");
let img = document.querySelector("img");

btn1Element.addEventListener("click", function(){
    img.src ="./images/bulb_on.gif";
})

btn2Element.addEventListener("click", function(){
    img.src ="./images/bulb_off.gif";
})
