let h1Element = document.querySelector ("h1")
let h2Element = document.querySelector ("h2")
let btn1 = document.querySelector (".on") 
let btn2 = document.querySelector (".off")

// function changeText(){
//     h1Element.textContent = "To Negotech"
//     h1Element.style.backgroundColor="blue"
// }

// btn.addEventListener("click", changeText)

btn1.addEventListener ("click", function (){
    h1Element.textContent = "OT-KEYS"
    h1Element.style.color="red"
    h1Element.style.backgroundColor="transparent"
    h2Element.style.color="white"
}) 

btn2.addEventListener ("click", function (){
    h1Element.textContent = "Hi OT-STRINGS"
    h1Element.style.backgroundColor="blue"
    h1Element.style.height="100px"
    h1Element.style.fontSize="50px"
    h2Element.style.color="brown"
})

    
