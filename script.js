const scenes = {

    startScene: {
        text: "You wake up in bed, next to a an empty bottle of pills, feelin extermly nasueous. To your left is a glass full of magical golden-brown fluid. The light bouncing of the glass, gives the fluid a golden sheen, fascinating your weary dull brain.",
        choices: [
            { text: "Drink the fluid", next: "drinkFluid"},
            { text: "Do the impossible and leave it be", next: "leaveItBe"}
        ]
},
    drinkFluid: {
        text: "You drink the fluid, and instantly feel a wave of warmth and euphoria wash over you. Your vision sharpens, and you feel invincible. Suddenly, your heart stops beating, a wave of fkuids spill out of your pretty mouth, you clutch your heart, as the curtains fade. Darkness is all that's left. Your'e dead you stupid fuck.",
        choices: []
    },
    leaveItBe: {
        text: `Completely out of charecter, you do the impossible, you leave thefluid alone. Good for you, maybe ther's hope for you after all. You clibmb out of bed, "Now what!", you think to yourself`,
        choices: [
            {text: "Go to the window", next: "windowScene"},
            {text: "Go to the door", next: "doorScene"}
        ]
    },
    windowScene: {
        text: "You approach the window and pull back the dusty curtains. Sunlight floods the room, blinding you momentarily. Outside, the world looks... normal. Too normal. People walking, birds chirping, life continuing as if nothing happened. You could jump. Or you could turn away and face whatever waits inside.",
        choices: [
            //{ text: "Jump out the window", next: "jumpWindow"},
            //{ text: "Turn back to the room", next: "turnBack"}
        ]
    },
    // Add more scenes later
}

function displayNarrative(sceneKey) {
    const scene = scenes[sceneKey]
    const narrativeElement = document.getElementById("narrative-text")
    const choicesElement = document.getElementById("choices-container")
// APPEND the narrative text (don't replace it)
    const newNarrative = document.createElement("div")
    newNarrative.className = "narrative"
    newNarrative.innerText = scene.text
    narrativeElement.appendChild(newNarrative)
    
//Clear the old choices (buttons only)
    choicesElement.innerHTML = ""


    // Check if game is over 
    if (scene.choices.length === 0) {
        document.getElementById("game-over").style.display = "block"
    }
    else {document.getElementById("game-over").style.display = "none"
    }

// Loop through choices and create buttons
    for (let choiceCounter = 0; choiceCounter < scene.choices.length; choiceCounter++) {
        const choice = scene.choices[choiceCounter]
        const button = document.createElement("button")
        button.innerText = choice.text
        button.onclick = function() {
            // Show what the player chose
            const playerChoice = document.createElement("div")
            playerChoice.style.color = "#764ba2"
            playerChoice.style.fontWeight = "bold"
            playerChoice.style.margin = "15px 0"
            playerChoice.innerText = "→ You chose: " + choice.text
            narrativeElement.appendChild(playerChoice)
            
            displayNarrative(choice.next)
        }

        choicesElement.appendChild(button)          
    }
}

// Make Game Over clickable to restart
const gameOverElement = document.getElementById("game-over");
gameOverElement.onclick = function() {
    location.reload();
}

displayNarrative("startScene")