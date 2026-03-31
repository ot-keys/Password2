let btn1Element = document.querySelector (".red");
let btn2Element = document.querySelector (".green");
let btn3Element = document.querySelector (".blue");
let btn4Element = document.querySelector (".yellow");
let btn5Element = document.querySelector (".pink")
let div = document.querySelector("div")

btn1Element.addEventListener("click", function(){
    div.style.backgroundColor = "red";
})

btn2Element.addEventListener("click", function(){
    div.style.backgroundColor = "green";
})

btn3Element.addEventListener("click", function(){
    div.style.backgroundColor = "blue";
})

btn4Element.addEventListener("click", function(){
    div.style.backgroundColor = "yellow";
})

btn5Element.addEventListener("click", function(){
    div.style.backgroundColor = "Pink";
})

