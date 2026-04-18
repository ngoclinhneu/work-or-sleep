// MODULE POMODORO LOGIC 
let timeLeft;
let timerId = null;
let isWorkTime = true;
let isRunning = false;

const timerDisplay = document.getElementById('timer-display');
const btnStart = document.getElementById('btn-start-timer');
const btnReset = document.getElementById('btn-reset-timer');
const statusTitle = document.getElementById('pomodoro-status');
const workInput = document.getElementById('work-input');
const breakInput = document.getElementById('break-input');

function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

function updateUI() {
    timerDisplay.textContent = formatTime(timeLeft);
    if (isWorkTime) {
        statusTitle.textContent = "LÀM VIỆC NÀO!";
        statusTitle.style.color = "var(--accent-color)"; 
        timerDisplay.style.color = "var(--accent-color)";
    } else {
        statusTitle.textContent = "NGHỈ NGƠI THÔI";
        statusTitle.style.color = "#4ade80"; 
        timerDisplay.style.color = "#4ade80";
    }
}

function startTimer() {
    if (isRunning) {
        clearInterval(timerId);
        isRunning = false;
        btnStart.textContent = "Tiếp tục";
        btnStart.style.backgroundColor = "var(--text-main)";
    } else {
        if (timeLeft === undefined || timeLeft === null) {
            const minutes = isWorkTime ? parseInt(workInput.value) : parseInt(breakInput.value);
            timeLeft = minutes * 60;
        }
        isRunning = true;
        btnStart.textContent = "Tạm dừng";
        btnStart.style.backgroundColor = "#787774";
        workInput.disabled = true;
        breakInput.disabled = true;

        timerId = setInterval(() => {
            timeLeft--;
            updateUI();
            if (timeLeft <= 0) {
                clearInterval(timerId);
                isRunning = false;

                if (isWorkTime) {
                    saveWorkMinutes(parseInt(workInput.value));
                }

                isWorkTime = !isWorkTime;
                const nextMins = isWorkTime ? parseInt(workInput.value) : parseInt(breakInput.value);
                timeLeft = nextMins * 60;
                alert(isWorkTime ? "Hết giờ nghỉ! Quay lại làm việc nào." : "Xong việc rồi! Nghỉ ngơi chút đi.");
                updateUI();
                startTimer(); 
            }
        }, 1000);
    }
}

// lưu số phút vào localStorage
function saveWorkMinutes(mins) {
    let stats = JSON.parse(localStorage.getItem('weekly_work_stats')) || [0, 0, 0, 0, 0, 0, 0];
    const today = new Date().getDay(); 
    
    stats[today] += mins; 
    localStorage.setItem('weekly_work_stats', JSON.stringify(stats));
    
    if (typeof renderWeeklyChart === 'function') {
        renderWeeklyChart();
    }
}
function resetTimer() {
    clearInterval(timerId);
    isRunning = false;
    isWorkTime = true;
    workInput.disabled = false;
    breakInput.disabled = false;
    timeLeft = parseInt(workInput.value) * 60;
    btnStart.textContent = "Bắt đầu";
    btnStart.style.backgroundColor = "var(--text-main)";
    updateUI();
}

workInput.addEventListener('input', () => {
    if (!isRunning && isWorkTime) {
        timeLeft = parseInt(workInput.value) * 60;
        timerDisplay.textContent = formatTime(timeLeft);
    }
});

btnStart.addEventListener('click', startTimer);
btnReset.addEventListener('click', resetTimer);

timeLeft = parseInt(workInput.value) * 60;
updateUI();