let x = 0;
let x2 = 0; // Frame für Ritter2
let left = 100;
let bottom = 250;
let leftArrow = false;
let rightArrow = false;
let topArrow = false;
let bottomArrow = false;
let leftArrow2 = false;
let rightArrow2 = false;
let topArrow2 = false;
let bottomArrow2 = false;

let attack = false;     // Neuer Zustand für Angriff
let attacking = false;  // Gibt an, ob der Angriff gerade stattfindet

// Initialisierung der Variablen
const Ritter1 = document.getElementById('Ritter1');
const Ritter2 = document.getElementById('Ritter2');

document.onkeydown = checkKey;
document.onkeyup = uncheckKey;

function checkKey(e) {
    if (e.keyCode === 38) { topArrow = true; }
    else if (e.keyCode === 40) { bottomArrow = true; }
    else if (e.keyCode === 37) { leftArrow = true; }
    else if (e.keyCode === 39) { rightArrow = true; }

    if (e.ctrlKey) {
        if (e.keyCode === 38) { topArrow2 = true; }
        else if (e.keyCode === 40) { bottomArrow2 = true;}
        else if (e.keyCode === 37) { leftArrow2 = true; }
        else if (e.keyCode === 39) { rightArrow2 = true; }
    }

    // Taste "D" für Angriff
    if (e.keyCode === 68) { 
        if (!attacking) {
            attack = true;
            attacking = true;
            x = 0; // Frame zurücksetzen
            Ritter1.src = "img/Knight_1/Attack 2.png"; // Beispiel: Angriffs-Sprite
            setTimeout(() => {
                Ritter1.src = "img/Knight_1/Walk.png"; // Zurück zu Laufanimation
                attacking = false; // Angriff beendet
            }, 400); // Dauer des Angriffs (400ms für 4 Frames)
        }
    }
}

function uncheckKey(e) {
    if (e.keyCode === 38) { topArrow = false; topArrow2 = false; }
    else if (e.keyCode === 40) { bottomArrow = false; bottomArrow2 = false; }
    else if (e.keyCode === 37) { leftArrow = false; leftArrow2 = false; }
    else if (e.keyCode === 39) { rightArrow = false; rightArrow2 = false; }
}

setInterval(updateGame, 150);

function updateGame() {
    // Sichtbarkeit steuern
    const sprinting = topArrow2 || bottomArrow2 || leftArrow2 || rightArrow2;
    Ritter1.style.visibility = sprinting ? "hidden" : "visible";
    Ritter2.style.visibility = sprinting ? "visible" : "hidden";

    if (attacking) {
        moveAttack();
    } else {
        // Normale Bewegung
        if (topArrow2) { bottom += 60; }
        else if (topArrow) { bottom += 20; }

        if (bottomArrow2) { bottom -= 60; }
        else if (bottomArrow) { bottom -= 20; }

        if (leftArrow2) { left -= 60; }
        else if (leftArrow) { left -= 20; }

        if (rightArrow2) { left += 60; }
        else if (rightArrow) { left += 20; }

        if (topArrow || bottomArrow || leftArrow || rightArrow ||
            topArrow2 || bottomArrow2 || leftArrow2 || rightArrow2) {
            if (sprinting) {
                moveCharacter(Ritter2, x2, 7);
            } else {
                moveCharacter(Ritter1, x, 8);
            }
        }
    }

    Ritter1.style.bottom = `${bottom}px`;
    Ritter1.style.left = `${left}px`;
    Ritter2.style.bottom = `${bottom}px`;
    Ritter2.style.left = `${left}px`;
}

function moveAttack() {
    // Animation für Angriff
    Ritter1.style.objectPosition = `-${x * 400}px`;
    x++;
    if (x === 4) { x = 0; } // z. B. 4 Frames Attack
}

function moveCharacter(character, frameIndex, frameCount) {
    // Animation für Bewegung
    character.style.objectPosition = `-${frameIndex * 400}px`;
    frameIndex++;
    if (frameIndex === frameCount) { frameIndex = 0; }

    if (character === Ritter1) {
        x = frameIndex;
    } else if (character === Ritter2) {
        x2 = frameIndex
    }
}