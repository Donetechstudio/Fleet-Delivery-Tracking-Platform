const navButtons = document.querySelectorAll(".nav button");
const views = document.querySelectorAll(".view");
const toast = document.querySelector("#toast");
const vehicleCount = document.querySelector("#vehicleCount");
const otd = document.querySelector("#otd");
const incidentList = document.querySelector("#incidentList");

const incidents = [
  ["Traffic", "VAN-21 terkena traffic risk di Bekasi Barat", "2m"],
  ["Delay", "FF-240583 melewati SLA buffer 12 menit", "6m"],
  ["POD", "TRK-08 upload proof of delivery MetroMart", "9m"],
  ["Route", "Route C berhasil dioptimasi ulang 11 stops", "14m"],
  ["Fuel", "BIK-14 fuel efficiency turun 4%", "18m"],
];

function switchView(viewId) {
  navButtons.forEach((button) => button.classList.toggle("active", button.dataset.view === viewId));
  views.forEach((view) => view.classList.toggle("active", view.id === viewId));
  showToast(`Opened ${viewId} module`);
}

function renderIncidents() {
  incidentList.innerHTML = incidents
    .map(
      ([type, message, time]) => `
      <div class="incident">
        <i aria-hidden="true"></i>
        <p><strong>${type}</strong> ${message}</p>
        <time>${time}</time>
      </div>
    `,
    )
    .join("");
}

function updateMetrics() {
  vehicleCount.textContent = String(39 + Math.floor(Math.random() * 7));
  otd.textContent = `${91 + Math.floor(Math.random() * 7)}%`;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 1800);
}

navButtons.forEach((button) => {
  button.addEventListener("click", () => switchView(button.dataset.view));
});

renderIncidents();
window.setInterval(updateMetrics, 2200);
window.setInterval(() => {
  incidents.unshift(incidents.pop());
  renderIncidents();
}, 3600);
