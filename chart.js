//  BIỂU ĐỒ CÔNG VIỆC (DOUGHNUT CHART) 
let taskChart = null;

function updateChart(completed, pending) {
    const canvas = document.getElementById('taskChart');
    if (!canvas) return; 

    const ctx = canvas.getContext('2d');
    if (taskChart) {
        taskChart.destroy();
    }
    
    let chartData = [completed, pending];
    let chartColors = ['#4ade80', '#f87171'];
    let chartLabels = ['Đã xong', 'Chưa xong'];

    if (completed === 0 && pending === 0) {
        chartData = [1]; // Cho 1 vòng tròn full
        chartColors = ['#e9e9e7']; // Màu xám nhạt
        chartLabels = ['Chưa có dữ liệu'];
    }

    const data = {
        labels: chartLabels,
        datasets: [{
            data: chartData,
            backgroundColor: chartColors,
            hoverOffset: 4,
            borderWidth: 0 
        }]
    };

    const config = {
        type: 'doughnut', 
        data: data,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: { color: '#787774' }
                }
            }
        }
    };

    taskChart = new Chart(ctx, config);
}

// BIỂU ĐỒ HIỆU SUẤT TUẦN (BAR CHART)
let weeklyChart = null;

function renderWeeklyChart() {
    const canvas = document.getElementById('weeklyChart');
    if (!canvas) return; 

    const ctxWeekly = canvas.getContext('2d');
    if (weeklyChart) {
        weeklyChart.destroy();
    }

    const weeklyData = JSON.parse(localStorage.getItem('weekly_work_stats')) || [0, 0, 0, 0, 0, 0, 0];

    const dataWeekly = {
        labels: ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'],
        datasets: [{
            label: 'Thời gian làm (phút)',
            data: weeklyData, 
            backgroundColor: '#4ade80',
            borderRadius: 6,
            maxBarThickness: 35, 
            barPercentage: 0.6   
        }]
    };

    const configWeekly = {
        type: 'bar',
        data: dataWeekly,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: { stepSize: 5 }
                }
            },
            plugins: {
                legend: { position: 'top' }
            }
        }
    };

    weeklyChart = new Chart(ctxWeekly, configWeekly);
}

document.addEventListener("DOMContentLoaded", () => {
    renderWeeklyChart();
    
    if (typeof updateStats === 'function') {
        updateStats();
    }
});