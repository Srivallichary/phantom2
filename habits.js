function saveHabits() {
  const habits = {
    night_tv: document.getElementById("night_tv")?.checked || false,
    night_charger: document.getElementById("night_charger")?.checked || false,
    night_router: document.getElementById("night_router")?.checked || false,
    empty_home: document.getElementById("empty_home")?.checked || false,
    standby_appliances: document.getElementById("standby_appliances")?.checked || false,
    fridge_open: document.getElementById("fridge_open")?.checked || false,
    kitchen_switches: document.getElementById("kitchen_switches")?.checked || false,
    season_fan: document.getElementById("season_fan")?.checked || false,
    season_ac: document.getElementById("season_ac")?.checked || false,
    lazy_switch: document.getElementById("lazy_switch")?.checked || false,
    low_priority: document.getElementById("low_priority")?.checked || false
  };

  console.log("Saving habits:", habits);

  localStorage.setItem("habits", JSON.stringify(habits));
  window.location.href = "analysis.html";
}
