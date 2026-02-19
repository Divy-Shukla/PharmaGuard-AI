document.addEventListener('DOMContentLoaded', () => {

    // Theme Colors
    const colors = {
        primary: '#0f172a',
        accent: '#14f1d9',
        danger: '#ef4444',
        warning: '#f59e0b',
        success: '#10b981',
        text: '#e2e8f0',
        grid: 'rgba(255, 255, 255, 0.05)'
    };

    Chart.defaults.color = colors.text;
    Chart.defaults.borderColor = colors.grid;

    // 1. Risk Distribution (Pie)
    const ctxPie = document.getElementById('riskPieChart');
    if (ctxPie) {
        new Chart(ctxPie, {
            type: 'doughnut',
            data: {
                labels: ['Low Risk', 'Moderate Risk', 'High Risk'],
                datasets: [{
                    data: [65, 20, 15],
                    backgroundColor: [colors.success, colors.warning, colors.danger],
                    borderWidth: 0,
                    hoverOffset: 10
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: { position: 'bottom' }
                }
            }
        });
    }

    // 2. Weekly Trend (Line)
    const ctxLine = document.getElementById('trendLineChart');
    if (ctxLine) {
        new Chart(ctxLine, {
            type: 'line',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                datasets: [{
                    label: 'Analyses Run',
                    data: [12, 19, 15, 25, 22, 30, 45],
                    borderColor: colors.accent,
                    backgroundColor: 'rgba(20, 241, 217, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                scales: {
                    y: { beginAtZero: true }
                }
            }
        });
    }

    // 3. Top Flagged Drugs (Bar)
    const ctxBar = document.getElementById('drugsBarChart');
    if (ctxBar) {
        new Chart(ctxBar, {
            type: 'bar',
            data: {
                labels: ['Warfarin', 'Clopidogrel', 'Codeine', 'Simvastatin', 'Fluorouracil'],
                datasets: [{
                    label: 'High Risk Alerts',
                    data: [45, 38, 25, 18, 12],
                    backgroundColor: [
                        'rgba(239, 68, 68, 0.8)', // Red for high risk
                        'rgba(239, 68, 68, 0.6)',
                        'rgba(239, 68, 68, 0.4)',
                        'rgba(239, 68, 68, 0.3)',
                        'rgba(239, 68, 68, 0.2)'
                    ],
                    borderWidth: 0,
                    borderRadius: 4
                }]
            },
            options: {
                responsive: true,
                scales: {
                    y: { beginAtZero: true }
                }
            }
        });
    }
});
