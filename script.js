let words = [
    "apple", "banana", "orange", "grapes", "mango",
    "computer", "mobile", "keyboard", "mouse", "internet"
];

let currentWord = "";
let score = 0;

// Word shuffle function
function shuffleWord(word) {
    return word.split('').sort(() => 0.5 - Math.random()).join('');
}

// Load new word
function loadWord() {
    let randomIndex = Math.floor(Math.random() * words.length);
    currentWord = words[randomIndex];
    document.getElementById("jumbledWord").innerText = shuffleWord(currentWord);
    document.getElementById("userInput").value = "";
    document.getElementById("message").innerText = "";
}

// Check user answer
function checkWord() {
    let userAnswer = document.getElementById("userInput").value.toLowerCase();

    if (userAnswer === currentWord) {
        document.getElementById("message").innerText = "✅ Correct!";
        score++;
        document.getElementById("score").innerText = score;
    } else {
        document.getElementById("message").innerText = "❌ Wrong! Try Again";
    }
}

// Next word
function nextWord() {
    loadWord();
}

// Start game
loadWord();