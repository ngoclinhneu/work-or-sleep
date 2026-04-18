// QUẢN LÝ CHUYỂN ĐỔI TAB
const toolBtns = document.querySelectorAll('.tool-btn');
const tabContents = document.querySelectorAll('.tab-content');
const taskDeadlineInput = document.getElementById('task-deadline');
toolBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        const targetId = this.getAttribute('data-target');
        if (targetId) {
            toolBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            tabContents.forEach(tab => tab.style.display = 'none');
            const targetTab = document.getElementById(targetId);
            if (targetTab) targetTab.style.display = 'block';
        }
    });
});

// LOGIC QUẢN LÝ CÔNG VIỆC 
let tasks = JSON.parse(localStorage.getItem('tech_tasks')) || [];

const taskInput = document.getElementById('task-input');
const btnAddTask = document.getElementById('btn-add-task');
const taskList = document.getElementById('task-list');
const statTotal = document.getElementById('stat-total');
const statCompleted = document.getElementById('stat-completed');
const statPending = document.getElementById('stat-pending');

function saveTasks() {
    localStorage.setItem('tech_tasks', JSON.stringify(tasks));
    updateStats();
}

function renderTasks() {
    taskList.innerHTML = ''; 
    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.className = `task-item ${task.completed ? 'completed' : ''}`;
        
        const dateDisplay = task.deadline ? `<small style="color: var(--text-muted); margin-left: 10px;"> ${task.deadline}</small>` : '';
        
        li.innerHTML = `
            <div class="task-info" onclick="toggleTask(${index})" style="cursor:pointer; flex:1; display:flex; gap:10px; align-items:center;">
                <input type="checkbox" ${task.completed ? 'checked' : ''} style="pointer-events:none;">
                <span class="task-text">${task.text} ${dateDisplay}</span>
            </div>
            <button class="delete-btn" onclick="deleteTask(${index}); event.stopPropagation();">Xóa</button>
        `;
        taskList.appendChild(li);
    });
    updateStats();
}

function addTask() {
    const text = taskInput.value.trim();
    const deadline = taskDeadlineInput.value; 
    
    if (text !== '') {
        tasks.push({ text: text, completed: false, deadline: deadline }); 
        saveTasks();         
        renderTasks();       
        renderCalendar(); 
        
        taskInput.value = '';
        taskDeadlineInput.value = '';
    }
}

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed; 
    saveTasks();
    renderTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1); 
    saveTasks();
    renderTasks();
}

function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter(task => task.completed === true).length;
    const pending = total - completed;

    statTotal.textContent = total;
    statCompleted.textContent = completed;
    statPending.textContent = pending;
    if (typeof updateChart === 'function') {
        updateChart(completed, pending);
    }
}

btnAddTask.addEventListener('click', addTask);
taskInput.addEventListener('keypress', function(e) { if (e.key === 'Enter') addTask(); });

renderTasks();

// LỊCH DEADLINE
const calendarGrid = document.getElementById('calendar-grid');
const calendarHeader = document.getElementById('calendar-header');
const tooltip = document.getElementById('deadline-tooltip');

const deadlines = {
    "2026-04-18": "Nộp bài tập lớn Thiết kế Web",
    "2026-04-20": "Báo cáo tiến độ",
    "2026-04-25": "Kiểm tra Cuối kỳ"
};

function renderCalendar() {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();
    
    calendarHeader.textContent = `THÁNG ${month + 1} / ${year}`;
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    
    const headerCells = calendarGrid.querySelectorAll('div[style*="color"]');
    calendarGrid.innerHTML = '';
    headerCells.forEach(cell => calendarGrid.appendChild(cell));

    for (let i = 0; i < firstDay; i++) calendarGrid.appendChild(document.createElement('div'));

    for (let day = 1; day <= daysInMonth; day++) {
        const dayEl = document.createElement('div');
        dayEl.textContent = day;
        dayEl.className = 'calendar-day';
        const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        
        if (day === now.getDate()) dayEl.classList.add('today');
        
        const tasksOnThisDay = tasks.filter(t => t.deadline === dateStr && !t.completed);
        
        if (deadlines[dateStr] || tasksOnThisDay.length > 0) {
            dayEl.classList.add('has-deadline');
            dayEl.onmouseenter = (e) => {
                
                let tooltipContent = "";
                if (tasksOnThisDay.length > 0) {
                    tooltipContent = tasksOnThisDay.map(t => " " + t.text).join('<br>');
                } else {
                    tooltipContent = deadlines[dateStr];
                }

                tooltip.innerHTML = tooltipContent; 
                tooltip.style.display = 'block';
                tooltip.style.left = `${e.clientX - 60}px`; 
                tooltip.style.top = `${e.clientY - 40}px`;
            };
            dayEl.onmouseleave = () => tooltip.style.display = 'none';
        }
        calendarGrid.appendChild(dayEl);
    }
}
renderCalendar();