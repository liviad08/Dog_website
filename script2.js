// Handles choosing a puppy breed from the Dog House page
function adoptDog(dogName, emojiArt) {
    let petData = {
        name: dogName,
        emoji: emojiArt,
        mood: 'Happy 😊',
        hunger: 'Full 🍖'
    };
    
    // Save selection inside local storage
    localStorage.setItem('myAdoptedDog', JSON.stringify(petData));
    alert(`✨ Success! You adopted ${dogName}. Let's head over to the Playroom!`);
}

// Initializing runtime variables on the playroom UI
const liveDogEmoji = document.getElementById('live-dog-emoji');
if (liveDogEmoji) {
    initializePlayroom();
}

function initializePlayroom() {
    let savedData = JSON.parse(localStorage.getItem('myAdoptedDog'));
    const title = document.getElementById('playroom-title');
    const moodLabel = document.getElementById('mood-status');
    const hungerLabel = document.getElementById('hunger-status');
    const bubble = document.getElementById('action-bubble');
    const itemOverlay = document.getElementById('live-item-overlay');

    if (!savedData) {
        title.textContent = "Your Playroom is Empty!";
        liveDogEmoji.textContent = "💤";
        moodLabel.textContent = "N/A";
        hungerLabel.textContent = "N/A";
        bubble.style.display = "none";
        return;
    }

    title.textContent = `Playing with ${savedData.name}`;
    moodLabel.textContent = savedData.mood;
    hungerLabel.textContent = savedData.hunger;
    bubble.textContent = `Wag Wag!`;
    itemOverlay.textContent = ''; // Clear action item initial slots

    // Put selected dog emoji on screen
    liveDogEmoji.textContent = savedData.emoji;
}

// Interacting changes the dog expressions and drops active items next to them
function interact(actionType) {
    let savedData = JSON.parse(localStorage.getItem('myAdoptedDog'));
    if (!savedData) {
        alert("Adopt a pup from the Dog House first!");
        return;
    }

    const dogContainer = document.getElementById('live-dog-emoji');
    const itemOverlay = document.getElementById('live-item-overlay');
    const bubble = document.getElementById('action-bubble');
    const moodLabel = document.getElementById('mood-status');
    const hungerLabel = document.getElementById('hunger-status');

    bubble.style.display = "block";
    
    // Play structural animations
    dogContainer.style.transform = "scale(1.15) rotate(5deg)";
    setTimeout(() => {
        dogContainer.style.transform = "scale(1) rotate(0deg)";
    }, 250);

    if (actionType === 'pet') {
        savedData.mood = "Ecstatic! ❤️";
        moodLabel.textContent = savedData.mood;
        bubble.textContent = "*Happy Pants!*";
        itemOverlay.textContent = "💖";
    } 
    else if (actionType === 'toy') {
        savedData.mood = "Playful 🎾";
        moodLabel.textContent = savedData.mood;
        bubble.textContent = "*Squeak! Squeak!*";
        itemOverlay.textContent = "🥎";
    } 
    else if (actionType === 'feed') {
        savedData.hunger = "Stuffed! 🥞";
        hungerLabel.textContent = savedData.hunger;
        bubble.textContent = "*Nom Nom Chomp*";
        itemOverlay.textContent = "🥣";
    }

    localStorage.setItem('myAdoptedDog', JSON.stringify(savedData));
}