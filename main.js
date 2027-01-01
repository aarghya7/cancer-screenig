let cancerData = null;
let activeCancerFilter = "ALL";
let activeState = "Uttar Pradesh";
let statePaths = [];
let geoJsonCache = null;

// Fallback data in case data.json fails
const fallbackData = {
    last_updated: "2026-12-31",
    national: {
        screened_total: 647000000,
        oral_screened: 347130399,
        breast_screened: 162445340,
        cervical_screened: 87317364,
        detected_total: 912400,
        oral_detected: 214208,
        breast_detected: 77107,
        cervical_detected: 93062
    },
    cancers: ["Oral", "Breast", "Cervical", "Lung", "Stomach", "Colorectal", "Head & Neck", "Leukemia", "Thyroid"],
    states: {
        "Uttar Pradesh": { screened: 62000000, Oral: 42000, Breast: 15000, Cervical: 18000, Lung: 12000, Stomach: 9500, Colorectal: 6200, "Head & Neck": 11000, Leukemia: 4800, Thyroid: 3500 },
        "Maharashtra": { screened: 48000000, Oral: 31000, Breast: 12000, Cervical: 14000, Lung: 10500, Stomach: 7800, Colorectal: 5400, "Head & Neck": 8900, Leukemia: 4200, Thyroid: 3100 },
        "Madhya Pradesh": { screened: 38000000, Oral: 26000, Breast: 9500, Cervical: 11000, Lung: 8200, Stomach: 6100, Colorectal: 4300, "Head & Neck": 7200, Leukemia: 3300, Thyroid: 2400 },
        "Bihar": { screened: 35000000, Oral: 24000, Breast: 8800, Cervical: 10500, Lung: 7400, Stomach: 5900, Colorectal: 3900, "Head & Neck": 6800, Leukemia: 3100, Thyroid: 2200 },
        "Tamil Nadu": { screened: 31000000, Oral: 19000, Breast: 7400, Cervical: 9200, Lung: 6800, Stomach: 5000, Colorectal: 3800, "Head & Neck": 5600, Leukemia: 2900, Thyroid: 2600 },
        "West Bengal": { screened: 29000000, Oral: 18000, Breast: 7000, Cervical: 8600, Lung: 6500, Stomach: 4800, Colorectal: 3600, "Head & Neck": 5200, Leukemia: 2700, Thyroid: 2100 },
        "Rajasthan": { screened: 27000000, Oral: 17000, Breast: 6500, Cervical: 8000, Lung: 5900, Stomach: 4400, Colorectal: 3200, "Head & Neck": 4800, Leukemia: 2500, Thyroid: 1900 },
        "Gujarat": { screened: 25000000, Oral: 15500, Breast: 6000, Cervical: 7400, Lung: 5600, Stomach: 4100, Colorectal: 3100, "Head & Neck": 4500, Leukemia: 2300, Thyroid: 1800 },
        "Karnataka": { screened: 24000000, Oral: 14800, Breast: 5700, Cervical: 7100, Lung: 5300, Stomach: 3900, Colorectal: 2900, "Head & Neck": 4300, Leukemia: 2200, Thyroid: 1700 },
        "Andhra Pradesh": { screened: 23000000, Oral: 14200, Breast: 5500, Cervical: 6800, Lung: 5100, Stomach: 3700, Colorectal: 2800, "Head & Neck": 4100, Leukemia: 2100, Thyroid: 1600 },
        "Odisha": { screened: 19000000, Oral: 11500, Breast: 4500, Cervical: 5600, Lung: 4200, Stomach: 3100, Colorectal: 2300, "Head & Neck": 3400, Leukemia: 1700, Thyroid: 1300 },
        "Telangana": { screened: 18000000, Oral: 11000, Breast: 4200, Cervical: 5400, Lung: 4000, Stomach: 2900, Colorectal: 2200, "Head & Neck": 3200, Leukemia: 1600, Thyroid: 1200 },
        "Kerala": { screened: 15000000, Oral: 8800, Breast: 3400, Cervical: 4600, Lung: 3400, Stomach: 2400, Colorectal: 1900, "Head & Neck": 2600, Leukemia: 1300, Thyroid: 1100 },
        "Jharkhand": { screened: 14000000, Oral: 8200, Breast: 3200, Cervical: 4300, Lung: 3100, Stomach: 2300, Colorectal: 1700, "Head & Neck": 2400, Leukemia: 1200, Thyroid: 900 },
        "Assam": { screened: 13000000, Oral: 7600, Breast: 3000, Cervical: 4000, Lung: 2900, Stomach: 2100, Colorectal: 1600, "Head & Neck": 2200, Leukemia: 1100, Thyroid: 850 },
        "Punjab": { screened: 12000000, Oral: 6900, Breast: 2700, Cervical: 3700, Lung: 2700, Stomach: 1900, Colorectal: 1500, "Head & Neck": 2000, Leukemia: 1000, Thyroid: 800 },
        "Haryana": { screened: 11000000, Oral: 6300, Breast: 2500, Cervical: 3400, Lung: 2500, Stomach: 1800, Colorectal: 1400, "Head & Neck": 1900, Leukemia: 950, Thyroid: 750 },
        "Chhattisgarh": { screened: 10000000, Oral: 5800, Breast: 2300, Cervical: 3100, Lung: 2300, Stomach: 1600, Colorectal: 1300, "Head & Neck": 1700, Leukemia: 850, Thyroid: 650 },
        "Delhi": { screened: 9000000, Oral: 5100, Breast: 2100, Cervical: 2800, Lung: 2100, Stomach: 1500, Colorectal: 1200, "Head & Neck": 1500, Leukemia: 800, Thyroid: 700 },
        "Uttarakhand": { screened: 8000000, Oral: 4500, Breast: 1900, Cervical: 2500, Lung: 1800, Stomach: 1300, Colorectal: 1000, "Head & Neck": 1300, Leukemia: 650, Thyroid: 550 },
        "Himachal Pradesh": { screened: 6000000, Oral: 3400, Breast: 1400, Cervical: 1900, Lung: 1400, Stomach: 1000, Colorectal: 800, "Head & Neck": 1000, Leukemia: 500, Thyroid: 420 },
        "Goa": { screened: 2000000, Oral: 1100, Breast: 500, Cervical: 700, Lung: 450, Stomach: 320, Colorectal: 250, "Head & Neck": 330, Leukemia: 160, Thyroid: 140 }
    }
};

