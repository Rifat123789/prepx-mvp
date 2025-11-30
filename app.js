// Day 1: Basic structure only

// Planner elements
const generatePlanBtn = document.getElementById("generatePlanBtn");
const subjectsInput = document.getElementById("subjects");
const hoursInput = document.getElementById("hours");
const studyPlanOutput = document.getElementById("studyPlanOutput");

// Timer elements
const timerDisplay = document.getElementById("timerDisplay");
const startBtn = document.getElementById("startBtn");
const resetBtn = document.getElementById("resetBtn");

// Timer state
let sessionLengthMinutes = 1;  // change this once to change everything
let timerSeconds = sessionLengthMinutes * 60;   // 25 minutes in seconds
let timerInterval = null;     // will store setInterval id

// Log elements
const logList = document.getElementById("logList");

console.log("PrepX MVP initialized.");

// When the user clicks "Generate Plan", create a study schedule
generatePlanBtn.addEventListener("click", generateStudyPlan);

// Start and reset buttons for the timer
startBtn.addEventListener("click", startTimer);
resetBtn.addEventListener("click", resetTimer);

function generateStudyPlan() {
    // 1. Read the inputs
    const subjectsText = subjectsInput.value.trim();
    const totalHours = Number(hoursInput.value);

    // 2. Basic validation
    if (!subjectsText) {
        studyPlanOutput.innerHTML = "<p>Please enter at least one subject.</p>";
        return;
    }

    if (!totalHours || totalHours <= 0) {
        studyPlanOutput.innerHTML = "<p>Please enter a positive number of hours.</p>";
        return;
    }

    // 3. Turn "math, physics, cs" into ["math","physics","cs"]
    const subjectsArray = subjectsText
        .split(",")
        .map(s => s.trim())
        .filter(s => s.length > 0);

    if (subjectsArray.length === 0) {
        studyPlanOutput.innerHTML = "<p>Please enter at least one valid subject.</p>";
        return;
    }

    // 4. Divide hours between subjects
    const hoursPerSubject = totalHours / subjectsArray.length;

    // 5. Build the HTML to display the plan
    let planHTML = "<h3>Today's Study Plan</h3><ul>";

    subjectsArray.forEach((subject, index) => {
        planHTML += `<li>${index + 1}. ${subject} – ${hoursPerSubject.toFixed(1)} hours</li>`;
    });

    planHTML += "</ul>";

    // 6. Show the plan in the page
    studyPlanOutput.innerHTML = planHTML;
}

function updateTimerDisplay() {
    const minutes = Math.floor(timerSeconds / 60);
    const seconds = timerSeconds % 60;

    // Pad with leading zero if needed (e.g. 5 -> 05)
    const minutesStr = String(minutes).padStart(2, "0");
    const secondsStr = String(seconds).padStart(2, "0");

    timerDisplay.textContent = `${minutesStr}:${secondsStr}`;
}

function startTimer() {
    // If a timer is already running, don't start another one
    if (timerInterval !== null) {
        return;
    }

    // Make sure display is correct at the start
    updateTimerDisplay();

    timerInterval = setInterval(() => {

        if (timerSeconds <= 0) {
            // stop at 0
            timerSeconds = 0;
            updateTimerDisplay();
            clearInterval(timerInterval);
            timerInterval = null;

            addLogEntry(`Completed a ${sessionLengthMinutes}-minute focus session`);
            alert("Focus session complete! Take a short break.");
            return;
        }

        // Decrease by 1 second and update display each tick
        timerSeconds--;
        updateTimerDisplay();

    }, 1000); // run every 1 second
}

function resetTimer() {
    // Stop the timer if it's running
    if (timerInterval !== null) {
        clearInterval(timerInterval);
        timerInterval = null;
    }

    // Reset to 25 minutes
    timerSeconds = sessionLengthMinutes * 60;
    updateTimerDisplay();
}

function addLogEntry(message) {
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const entry = document.createElement("p");
    entry.textContent = `${message} at ${timestamp}`;
    logList.prepend(entry); // add to top of list
}

// Initialize timer display on page load
updateTimerDisplay();