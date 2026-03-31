let countA = 0;
let countB = 0;
let intervalId = null;

let innerDiv = document.querySelector(".inner");
let h1Element = document.querySelector("h1");
let incButton = document.querySelector(".inc-btn");
let decButton = document.querySelector(".dec-btn");

function startIncrease() {
    if (intervalId) {
        return; // If an interval is already running, don't start another one
    }

    intervalId = setInterval(() => {
        if (countA != 300) {
            countA = countA + 3;
            countB++;
            innerDiv.style.height = countA + "px";
            h1Element.textContent = countB;
        }
    }, 50);
}

function startDecrease() {
    if (intervalId) return; // If an interval is already running, don't start another one

    intervalId = setInterval(() => {
        if (countA != 0) {
            countA = countA - 3;
            countB--;
            innerDiv.style.height = countA + "px";
            h1Element.textContent = countB;
        }
    }, 50);
}

function stopIncrease() {
    clearInterval(intervalId);
    intervalId = null;
}

// Increase Mouse events
incButton.addEventListener("mousedown", startIncrease);
incButton.addEventListener("mouseup", stopIncrease);
incButton.addEventListener("mouseleave", stopIncrease);

// Decrease Mouse events
decButton.addEventListener("mousedown", startDecrease);
decButton.addEventListener("mouseup", stopIncrease);
decButton.addEventListener("mouseleave", stopIncrease);

// Touch events
button.addEventListener("touchstart", (e) => {
    e.preventDefault(); // prevents ghost clicks
    startIncrease();
});

button.addEventListener("touchend", stopIncrease);
button.addEventListener("touchcancel", stopIncrease);