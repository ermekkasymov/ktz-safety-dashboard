function pad(n){return n.toString().padStart(2,"0");}

function nowString(){
  const d = new Date();
  return `${pad(d.getDate())}.${pad(d.getMonth()+1)}.${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function dateToSortable(dateStr){
  const [d, m, y] = dateStr.split(".");
  return `${y}${m}${d}`;
}

let sortDir = "desc";

function populateFilterOptions(){
  const regionSelect = document.getElementById("regionFilter");
  const typeSelect = document.getElementById("typeFilter");

  const regions = [...new Set(INCIDENTS_DATA.map(i => i.region))].sort();
  const types = [...new Set(INCIDENTS_DATA.map(i => i.type))].sort();

  regions.forEach(r => {
    const opt = document.createElement("option");
    opt.value = r;
    opt.textContent = r;
    regionSelect.appendChild(opt);
  });

  types.forEach(t => {
    const opt = document.createElement("option");
    opt.value = t;
    opt.textContent = t;
    typeSelect.appendChild(opt);
  });
}

function getFilteredData(){
  const search = document.getElementById("searchInput").value.trim().toLowerCase();
  const region = document.getElementById("regionFilter").value;
  const type = document.getElementById("typeFilter").value;
  const status = document.getElementById("statusFilter").value;

  let data = INCIDENTS_DATA.filter(i => {
    if (region && i.region !== region) return false;
    if (type && i.type !== type) return false;
    if (status && i.status !== status) return false;
    if (search) {
      const haystack = `${i.place} ${i.reason} ${i.region} ${i.type}`.toLowerCase();
      if (!haystack.includes(search)) return false;
    }
    return true;
  });

  data = data.slice().sort((a, b) => {
    const cmp = dateToSortable(a.date).localeCompare(dateToSortable(b.date));
    return sortDir === "asc" ? cmp : -cmp;
  });

  return data;
}

function renderTable(){
  const body = document.getElementById("incidentsBody");
  const countLabel = document.getElementById("resultCount");
  const data = getFilteredData();

  body.innerHTML = "";

  if (data.length === 0) {
    body.innerHTML = `<tr><td colspan="8" class="no-results">Нет инцидентов по заданным фильтрам</td></tr>`;
  } else {
    data.forEach(i => {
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

  countLabel.textContent = `Найдено: ${data.length} из ${INCIDENTS_DATA.length}`;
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

  document.getElementById("searchInput").addEventListener("input", renderTable);
  document.getElementById("regionFilter").addEventListener("change", renderTable);
  document.getElementById("typeFilter").addEventListener("change", renderTable);
  document.getElementById("statusFilter").addEventListener("change", renderTable);

  document.getElementById("resetFilters").addEventListener("click", () => {
    document.getElementById("searchInput").value = "";
    document.getElementById("regionFilter").value = "";
    document.getElementById("typeFilter").value = "";
    document.getElementById("statusFilter").value = "";
    renderTable();
  });

  document.querySelector('th[data-sort="date"]').addEventListener("click", e => {
    sortDir = sortDir === "asc" ? "desc" : "asc";
    e.target.textContent = sortDir === "asc" ? "Дата ▴" : "Дата ▾";
    renderTable();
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
  populateFilterOptions();
  renderTable();
  updatePeriodBadge();
  document.getElementById("updatedTime").textContent = nowString();
  initEvents();
  initMobileMenu();
});
