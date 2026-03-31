let h1Element = document.querySelector("h1")
let count = 0;

let interval = setInterval(() => {
    count++;
    h1Element.textContent = count;

    if (count == 100) {
        clearInterval(interval);
        h1Element.textContent = "time up"
    }
}, 500)