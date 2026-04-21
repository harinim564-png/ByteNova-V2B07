let steps = 6000;
let goal = 10000;
let water = 1;
let sleep = 5;
let lastWeek = 5000;

let heartChart;

window.onload = () => {

  const ctx = document.getElementById("heartChart");
  heartChart = new Chart(ctx, {
    type: "line",
    data: {
      labels: ["Mon","Tue","Wed","Thu"],
      datasets: [{
        label:"Heart Rate",
        data:[70,75,80,78],
        borderColor:"#3b82f6"
      }]
    }
  });

  updateUI();
};

// ACTIVITY RINGS
function updateRings() {
  let stepsPercent = steps / goal;
  let waterPercent = water / 3;

  document.getElementById("stepsProgress")
    .style.strokeDashoffset = 314 - (314 * stepsPercent);

  document.getElementById("waterProgress")
    .style.strokeDashoffset = 314 - (314 * waterPercent);
}

// WORKOUT
function logWorkout() {
  heartChart.data.labels.push("Now");
  heartChart.data.datasets[0].data.push(95);
  heartChart.update();

  steps += 500;
  updateUI();
}

// WATER INPUT
function dailyCheck() {
  let val = prompt("Water intake (liters):");
  if(val) {
    water = Number(val);
    updateUI();
  }
}

// ALERTS
function renderAlerts() {
  let box = document.getElementById("alerts");
  box.innerHTML = "";

  if(steps < 5000) addAlert("Low Activity", "yellow");
  if(water < 2) addAlert("Hydration Low", "yellow");
  if(sleep < 6) addAlert("Poor Sleep", "red");
}

function addAlert(msg,type) {
  let div = document.createElement("div");
  div.className = "alert " + type;
  div.innerHTML = `${msg} <button onclick="this.parentElement.remove()">Dismiss</button>`;
  document.getElementById("alerts").appendChild(div);
}

// AI SUGGESTIONS
function renderAI() {
  let box = document.getElementById("recommendations");
  box.innerHTML = "";

  let suggestions = [];

  if(steps < goal) suggestions.push("Take a Walk");
  if(water < 2) suggestions.push("Drink Water");
  if(sleep < 6) suggestions.push("Improve Sleep");
  suggestions.push("Stretch for 5 mins");
  suggestions.push("Fix Posture");

  suggestions.forEach(s => {
    let div = document.createElement("div");
    div.className = "rec";

    let btn = document.createElement("button");
    btn.innerText = "Complete";

    btn.onclick = () => {
      btn.innerText = "Done ✓";
      btn.classList.add("done");

      if(s === "Take a Walk") steps += 1000;
      if(s === "Drink Water") water += 1;
      if(s === "Improve Sleep") sleep += 1;

      updateUI();
    };

    div.innerHTML = `<b>${s}</b><br>`;
    div.appendChild(btn);

    box.appendChild(div);
  });
}

// TREND ANALYSIS
function updateTrend() {
  let trend = document.getElementById("trendText");

  if(steps > lastWeek)
    trend.innerHTML = "📈 Better than last week!";
  else
    trend.innerHTML = "📉 Needs improvement";
}

// MAIN UI
function updateUI() {
  updateRings();
  renderAlerts();
  renderAI();
  updateTrend();
}

// THEME
function toggleTheme() {
  document.body.style.background =
    document.body.style.background === "white"
      ? "radial-gradient(circle at top,#0f172a,#020617)"
      : "white";
}