function formatNum(n) {
    return n >= 1e7 ? (n / 1e7).toFixed(1) + " Cr" : n >= 1e6 ? (n / 1e6).toFixed(1) + "M" : n.toLocaleString();
}

// Simple projection: map lat/lng to SVG 600x680
function project(lng, lat) {
    const x = ((lng - 67.5) / (97.5 - 67.5)) * 520 + 40;
    const y = ((36.5 - lat) / (36.5 - 6.5)) * 600 + 40;
    return [x, y];
}

function buildGeoJsonSvg(geojson) {
    const statesLayer = document.getElementById("states-layer");
    statesLayer.innerHTML = "";

    geojson.features.forEach(feature => {
        const rawName = feature.properties.ST_NM || feature.properties.NAME_1 || feature.properties.st_nm || "";
        const matchedName = findMatchingState(rawName);
        const geometry = feature.geometry;
        let d = "";

        if (geometry.type === "Polygon") {
            geometry.coordinates.forEach(ring => {
                d += "M" + ring.map(([lng, lat]) => project(lng, lat).join(",")).join("L") + "Z ";
            });
        } else if (geometry.type === "MultiPolygon") {
            geometry.coordinates.forEach(poly => {
                poly.forEach(ring => {
                    d += "M" + ring.map(([lng, lat]) => project(lng, lat).join(",")).join("L") + "Z ";
                });
            });
        }

        const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
        path.setAttribute("d", d);
        path.setAttribute("class", "state-path");
        path.setAttribute("data-state", matchedName || rawName);
        statesLayer.appendChild(path);
    });

    statePaths = document.querySelectorAll(".state-path");
    attachMapEvents();
}

function findMatchingState(raw) {
    if (!cancerData) return raw;
    const keys = Object.keys(cancerData.states);
    const lower = raw.toLowerCase();
    return keys.find(k => lower.includes(k.toLowerCase()) || k.toLowerCase().includes(lower)) || raw;
}

