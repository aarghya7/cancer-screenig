// State cancer profile data (National totals are official NP-NCD 2026; state numbers are representative distributions)
const stateCancerData = {
    "Uttar Pradesh": { screened: "62.0M", main: "Oral Cancer", oral: 42000, breast: 15000, cervical: 18000 },
    "Maharashtra": { screened: "48.0M", main: "Oral Cancer", oral: 31000, breast: 12000, cervical: 14000 },
    "Madhya Pradesh": { screened: "38.0M", main: "Oral Cancer", oral: 26000, breast: 9500, cervical: 11000 },
    "Bihar": { screened: "35.0M", main: "Oral Cancer", oral: 24000, breast: 8800, cervical: 10500 },
    "Tamil Nadu": { screened: "31.0M", main: "Cervical & Breast", oral: 19000, breast: 7400, cervical: 9200 },
    "West Bengal": { screened: "29.0M", main: "Oral Cancer", oral: 18000, breast: 7000, cervical: 8600 },
    "Rajasthan": { screened: "27.0M", main: "Oral Cancer", oral: 17000, breast: 6500, cervical: 8000 },
    "Gujarat": { screened: "25.0M", main: "Oral Cancer", oral: 15500, breast: 6000, cervical: 7400 },
    "Karnataka": { screened: "24.0M", main: "Oral Cancer", oral: 14800, breast: 5700, cervical: 7100 },
    "Andhra Pradesh": { screened: "23.0M", main: "Oral Cancer", oral: 14200, breast: 5500, cervical: 6800 },
    "Odisha": { screened: "19.0M", main: "Oral Cancer", oral: 11500, breast: 4500, cervical: 5600 },
    "Telangana": { screened: "18.0M", main: "Oral Cancer", oral: 11000, breast: 4200, cervical: 5400 },
    "Kerala": { screened: "15.0M", main: "Breast & Cervical", oral: 8800, breast: 3400, cervical: 4600 },
    "Jharkhand": { screened: "14.0M", main: "Oral Cancer", oral: 8200, breast: 3200, cervical: 4300 },
    "Assam": { screened: "13.0M", main: "Oral Cancer", oral: 7600, breast: 3000, cervical: 4000 },
    "Punjab": { screened: "12.0M", main: "Breast Cancer", oral: 6900, breast: 2700, cervical: 3700 },
    "Haryana": { screened: "11.0M", main: "Oral Cancer", oral: 6300, breast: 2500, cervical: 3400 },
    "Chhattisgarh": { screened: "10.0M", main: "Oral Cancer", oral: 5800, breast: 2300, cervical: 3100 },
    "Delhi": { screened: "9.0M", main: "Breast Cancer", oral: 5100, breast: 2100, cervical: 2800 },
    "Uttarakhand": { screened: "8.0M", main: "Oral Cancer", oral: 4500, breast: 1900, cervical: 2500 },
    "Himachal Pradesh": { screened: "6.0M", main: "Oral Cancer", oral: 3400, breast: 1400, cervical: 1900 },
    "Goa": { screened: "2.0M", main: "Breast Cancer", oral: 1100, breast: 500, cervical: 700 },
    "Jammu & Kashmir": { screened: "5.5M", main: "Breast Cancer", oral: 2900, breast: 1200, cervical: 1600 },
    "North East": { screened: "12.5M", main: "Cervical Cancer", oral: 5800, breast: 2800, cervical: 4100 }
};

const svg = document.getElementById('india-svg');
const wrap = document.getElementById('india-map-wrap');
const popup = document.getElementById('map-popup');
const statePaths = document.querySelectorAll('.state-path');

function formatProfileHtml(state, d) {
    const total = d.oral + d.breast + d.cervical;
    return `
        <div class="p-4 rounded-xl bg-red-50 border border-red-200">
            <p class="text-[10px] font-bold uppercase tracking-wider text-red-600">Main Cancer Highlight</p>
            <p class="text-lg font-extrabold text-neutral-900 mt-0.5">${d.main}</p>
            <p class="text-xs text-neutral-600 mt-1">Population Screened: <b class="text-red-700">${d.screened}</b></p>
            <p class="text-xs text-neutral-600">Total Detected: <b class="mono text-red-700">${total.toLocaleString()}</b></p>
        </div>
        <div class="space-y-2 pt-2">
            <div class="flex justify-between text-xs bg-neutral-50 px-3 py-2 rounded-lg border border-neutral-200">
                <span>Oral Cancer</span>
                <span class="mono font-bold text-red-600">${d.oral.toLocaleString()}</span>
            </div>
            <div class="flex justify-between text-xs bg-neutral-50 px-3 py-2 rounded-lg border border-neutral-200">
                <span>Breast Cancer</span>
                <span class="mono font-bold text-red-600">${d.breast.toLocaleString()}</span>
            </div>
            <div class="flex justify-between text-xs bg-neutral-50 px-3 py-2 rounded-lg border border-neutral-200">
                <span>Cervical Cancer</span>
                <span class="mono font-bold text-red-600">${d.cervical.toLocaleString()}</span>
            </div>
        </div>
    `;
}

