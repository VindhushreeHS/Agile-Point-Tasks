var hourEl = document.querySelector(".hour");
var minEl = document.querySelector(".min");
var secEl = document.querySelector(".sec");

var startBtn = document.querySelector(".start");
var pauseBtn = document.querySelector(".pause");
var resetBtn = document.querySelector(".reset");

var totalSeconds = 0;

var hours = 0;
var mins = 2;
var secs = 3;

totalSeconds = hours * 3600 + mins * 60 + secs;

function updateDisplay(){
    var h = Math.floor(totalSeconds / 3600);
    var m = Math.floor((totalSeconds % 3600) / 60);
    var s = totalSeconds % 60;

    hourEl.textContent = h < 10 ? '0' + h : h;
    minEl.textContent = m < 10 ? '0' + m : m;
    secEl.textContent = s < 10 ? '0' + s : s;
}

var timer = 0;

function startTimer() {
    clearInterval(timer);

    timer = setInterval(function () {
        if (totalSeconds > 0) {
            totalSeconds--;
            updateDisplay();
        } else {
            clearInterval(timer);
            alert("Time's up!");
        }
    }, 1000);
}

function pauseTimer() {
    clearInterval(timer);
}

function resetTimer() {
    clearInterval(timer);

    totalSeconds = hours * 3600 + mins * 60 + secs;
    updateDisplay();
}

startBtn.addEventListener("click", startTimer);
pauseBtn.addEventListener("click", pauseTimer);
resetBtn.addEventListener("click", resetTimer);