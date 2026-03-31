let result = document.getElementById("result")
let amount = document.getElementById("amount")
let currency = document.getElementById("currency")
let calBtn = document.getElementById("cal-btn")


calBtn.addEventListener("click", function (){
    if(currency.value == "usd") {
        result.textContent = amount.value * 500;
    }
    else if (currency.value == "cad") {
        result.textContent = amount.value * 600;
    }
    else if (currency.value == "eur") {
        result.textContent = amount.value * 700;
    }
    else if (currency.value == "gpd") {
        result.textContent = amount.value * 800;
    }
    else if (currency.value == "") {
        result.textContent = "select currency";
    }
    else {
        result.textContent ="input number";
    }
})