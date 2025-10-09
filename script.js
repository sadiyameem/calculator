const screenDisplay = document.querySelector('.screen');
const buttons = document.querySelectorAll('button');
const clickSound = new Audio('click.mp3');

let calculation = []
let accumulativeCalculation

// function for when you click the buttons
function calculate(button) {
    const value = button.textContent
    if (value === "CLEAR") {
        calculation = []
        screenDisplay.textContent = ''
    } else if (value === '=') {
        console.log(accumulativeCalculation)
        screenDisplay.textContent = eval(accumulativeCalculation)
    } else {
    calculation.push(value)
    accumulativeCalculation = calculation.join('')
    screenDisplay.textContent = accumulativeCalculation
    }

}
buttons.forEach(button => button.addEventListener('click', () => calculate(button)));

// sound on buttons
buttons.forEach(button => {
    button.addEventListener("click", () => {
        clickSound.currentTime = 0;
        clickSound.play();
    });
});