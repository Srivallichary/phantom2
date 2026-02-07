window.onload = loadImpact;

function loadImpact() {
  const stored = localStorage.getItem("analysisResult");

  if (!stored) {
    alert("No analysis data found. Please analyze habits first.");
    window.location.href = "analysis.html";
    return;
  }

  const data = JSON.parse(stored);

  const totalCost = data.weeklyCost;
  const totalCarbon = data.weeklyCarbon;

  const preventedCost = totalCost * 0.7;
  const preventedCarbon = totalCarbon * 0.7;

  const afterCost = totalCost - preventedCost;

  // BAR ANIMATION
  document.getElementById("beforeBar").style.width = "100%";
  document.getElementById("afterBar").style.width =
    Math.max(20, (afterCost / totalCost) * 100) + "%";

  document.getElementById("beforeText").innerText =
    `₹${totalCost.toFixed(0)} / ${totalCarbon.toFixed(2)} kg CO₂`;

  document.getElementById("afterText").innerText =
    `₹${afterCost.toFixed(0)} / ${(totalCarbon - preventedCarbon).toFixed(2)} kg CO₂`;

  // 🌳 TREES
  const treesSaved = Math.max(1, Math.round(preventedCarbon / 1.75));
  const trees = document.querySelectorAll(".tree-icon");

  trees.forEach((tree, i) => {
    tree.classList.toggle("active", i < treesSaved);
  });

  document.getElementById("treeText").innerText =
    `You saved ${treesSaved} tree(s) 🌍 this month`;

  // ☁️ CO₂ CLOUD
  document.getElementById("cloudBefore").style.transform = "scale(1.2)";
  document.getElementById("cloudAfter").style.transform = "scale(0.6)";

  document.getElementById("co2Text").innerText =
    `${preventedCarbon.toFixed(2)} kg CO₂ prevented this month`;
}

function goReminder() {
  window.location.href = "reminder.html";
}