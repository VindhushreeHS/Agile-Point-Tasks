const hour = document.querySelector(".hour");
const min = document.querySelector(".min");
const sec = document.querySelector(".sec");
const start = document.querySelector(".start");
const stop = document.querySelector(".stop");

let intervalID = null;

function updateTime() {
    const date = new Date();

    let h = date.getHours();
    let m = date.getMinutes();
    let s = date.getSeconds();

    h = h < 10 ? "0" + h : h;
    m = m < 10 ? "0" + m : m;
    s = s < 10 ? "0" + s : s;

    hour.textContent = h;
    min.textContent = m;
    sec.textContent = s;
}

start.addEventListener("click", () => {
    if (intervalID !== null) return;

    updateTime();

    intervalID = setInterval(updateTime, 1000);
});

stop.addEventListener("click", () => {
    clearInterval(intervalID);
    intervalID = null;
});