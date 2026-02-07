// AUTO RUN WHEN PAGE LOADS
window.onload = analyze;

function analyze() {
  const storedHabits = localStorage.getItem("habits");

  if (!storedHabits) {
    document.getElementById("summary").innerText =
      "No habit data found. Please analyze habits first.";
    return;
  }

  const habits = JSON.parse(storedHabits);

  let daily = 0;

  if (habits.night_tv) daily += 0.08;
  if (habits.night_charger) daily += 0.05;
  if (habits.night_router) daily += 0.12;
  if (habits.empty_home) daily += 0.30;
  if (habits.standby_appliances) daily += 0.10;
  if (habits.fridge_open) daily += 0.15;
  if (habits.kitchen_switches) daily += 0.07;
  if (habits.season_fan) daily += 0.10;
  if (habits.season_ac) daily += 0.40;
  if (habits.lazy_switch) daily += 0.12;
  if (habits.low_priority) daily += 0.08;

  if (daily === 0) {
    document.getElementById("summary").innerText =
      "Great habits detected! No major waste found 🌱";
    return;
  }

  const tariff = 8;
  const carbonFactor = 0.82;

  const weeklyEnergy = daily * 7;
  const weeklyCost = weeklyEnergy * tariff;
  const weeklyCarbon = weeklyEnergy * carbonFactor;

  // UI
  document.getElementById("units").innerText = weeklyEnergy.toFixed(2);
  document.getElementById("cost").innerText = weeklyCost.toFixed(0);
  document.getElementById("carbon").innerText = weeklyCarbon.toFixed(2);

  document.getElementById("summary").innerHTML =
    "<span class='danger'>Habit-based electricity waste detected.</span>";

  document.getElementById("decision").innerText =
    "These losses are predictable. Smart prevention can stop future waste.";

  document.getElementById("result").innerHTML =
    "<span class='safe'>✔ Actionable insights generated</span>";

  // 🔥 SAVE RESULT FOR IMPACT PAGE
  const analysisResult = {
    daily,
    weeklyEnergy,
    weeklyCost,
    weeklyCarbon
  };

  localStorage.setItem("analysisResult", JSON.stringify(analysisResult));
}

function goImpact() {
  window.location.href = "impact.html";
}