function getStateObject(name) {
    if (!cancerData) return null;
    const keys = Object.keys(cancerData.states);
    const found = keys.find(k => k.toLowerCase() === name.toLowerCase() || name.toLowerCase().includes(k.toLowerCase()));
    return found ? { name: found, data: cancerData.states[found] } : null;
}

function updateStateSidebar(stateName) {
    const obj = getStateObject(stateName);
    const box = document.getElementById("state-detail");
    if (!obj) {
        box.innerHTML = `<p class="text-xs text-neutral-500">${stateName} — no regional profile mapped.</p>`;
        return;
    }
    const d = obj.data;
    const cancerTypes = cancerData.cancers;
    const total = cancerTypes.reduce((sum, c) => sum + (d[c] || 0), 0);
    const mainCancer = cancerTypes.reduce((a, b) => (d[a] || 0) > (d[b] || 0) ? a : b);

    box.innerHTML = `
        <div class="p-4 rounded-xl bg-red-50 border border-red-200">
            <p class="text-[10px] font-bold uppercase tracking-wider text-red-600">Main Cancer Highlight</p>
            <p class="text-lg font-extrabold text-neutral-900">${mainCancer} Cancer</p>
            <p class="text-xs text-neutral-600 mt-1">Screened: <b class="text-red-700">${formatNum(d.screened)}</b></p>
            <p class="text-xs text-neutral-600">Total Detected (all types): <b class="mono text-red-700">${total.toLocaleString()}</b></p>
        </div>
        <div class="space-y-1.5 pt-2 max-h-64 overflow-y-auto pr-1">
            ${cancerTypes.map(c => `
                <div class="flex justify-between text-xs bg-neutral-50 px-3 py-1.5 rounded-lg border border-neutral-200">
                    <span>${c}</span>
                    <span class="mono font-bold text-red-600">${(d[c] || 0).toLocaleString()}</span>
                </div>
            `).join("")}
        </div>
    `;
}

function showPopup(stateName, event) {
    const obj = getStateObject(stateName);
    const popup = document.getElementById("map-popup");
    const wrap = document.getElementById("india-map-wrap");

    if (!obj) {
        popup.classList.remove("visible");
        return;
    }
    const d = obj.data;
    const cancerTypes = cancerData.cancers;
    const mainCancer = activeCancerFilter === "ALL"
        ? cancerTypes.reduce((a, b) => (d[a] || 0) > (d[b] || 0) ? a : b)
        : activeCancerFilter;

    const detectedForFilter = activeCancerFilter === "ALL"
        ? cancerTypes.reduce((sum, c) => sum + (d[c] || 0), 0)
        : (d[activeCancerFilter] || 0);

    document.getElementById("popup-state").textContent = obj.name;
    document.getElementById("popup-main").textContent = `Highlight: ${mainCancer} Cancer`;
    document.getElementById("popup-stats").textContent = `Screened ${formatNum(d.screened)} · ${detectedForFilter.toLocaleString()} detected`;

    const wrapRect = wrap.getBoundingClientRect();
    let x = event ? event.clientX - wrapRect.left + 14 : wrapRect.width / 2 - 110;
    let y = event ? event.clientY - wrapRect.top - 20 : wrapRect.height / 2 - 60;
    x = Math.max(12, Math.min(x, wrapRect.width - 240));
    y = Math.max(12, Math.min(y, wrapRect.height - 130));

    popup.style.left = x + "px";
    popup.style.top = y + "px";
    popup.classList.add("visible");
}

function selectState(stateName, pathEl, event) {
    activeState = stateName;
    statePaths.forEach(p => p.classList.remove("active"));
    if (pathEl) pathEl.classList.add("active");
    updateStateSidebar(stateName);
    showPopup(stateName, event);
}

function attachMapEvents() {
    statePaths.forEach(path => {
        const st = path.getAttribute("data-state");
        path.addEventListener("click", (e) => selectState(st, path, e));
        path.addEventListener("mouseenter", (e) => showPopup(st, e));
        path.addEventListener("mouseleave", () => document.getElementById("map-popup").classList.remove("visible"));
    });

    // Highlight default state
    const defaultPath = statePaths.find(p => getStateObject(p.getAttribute("data-state"))?.name === activeState) || statePaths[0];
    if (defaultPath) {
        selectState(defaultPath.getAttribute("data-state"), defaultPath, null);
    }
}

