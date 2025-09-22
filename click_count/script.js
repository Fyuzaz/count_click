function onClick() {
    let button = document.getElementById("btn");
    let clicks = document.getElementById("clicks");
    let count = 0;

    button.addEventListener("click", () => {
        count++;
        clicks.textContent = count;
    });
}   
onClick();