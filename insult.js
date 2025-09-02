// insult.js
// Fetches a random one-sentence insult from an online API and displays it

document.getElementById('insultBtn').addEventListener('click', async () => {
    const display = document.getElementById('insultDisplay');
    display.textContent = 'Loading...';
    try {
        // Try to fetch from Evil Insult Generator API
        const response = await fetch('https://evilinsult.com/generate_insult.php?lang=en&type=json');
        if (!response.ok) throw new Error('API error');
        const data = await response.json();
        let insult = data.insult;
        // Ensure it's only one sentence
        insult = insult.split(/[.!?]/)[0] + '.';
        display.textContent = insult;
    } catch (e) {
        display.textContent = 'Could not fetch an insult. Try again!';
    }
});
