let workouts = JSON.parse(localStorage.getItem("workouts") || "[]");

function save() {
  localStorage.setItem("workouts", JSON.stringify(workouts));
}

function render() {
  const list = document.getElementById("list");
  list.innerHTML = "";
  workouts.forEach((w, i) => {
    const li = document.createElement("li");
    li.innerHTML = `<div><strong>${w.exercise}</strong>
      <small>${w.reps} reps · ${w.minutes} min · ${w.date}</small></div>`;
    const del = document.createElement("button");
    del.textContent = "Delete";
    del.onclick = () => { workouts.splice(i, 1); save(); render(); };
    li.appendChild(del);
    list.appendChild(li);
  });
  document.getElementById("empty").style.display = workouts.length ? "none" : "block";
}

document.getElementById("addBtn").onclick = () => {
  const exercise = document.getElementById("exercise").value.trim();
  const reps = Number(document.getElementById("reps").value) || 0;
  const minutes = Number(document.getElementById("minutes").value) || 0;
  if (!exercise) { alert("Enter an exercise name"); return; }
  workouts.unshift({ exercise, reps, minutes, date: new Date().toLocaleDateString() });
  save();
  render();
  document.getElementById("exercise").value = "";
  document.getElementById("reps").value = "";
  document.getElementById("minutes").value = "";
};

render();
function showStats() {
  const total = workouts.reduce((s, w) => s + w.minutes, 0);
  document.title = workouts.length + " workouts, " + total + " min";
}
showStats();
