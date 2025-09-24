// Function to roll a dice with a given number of sides
function rollDice(sides) {
    return Math.floor(Math.random() * sides) + 1;
}
// The options for different dice
const d6Result = rollDice(6);
console.log("Rolled a D6: " + d6Result);
const d10Result = rollDice(10);
console.log("Rolled a D10: " + d10Result);
const d20Result = rollDice(20);
console.log("Rolled a D20: " + d20Result);

const diceSelect = document.getElementById("diceSelect");
const rollButton = document.getElementById("rollButton");
const resultDisplay = document.getElementById("result");

// Cursor change on hover of button
rollButton.addEventListener('mouseover', function() {
    rollButton.style.cursor = 'pointer';
});

// Event listener for roll button
rollButton.addEventListener("click", () => {
    const sides = parseInt(diceSelect.value);
    const rollResult = rollDice(sides);
    
    // Displays the result of the dice roll
    resultDisplay.innerHTML = 'You rolled a <strong>' + rollResult + '</strong>!';
});