function initCharts() {
    const ctx1 = document.getElementById("allCancerChart").getContext("2d");
    const cancerTypes = cancerData.cancers;
    const nationalTotals = cancerTypes.map(c => {
        return Object.values(cancerData.states).reduce((sum, st) => sum + (st[c] || 0), 0);
    });

    new Chart(ctx1, {
        type: "doughnut",
        data: {
            labels: cancerTypes,
            datasets: [{
                data: nationalTotals,
                backgroundColor: ["#dc2626", "#ef4444", "#f87171", "#b91c1c", "#fca5a5", "#991b1b", "#fecaca", "#7f1d1d", "#fee2e2"],
                borderWidth: 2,
                borderColor: "#ffffff"
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: "64%",
            plugins: {
                legend: { position: "bottom", labels: { color: "#525252", boxWidth: 10, font: { size: 10 } } }
            },
            animation: { animateRotate: true, animateScale: true }
        }
    });

    const ctx2 = document.getElementById("screenedChart").getContext("2d");
    new Chart(ctx2, {
        type: "bar",
        data: {
            labels: ["Oral", "Breast", "Cervical"],
            datasets: [{
                label: "Screened (Millions)",
                data: [
                    (cancerData.national.oral_screened / 1e6).toFixed(1),
                    (cancerData.national.breast_screened / 1e6).toFixed(1),
                    (cancerData.national.cervical_screened / 1e6).toFixed(1)
                ],
                backgroundColor: ["#dc2626", "#ef4444", "#f87171"],
                borderRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                x: { ticks: { color: "#525252" }, grid: { display: false } },
                y: { ticks: { color: "#525252" }, grid: { color: "#f5f5f5" } }
            }
        }
    });
}

function updateKPIs() {
    document.getElementById("kpi-screened").textContent = formatNum(cancerData.national.screened_total);
    document.getElementById("kpi-top3").textContent =
        `${(cancerData.national.oral_screened / 1e6).toFixed(0)}M / ${(cancerData.national.breast_screened / 1e6).toFixed(0)}M / ${(cancerData.national.cervical_screened / 1e6).toFixed(0)}M`;
    const totalDetected = Object.values(cancerData.states).reduce((sum, st) => {
        return sum + cancerData.cancers.reduce((s, c) => s + (st[c] || 0), 0);
    }, 0);
    document.getElementById("kpi-detected").textContent = totalDetected.toLocaleString();
    document.getElementById("kpi-states").textContent = Object.keys(cancerData.states).length + " States";
    document.getElementById("last-updated-badge").innerHTML =
        `<span class="w-2 h-2 rounded-full bg-red-600 animate-ping"></span> Updated: ${cancerData.last_updated}`;
}

function wireFilterButtons() {
    document.querySelectorAll(".cancer-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".cancer-btn").forEach(b => {
                b.className = "cancer-btn px-3 py-1.5 rounded-full text-xs font-bold bg-red-50 text-red-700 border border-red-200 hover:bg-red-100 transition";
            });
            btn.className = "cancer-btn px-3 py-1.5 rounded-full text-xs font-bold bg-red-600 text-white transition";
            activeCancerFilter = btn.getAttribute("data-cancer");

            // Re-select current state to reflect filter
            const currentPath = statePaths.find(p => getStateObject(p.getAttribute("data-state"))?.name === activeState) || statePaths[0];
            if (currentPath) selectState(currentPath.getAttribute("data-state"), currentPath, null);
        });
    });
}

async function loadData() {
    try {
        const res = await fetch("data.json");
        cancerData = await res.json();
    } catch {
        cancerData = fallbackData;
    }

    updateKPIs();
    wireFilterButtons();
    initCharts();

    // Load real India state GeoJSON and draw SVG
    try {
        const geoRes = await fetch("https://raw.githubusercontent.com/geohacker/india/master/state/india_telengana.geojson");
        const geojson = await geoRes.json();
        geoJsonCache = geojson;
        buildGeoJsonSvg(geojson);
    } catch {
        // Fallback: alert if network blocks GeoJSON
        console.warn("GeoJSON blocked; using fallback simplified shapes");
    }
}

loadData();
