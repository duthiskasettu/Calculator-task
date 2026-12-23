let display = document.getElementById("display");
let expression = "";

function updateDisplay() {
    display.value = expression || "0";
}

function appendValue(value) {
    if (expression === "Error") expression = "";
    expression += value;
    updateDisplay();
}

function clearDisplay() {
    expression = "";
    updateDisplay();
}

function deleteLast() {
    expression = expression.slice(0, -1);
    updateDisplay();
}

function calculate() {
    try {
        if (!expression) return;

        if (!/^[0-9+\-*/%.()\s]+$/.test(expression)) {
            throw new Error("Invalid");
        }

        let answer = Function(
            '"use strict"; return (' + expression + ')'
        )();

        if (!Number.isFinite(answer)) {
            throw new Error("Invalid");
        }

        expression = String(
            Number(answer.toPrecision(12))
        );

        updateDisplay();

    } catch {
        expression = "Error";
        updateDisplay();
    }
}

// Keyboard Support

document.addEventListener("keydown", function(event) {

    if (/^[0-9.+\-*/%()]$/.test(event.key)) {
        appendValue(event.key);
    }

    else if (event.key === "Enter") {
        calculate();
    }

    else if (event.key === "Backspace") {
        deleteLast();
    }

    else if (event.key === "Escape") {
        clearDisplay();
    }

});

const settings = document.getElementById("settings");
const soundToggle = document.getElementById("soundToggle");
let audio;

document.getElementById("settingsBtn").addEventListener("click", () => {
  settings.hidden = !settings.hidden;
});

function playSound() {
  if (!soundToggle.checked) return;
  audio = audio || new AudioContext();
  const beep = audio.createOscillator();
  const volume = audio.createGain();
  beep.frequency.value = 600;
  volume.gain.value = 0.1;
  beep.connect(volume).connect(audio.destination);
  beep.start();
  beep.stop(audio.currentTime + 0.05);
}

document.querySelector(".buttons").addEventListener("click", (e) => {
  if (e.target.closest("button")) playSound();
});

document.addEventListener("keydown", (e) => {
  if (/^[0-9.+\-*/=]$/.test(e.key) || ["Enter", "Backspace", "Escape"].includes(e.key)) playSound();
});
