const modal = document.getElementById("popup");
const activityView = document.getElementById("activity-view");
const intensityView = document.getElementById("intensity-view");
const backBtn = document.getElementById("back-btn");
const selectedActivityTitle = document.getElementById("selected-activity");


document.getElementById("checkin-submit").addEventListener("click", () => {
  const fatigue = parseInt(document.getElementById("fatigue").value);
  const pain = parseInt(document.getElementById("pain").value);
  const sleep = parseInt(document.getElementById("sleep").value);
  const mental = parseInt(document.getElementById("mental").value);

  const newStardust = Math.max(5, 50 - (fatigue + pain + sleep + mental));
  stardust = newStardust;
  localStorage.setItem("stardust", stardust);
  localStorage.setItem("lastCheckinDate", getToday());
  updateStardustDisplay();
  document.getElementById("daily-checkin").style.display = "none";
});

const DailyStardust = 50;

// Date in YYYY-MM-DD format for localStorage key
function getToday() {
  return new Date().toLocaleDateString("en-CA"); 
}

// Load Stardust 
 function showDailyCheckinIfNeeded() {
    const today = getToday();
    const lastCheckin = localStorage.getItem("lastCheckinDate");

    if (lastCheckin !== today) {
      document.getElementById("daily-checkin").style.display = "flex";
    }
  }
  
  function loadStardust() {
  const savedDate = localStorage.getItem("lastResetDate");
  const today = getToday();

  if (savedDate !== today) {
    let base = DailyStardust;
    const penalty = parseInt(localStorage.getItem("tomorrowPenalty")) || 0;
    base = Math.max(5, base - penalty); // Ensure minimum of 5 Stardust
    localStorage.setItem("stardust", base);
    localStorage.setItem("lastResetDate", today);
     localStorage.removeItem("tomorrowPenalty"); // Clear penalty after applying
  }

  return parseInt(localStorage.getItem("stardust"));
}

let stardust = loadStardust();
function updateStardustDisplay() {
  const el = document.getElementById("stardust");
  if (el) el.textContent = stardust;
}

function Stardust(amount) {
  stardust += amount;

  if (stardust<0) {
    const penalty = Math.abs(stardust);
    localStorage.setItem("tomorrowPenalty", penalty);
  }
  localStorage.setItem("stardust", stardust);
  updateStardustDisplay();
}

updateStardustDisplay();
showDailyCheckinIfNeeded();

// Activity data with costs and labels for each intensity level
const activities = {
  "Cleaning": [
    { cost: -1, label: "Quick" },
    { cost: -5, label: "Full" },
    { cost: -10, label: "Deep" }
  ],
  "College": [
    { cost: -3, label: "Lesson w Independent" },
    { cost: -3, label: "Extended Session" },
    { cost: -5, label: "Full Lesson" },
    
  ],
  "Cooking": [
    { cost: -1, label: "Quick Bites" },
    { cost: -3, label: "Meal" },
    { cost: -6, label: "Baking" }
  ],
  "Dishwasher": [
    { cost: -1, label: "Small Load" },
    { cost: -2, label: "Full" },
    { cost: -3, label: "Bad Day" }
  ],
  "Getting Dressed": [
    { cost: -1, label: "Lazy" },
    { cost: -2, label: "Nice" },
    { cost: -3, label: "Full" }
  ],
  "Laundry": [
    { cost: -1, label: "Put Away" },
    { cost: -1, label: "Put Load On" },
    { cost: -3, label: "Hang Up" }
  ],
  "Outing": [
    { cost: -2, label: "Quick" },
    { cost: -4, label: "1-3 Hours" },
    { cost: -8, label: "Long" }
  ],
  "Resting": [

    { cost: +1, label: "Short" },
    { cost: +2, label: "30 Min - 1 Hour" },
    { cost: +4, label: "1 Hour +" }
  ],
  "Showering": [
    { cost: -3, label: "Body" },
    { cost: -6, label: "Hair" },
    { cost: -10, label: "Full" }
  ],
  "Shopping": [
    { cost: -2, label: "Quick" },
    { cost: -5, label: "~ 1 Hour" },
    { cost: -10, label: "Full trip" }
  ],
  "Socialising": [
    { cost: -1, label: "Call" },
    { cost: -6, label: "1 on 1 Hangout" },
    { cost: -10, label: "Party/Group/Restraunt" }
  ],
  "Studying": [
    { cost: -2, label: "Flashcards" },
    { cost: -4, label: "< 2 Hours" },
    { cost: -6, label: "> 2 Hours" }
  ],
  "Travel": [
    { cost: -5, label: "Easy" },
    { cost: -10, label: "Medium" },
    { cost: -15, label: "Hard" }
  ],
  "Walk": [
    { cost: -5, label: "Easy" },
    { cost: -10, label: "Medium" },
    { cost: -15, label: "Hard" }
  ]
};

