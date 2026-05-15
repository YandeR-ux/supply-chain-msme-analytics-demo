const palette = {
  blue: '#0a8fdc',
  blueDark: '#063c70',
  orange: '#ff7a1a',
  yellow: '#ffc247',
  green: '#18a058',
  red: '#ef4444',
  purple: '#7c3aed',
  grid: 'rgba(113,128,150,.18)',
  text: '#42526b'
};

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
const commonOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { labels: { boxWidth: 10, boxHeight: 10, color: palette.text, font: { family: 'Inter', weight: 700 } } },
    tooltip: { backgroundColor: '#071d36', padding: 12, titleFont: { family: 'Inter', weight: 800 }, bodyFont: { family: 'Inter' } }
  },
  scales: {
    x: { grid: { display: false }, ticks: { color: palette.text, font: { family: 'Inter', weight: 700 } } },
    y: { grid: { color: palette.grid }, ticks: { color: palette.text, font: { family: 'Inter' } }, beginAtZero: true }
  }
};

function makeGradient(ctx, colorA, colorB) {
  const gradient = ctx.createLinearGradient(0, 0, 0, 260);
  gradient.addColorStop(0, colorA);
  gradient.addColorStop(1, colorB);
  return gradient;
}

function initCharts() {
  const mini = document.getElementById('miniChart');
  if (mini) {
    new Chart(mini, {
      type: 'line',
      data: {
        labels: ['M', 'T', 'W', 'T', 'F', 'S'],
        datasets: [{
          label: 'Supply score',
          data: [72, 78, 74, 88, 84, 94],
          borderColor: '#fff',
          backgroundColor: 'rgba(255,255,255,.22)',
          tension: .42,
          fill: true,
          pointBackgroundColor: '#fff',
          pointRadius: 3
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false }, tooltip: { enabled: false } },
        scales: { x: { display: false }, y: { display: false } }
      }
    });
  }

  const demandCtx = document.getElementById('demandInventoryChart');
  if (demandCtx) {
    new Chart(demandCtx, {
      type: 'line',
      data: {
        labels: months,
        datasets: [
          { label: 'Demand forecast', data: [42, 48, 51, 58, 64, 72], borderColor: palette.blue, backgroundColor: 'rgba(10,143,220,.11)', fill: true, tension: .36, borderWidth: 3 },
          { label: 'Available inventory', data: [62, 57, 54, 50, 45, 39], borderColor: palette.orange, backgroundColor: 'rgba(255,122,26,.10)', fill: true, tension: .36, borderWidth: 3 }
        ]
      },
      options: commonOptions
    });
  }

  const stockCtx = document.getElementById('stockRiskChart');
  if (stockCtx) {
    new Chart(stockCtx, {
      type: 'doughnut',
      data: {
        labels: ['Healthy', 'Reorder soon', 'Excess', 'Stockout'],
        datasets: [{ data: [58, 21, 14, 7], backgroundColor: [palette.green, palette.yellow, palette.purple, palette.red], borderWidth: 0, hoverOffset: 8 }]
      },
      options: { responsive: true, maintainAspectRatio: false, cutout: '68%', plugins: commonOptions.plugins }
    });
  }

  const vendorCtx = document.getElementById('vendorChart');
  if (vendorCtx) {
    new Chart(vendorCtx, {
      type: 'bar',
      data: {
        labels: ['Apex', 'Bharat', 'Nova', 'Prime', 'Zen'],
        datasets: [{ label: 'Vendor score', data: [92, 86, 81, 73, 68], backgroundColor: [palette.blue, palette.green, palette.yellow, palette.orange, palette.red], borderRadius: 10 }]
      },
      options: { ...commonOptions, plugins: { ...commonOptions.plugins, legend: { display: false } }, indexAxis: 'y' }
    });
  }

  const purchaseCtx = document.getElementById('purchaseChart');
  if (purchaseCtx) {
    new Chart(purchaseCtx, {
      type: 'bar',
      data: {
        labels: ['Raw material', 'Packaging', 'Logistics', 'Spares', 'Subcontract'],
        datasets: [
          { label: 'Planned', data: [32, 9, 7, 5, 12], backgroundColor: 'rgba(10,143,220,.32)', borderRadius: 12 },
          { label: 'Actual', data: [35, 11, 8, 4, 14], backgroundColor: palette.blue, borderRadius: 12 }
        ]
      },
      options: commonOptions
    });
  }

  const turnoverCtx = document.getElementById('turnoverChart');
  if (turnoverCtx) {
    new Chart(turnoverCtx, {
      type: 'radar',
      data: {
        labels: ['Fast movers', 'A items', 'Reorder accuracy', 'Warehouse fill', 'Dead stock control'],
        datasets: [{ label: 'Current', data: [82, 76, 68, 91, 62], backgroundColor: 'rgba(10,143,220,.18)', borderColor: palette.blue, pointBackgroundColor: palette.blue }, { label: 'Target', data: [90, 88, 82, 95, 78], backgroundColor: 'rgba(255,122,26,.14)', borderColor: palette.orange, pointBackgroundColor: palette.orange }]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: commonOptions.plugins, scales: { r: { angleLines: { color: palette.grid }, grid: { color: palette.grid }, pointLabels: { color: palette.text, font: { family: 'Inter', weight: 700 } }, ticks: { display: false }, suggestedMin: 0, suggestedMax: 100 } } }
    });
  }

  const leadCtx = document.getElementById('leadTimeChart');
  if (leadCtx) {
    new Chart(leadCtx, {
      type: 'line',
      data: {
        labels: months,
        datasets: [
          { label: 'Apex Steel', data: [12, 11, 9, 9, 8, 7], borderColor: palette.blue, tension: .35, borderWidth: 3 },
          { label: 'Nova Pack', data: [6, 7, 8, 7, 6, 6], borderColor: palette.green, tension: .35, borderWidth: 3 },
          { label: 'Prime Logistics', data: [9, 10, 11, 10, 9, 8], borderColor: palette.orange, tension: .35, borderWidth: 3 }
        ]
      },
      options: commonOptions
    });
  }

  const dispatchCtx = document.getElementById('dispatchChart');
  if (dispatchCtx) {
    new Chart(dispatchCtx, {
      type: 'bar',
      data: {
        labels: ['Pending', 'Packed', 'In transit', 'Delivered', 'Delayed'],
        datasets: [{ label: 'Orders', data: [128, 94, 71, 362, 22], backgroundColor: [palette.yellow, palette.blue, palette.purple, palette.green, palette.red], borderRadius: 14 }]
      },
      options: { ...commonOptions, plugins: { ...commonOptions.plugins, legend: { display: false } } }
    });
  }
}

window.addEventListener('load', initCharts);
