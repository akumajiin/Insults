// insult.js
// Fetches a random one-sentence insult from an online API and displays it


// Load the large insult list from insults.js
// Ensure the script tag for insults.js is loaded before insult.js in index.html

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

let insultQueue = [];

function getNextInsult() {
    if (!window.insults || window.insults.length === 0) {
        return "No insults available.";
    }
    if (insultQueue.length === 0) {
        // Refill and shuffle the queue
        insultQueue = shuffle([...window.insults]);
    }
    return insultQueue.pop();
}

document.getElementById('insultBtn').addEventListener('click', () => {
    const display = document.getElementById('insultDisplay');
    display.textContent = getNextInsult();
});

document.getElementById('doNotPressBtn').addEventListener('click', () => {
    const display = document.getElementById('insultDisplay');
    const insult = getNextInsult();
    
    // Remove existing punctuation and add "at noon" with proper punctuation
    const cleanInsult = insult.replace(/[.!?]+$/, '');
    display.textContent = cleanInsult + " at noon.";
});