let currentActivity = null;

const activityButtons = document.querySelectorAll(".activities-btn");

activityButtons.forEach((button) => {
    button.addEventListener("click", () => {
        if (modal) {
            modal.style.display = "flex";
        }
    });
});

// Activity list click handler
document.querySelectorAll(".activity-list li").forEach((item) => {
    item.addEventListener("click", () => {
        currentActivity = item.textContent;
        selectedActivityTitle.textContent = currentActivity;
        
        // Update intensity button costs and labels
        const activityData = activities[currentActivity];
        document.querySelectorAll(".intensity-btn").forEach((btn, index) => {
            btn.innerHTML = `${activityData[index].label}<br><span class="cost"><span id="cost-${index}">${activityData[index].cost}</span></span>`;
        });
        
        // Switch to intensity view
        activityView.style.display = "none";
        intensityView.style.display = "block";
    });
});

// Back button handler
backBtn.addEventListener("click", () => {
    activityView.style.display = "block";
    intensityView.style.display = "none";
    currentActivity = null;
});

// Intensity button handlers
document.querySelectorAll(".intensity-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
        const intensity = parseInt(btn.dataset.intensity);
        const cost = activities[currentActivity][intensity].cost;
        Stardust(cost);
        
        // Close modal after selection
        modal.style.display = "none";
        
        // Reset to activity view
        activityView.style.display = "block";
        intensityView.style.display = "none";
        currentActivity = null;
    });
});

if (modal) {
    modal.addEventListener("click", (e) => {
        if (e.target === modal) {
            modal.style.display = "none";
            // Reset to activity view when closing
            activityView.style.display = "block";
            intensityView.style.display = "none";
            currentActivity = null;
        }
    });
}

["fatigue", "pain", "sleep", "mental"].forEach(id => {
  const slider = document.getElementById(id);
  const output = document.getElementById(id + "-value");

  slider.addEventListener("input", () => {
    output.textContent = slider.value;
  });
});

document.querySelectorAll('#daily-checkin input[type="range"]').forEach(slider => {
    const updateFill = () => {
        const percent = (slider.value - slider.min) / (slider.max - slider.min) * 100;
        slider.style.background = `linear-gradient(to right,
            #c7a7ff 0%,
            #c7a7ff ${percent}%,
            rgba(255,255,255,0.2) ${percent}%,
            rgba(255,255,255,0.2) 100%)`;
    };

    slider.addEventListener("input", updateFill);
    updateFill(); // initialize on load
});


// water popup
const waterBtn = document.getElementById("water-btn");
const waterPopup = document.getElementById("water-popup");

waterBtn.addEventListener("click", () => {
    waterPopup.style.display = "flex";
});

waterPopup.addEventListener("click", (e) => {
    if (e.target === waterPopup) {
        waterPopup.style.display = "none";
    }
});



function saveWaterIntake(amount) {
    localStorage.setItem("WaterIntake", amount);
    localStorage.setItem("WaterDate", getToday());
}

const waterCountEl = document.getElementById("water-count");
const waterPlus = document.getElementById("water-plus");
const waterMinus = document.getElementById("water-minus");
const dailyWaterGoal = 12;
const circle = document.querySelector(".progress");
const circleText = document.getElementById("water-circle-text");
const circumference = 339.292;

let waterIntake = loadWaterIntake();
waterCountEl.textContent = waterIntake;
updateCircularProgress();

function loadWaterIntake() {
    const savedDate = localStorage.getItem("WaterDate");
    const today = getToday();

    if (savedDate !== today) {
        localStorage.setItem("WaterIntake", 0);
        localStorage.setItem("WaterDate", today);
        return 0;
    }
    return parseInt(localStorage.getItem("WaterIntake")) || 0;
}
function updateCircularProgress() {
    const percent = Math.min((waterIntake / dailyWaterGoal) * 100, 100);
    const offset = circumference - (percent / 100) * circumference;
    circle.style.strokeDashoffset = offset;
    circleText.textContent =  Math.round(percent) + "%";
}

waterPlus.addEventListener("click", () => {
    waterIntake++;
    waterCountEl.textContent = waterIntake;
    saveWaterIntake(waterIntake);
    updateCircularProgress();
});

waterMinus.addEventListener("click", () => {
    if (waterIntake > 0) {
        waterIntake--;
        waterCountEl.textContent = waterIntake;
        saveWaterIntake(waterIntake);
        updateCircularProgress();
    }
});

