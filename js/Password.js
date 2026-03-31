let display = document.querySelector(".disp");
let buttons = document.querySelectorAll(".buttons button");
let errorMsg = document.querySelector("p");
let password = "123456";

buttons.forEach(button => {
    button.addEventListener("click", () => {
        
        let value = button.textContent;

        if (value === "⌫") {
            display.value = display.value.slice(0, -1);
        }

        else if (value === "✔") {
            if (display.value == password) {
                alert("Welcome");
            } else {
                errorMsg.textContent = "Wrong Password";
                display.value = "";
            }
        }

        else {
            display.value += value;

            if (display.value.length == "6") {
                if (display.value == password) {
                    errorMsg.textContent = "Correct Password";
                    window.location.href = "./index.html";
                } else {
                    errorMsg.textContent = "Wrong Password";

                    setTimeout (function() {
                        display.value = "";
                        errorMsg.textContent = "Input Password";
                    }, 2000)
                }
            } 
        }

    });
});