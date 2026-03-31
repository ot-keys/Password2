let number = document.querySelector(".numb");
let btn1 = document.querySelector(".up");
let  btn2 = document.querySelector(".down");
let count = 0

btn1.addEventListener("click", function(){

    if(count != 10){
        count =count +1;
        number.textContent = count;

    }
    
})

btn2.addEventListener("click", function(){

    if(count != 0){
        count =count -1;
        number.textContent = count;

    }
    
})