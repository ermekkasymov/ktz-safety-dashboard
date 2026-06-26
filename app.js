function pad(n){return n.toString().padStart(2,"0");}

function nowString(){
  const d = new Date();
  return `${pad(d.getDate())}.${pad(d.getMonth()+1)}.${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function renderRegions(){
  const wrap = document.getElementById("regionList");
  wrap.innerHTML = "";
  const max = Math.max(...REGIONS_DATA.map(r => r.count));
  REGIONS_DATA.forEach(r => {
    const row = document.createElement("div");
    row.className = "region-row";
    const fillPct = Math.round((r.count / max) * 100);
    const deltaClass = r.up ? "up" : "down";
    const deltaSign = r.delta > 0 ? "▲" : (r.delta < 0 ? "▼" : "—");
    row.innerHTML = `
      <span>${r.name}</span>
      <span class="region-bar-bg"><span class="region-bar-fill" style="width:${fillPct}%"></span></span>
      <span class="region-count">${r.count}</span>
      <span class="region-delta ${deltaClass}">${deltaSign} ${Math.abs(r.delta)}%</span>
    `;
    wrap.appendChild(row);
  });
}

function renderReasons(){
  const wrap = document.getElementById("reasonsList");
  wrap.innerHTML = "";
  REASONS_DATA.forEach(r => {
    const row = document.createElement("div");
    row.className = "reason-row";
    row.innerHTML = `
      <div class="reason-top"><span>${r.name}</span><span>${r.percent}%</span></div>
      <div class="progress"><div class="progress-fill ${r.color}" style="width:${r.percent}%"></div></div>
    `;
    wrap.appendChild(row);
  });
}

function renderTypesLegend(){
  const wrap = document.getElementById("typesLegend");
  wrap.innerHTML = "";
  TYPES_DATA.forEach(t => {
    const row = document.createElement("div");
    row.className = "legend-item";
    row.innerHTML = `
      <span class="legend-label"><span class="legend-dot" style="background:${t.color}"></span>${t.name}</span>
      <span class="legend-value">${t.count} (${t.percent}%)</span>
    `;
    wrap.appendChild(row);
  });
}

function renderIncidentsTable(){
  const body = document.getElementById("incidentsBody");
  body.innerHTML = "";
  INCIDENTS_DATA.forEach(i => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${i.date}</td>
      <td>${i.place}</td>
      <td>${i.region}</td>
      <td><span class="badge badge-${i.badge}">${i.type}</span></td>
      <td>${i.dead}</td>
      <td>${i.injured}</td>
      <td>${i.reason}</td>
      <td><span class="status"><span class="status-dot ${i.statusColor}"></span>${i.status}</span></td>
    `;
    body.appendChild(tr);
  });
}

function renderDynamicsChart(){
  const ctx = document.getElementById("dynamicsChart");
  new Chart(ctx, {
    data: {
      labels: DYNAMICS_DATA.labels,
      datasets: [
        {
          type: "bar",
          label: "Происшествия 2026",
          data: DYNAMICS_DATA.incidents2026,
          backgroundColor: "#E84040",
          borderRadius: 4,
          order: 3
        },
        {
          type: "line",
          label: "Происшествия 2025",
          data: DYNAMICS_DATA.incidents2025,
          borderColor: "#2E86DE",
          borderDash: [6, 4],
          backgroundColor: "transparent",
          tension: 0.3,
          order: 1
        },
        {
          type: "line",
          label: "ДТП на переездах 2026",
          data: DYNAMICS_DATA.crossings2026,
          borderColor: "#F5A623",
          backgroundColor: "transparent",
          tension: 0.3,
          order: 2
        }
      ]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { position: "bottom", labels: { boxWidth: 12, font: { size: 11 } } }
      },
      scales: {
        y: { beginAtZero: true, title: { display: true, text: "Число происшествий" } }
      }
    }
  });
}

function renderTypesChart(){
  const ctx = document.getElementById("typesChart");
  new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: TYPES_DATA.map(t => t.name),
      datasets: [{
        data: TYPES_DATA.map(t => t.count),
        backgroundColor: TYPES_DATA.map(t => t.color),
        borderWidth: 0
      }]
    },
    options: {
      cutout: "65%",
      plugins: { legend: { display: false } }
    }
  });
}

function updatePeriodBadge(){
  const select = document.getElementById("periodSelect");
  const badge = document.getElementById("periodBadge");
  badge.textContent = PERIOD_LABELS[select.value];
}

function initMobileMenu(){
  const sidebar = document.getElementById("sidebar");
  const overlay = document.getElementById("sidebarOverlay");
  const toggle = document.getElementById("menuToggle");

  function openMenu(){ sidebar.classList.add("open"); overlay.classList.add("open"); }
  function closeMenu(){ sidebar.classList.remove("open"); overlay.classList.remove("open"); }

  toggle.addEventListener("click", () => {
    sidebar.classList.contains("open") ? closeMenu() : openMenu();
  });
  overlay.addEventListener("click", closeMenu);
  sidebar.querySelectorAll(".nav-item").forEach(item => item.addEventListener("click", closeMenu));
}

function initEvents(){
  document.getElementById("periodSelect").addEventListener("change", updatePeriodBadge);
  document.getElementById("refreshBtn").addEventListener("click", () => {
    document.getElementById("updatedTime").textContent = nowString();
  });

  document.querySelectorAll(".nav-item").forEach(item => {
    item.addEventListener("click", e => {
      if (item.getAttribute("href") === "#") {
        e.preventDefault();
        alert("Раздел в разработке (см. PRD, п.7): " + item.textContent.trim());
      }
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderRegions();
  renderReasons();
  renderTypesLegend();
  renderIncidentsTable();
  renderDynamicsChart();
  renderTypesChart();
  updatePeriodBadge();
  document.getElementById("updatedTime").textContent = nowString();
  initEvents();
  initMobileMenu();
});