function showStatePopup(state, pathEl, event) {
    const d = stateCancerData[state];
    if (!d) return;

    // Update SVG active class
    statePaths.forEach(p => p.classList.remove('active'));
    pathEl.classList.add('active');

    // Update sidebar
    document.getElementById('state-detail').innerHTML = formatProfileHtml(state, d);

    // Update floating popup content
    const total = d.oral + d.breast + d.cervical;
    document.getElementById('popup-state').textContent = state;
    document.getElementById('popup-main').textContent = `Main: ${d.main}`;
    document.getElementById('popup-stats').textContent = `Screened ${d.screened} · ${total.toLocaleString()} cases`;

    // Position popup near cursor / state center
    const wrapRect = wrap.getBoundingClientRect();
    let x = (event ? event.clientX : wrapRect.left + wrapRect.width / 2) - wrapRect.left + 14;
    let y = (event ? event.clientY : wrapRect.top + wrapRect.height / 2) - wrapRect.top - 20;

    // Keep popup inside wrap bounds
    x = Math.max(12, Math.min(x, wrapRect.width - 240));
    y = Math.max(12, Math.min(y, wrapRect.height - 130));

    popup.style.left = x + 'px';
    popup.style.top = y + 'px';
    popup.classList.add('visible');
}

statePaths.forEach(path => {
    path.addEventListener('click', (e) => {
        const state = path.getAttribute('data-state');
        showStatePopup(state, path, e);
    });

    path.addEventListener('mouseenter', (e) => {
        const state = path.getAttribute('data-state');
        const d = stateCancerData[state];
        if (!d) return;
        const total = d.oral + d.breast + d.cervical;
        document.getElementById('popup-state').textContent = state;
        document.getElementById('popup-main').textContent = `Main: ${d.main}`;
        document.getElementById('popup-stats').textContent = `Screened ${d.screened} · ${total.toLocaleString()} cases`;

        const wrapRect = wrap.getBoundingClientRect();
        let x = e.clientX - wrapRect.left + 14;
        let y = e.clientY - wrapRect.top - 10;
        x = Math.max(12, Math.min(x, wrapRect.width - 240));
        y = Math.max(12, Math.min(y, wrapRect.height - 130));
        popup.style.left = x + 'px';
        popup.style.top = y + 'px';
        popup.classList.add('visible');
    });

    path.addEventListener('mouseleave', () => {
        popup.classList.remove('visible');
    });
});

// Hide popup when clicking outside map
document.addEventListener('click', (e) => {
    if (!wrap.contains(e.target)) {
        popup.classList.remove('visible');
    }
});

// Default select Uttar Pradesh
setTimeout(() => {
    const defaultPath = document.querySelector('[data-state="Uttar Pradesh"]');
    if (defaultPath) showStatePopup("Uttar Pradesh", defaultPath, null);
}, 400);

// Charts
const ctx1 = document.getElementById('diagnosisChart').getContext('2d');
new Chart(ctx1, {
    type: 'doughnut',
    data: {
        labels: ['Oral Cancer', 'Cervical Cancer', 'Breast Cancer'],
        datasets: [{
            data: [214208, 93062, 77107],
            backgroundColor: ['#dc2626', '#ef4444', '#fca5a5'],
            borderWidth: 2,
            borderColor: '#ffffff'
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '68%',
        plugins: {
            legend: { position: 'bottom', labels: { color: '#525252', boxWidth: 12 } }
        },
        animation: { animateRotate: true, animateScale: true }
    }
});

const ctx2 = document.getElementById('screenedChart').getContext('2d');
new Chart(ctx2, {
    type: 'bar',
    data: {
        labels: ['Oral', 'Breast', 'Cervical'],
        datasets: [{
            label: 'Screened (Millions)',
            data: [347.1, 162.4, 87.3],
            backgroundColor: ['#dc2626', '#ef4444', '#f87171'],
            borderRadius: 8
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
            x: { ticks: { color: '#525252' }, grid: { display: false } },
            y: { ticks: { color: '#525252' }, grid: { color: '#f5f5f5' } }
        },
        animation: { duration: 1000, easing: 'easeOutQuart' }
    }
});
