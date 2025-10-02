const sentences = "The quick brown fox jumps over the lazy dog. Sphinx of black quartz, judge my vow. Pack my box with five dozen liquor jugs. How vexingly quick daft zebras jump!";

const sentenceElement = document.getElementById("sentence");
const inputElement = document.getElementById("input");
const startButton = document.getElementById("start-btn");
const timerElement = document.getElementById("timer");
const speedElement = document.getElementById("speed");
const accuracyElement = document.getElementById("accuracy");
const resultElement = document.getElementById("result");
const retryButton = document.getElementById("retry-btn");
let time = 30;
let timerInterval;
let startTime;

startButton.addEventListener('click', startTest);
retryButton.addEventListener('click', resetTest);

function startTest() {
    inputElement.disabled = false;
    inputElement.value = "";
    inputElement.focus();
    sentenceElement.textContent = sentences;
    startButton.disabled = true;
    time = 30;
    timerElement.textContent = "00:30";
    resultElement.style.display = "none";
    startTime = new Date().getTime();
    timerInterval = setInterval(updateTimer, 1000);
    setTimeout(endTest, 30000);
}

function updateTimer() {
    time--;
    timerElement.textContent = `00:${time < 10 ? '0' + time : time}`;
    if (time <= 0) {
        clearInterval(timerInterval);
    }
}

function endTest() {
    clearInterval(timerInterval);
    inputElement.disabled = true;
    const endTime = new Date().getTime();
    const elapsedTime = (endTime - startTime) / 1000;
    console.log(startTime)
    console.log(endTime)
    console.log(elapsedTime)
    const userInput = inputElement.value;
    calculateResults(userInput, elapsedTime);
    resultElement.style.display = "block";
}

function calculateResults(userInput, elapsedTime) {
    const words = sentences.split(" ");
    console.log(words)
    const userWords = userInput.split(" ");
    let correctWords = 0;
    let correctChars = 0;
    let totalChars = sentences.length;

    for (let i = 0; i < userWords.length; i++) {
        if (userWords[i] === words[i]) {
            correctWords++;
            correctChars += words[i].length + 1;
        } else {
            for(let j=0; j < Math.min(userWords[i].length, words[i].length); j++){
                if(userWords[i][j] === words[i][j]){
                    correctChars++;
                }
            }
        }
    }

    const speed = (correctWords / elapsedTime) * 60;
    const accuracy = (correctChars / totalChars) * 100;

    speedElement.textContent = speed.toFixed(2);
    accuracyElement.textContent = accuracy.toFixed(2);
}

function resetTest() {
    startButton.disabled = false;
    resultElement.style.display = "none";
    inputElement.disabled = true;
    inputElement.value = "";
    timerElement.textContent = "00:30";
}