let number = document.querySelector("h1");
let btn1 = document.querySelector(".up");
let  btn2 = document.querySelector(".down");
let countA = 0
let countB = 0
let inner = document.querySelector (".inner")

btn1.addEventListener("click", function(){

    if(countA != 300 ){
        countA = countA + 3;
        countB++;
        number.textContent = countB;
        inner.style.height = countA + "px"
        
    }
    
})



btn2.addEventListener("click", function(){

    if(countA != 0){
        countA = countA - 3;
        countB--;
        number.textContent = countB;
        inner.style.height = countA + "px"
    }
    
})


