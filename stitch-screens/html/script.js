// --- Study Schedule Logic ---

// Load schedules from localStorage or empty array
let studySchedules = JSON.parse(localStorage.getItem('studySchedules')) || [];

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    renderSchedules();
    // Set default date to today in the modal
    document.getElementById('plan-date').valueAsDate = new Date();
});

function openScheduleModal() {
    document.getElementById('schedule-modal').classList.remove('hidden');
}

function closeScheduleModal() {
    document.getElementById('schedule-modal').classList.add('hidden');
    document.getElementById('schedule-form').reset();
    document.getElementById('plan-date').valueAsDate = new Date();
}

function saveScheduleItem(e) {
    e.preventDefault();
    
    const newItem = {
        id: Date.now(),
        subject: document.getElementById('plan-subject').value,
        topic: document.getElementById('plan-topic').value,
        date: document.getElementById('plan-date').value,
        time: document.getElementById('plan-time').value,
        duration: document.getElementById('plan-duration').value,
        priority: document.getElementById('plan-priority').value,
        note: document.getElementById('plan-note').value,
        completed: false
    };

    studySchedules.push(newItem);
    // Sort by date and time
    studySchedules.sort((a, b) => new Date(a.date + 'T' + a.time) - new Date(b.date + 'T' + b.time));
    
    localStorage.setItem('studySchedules', JSON.stringify(studySchedules));
    
    renderSchedules();
    closeScheduleModal();
}

function toggleComplete(id) {
    const item = studySchedules.find(s => s.id === id);
    if (item) {
        item.completed = !item.completed;
        localStorage.setItem('studySchedules', JSON.stringify(studySchedules));
        renderSchedules();
    }
}

function deleteSchedule(id) {
    if(confirm('តើអ្នកចង់លុបផែនការនេះមែនទេ?')) {
        studySchedules = studySchedules.filter(s => s.id !== id);
        localStorage.setItem('studySchedules', JSON.stringify(studySchedules));
        renderSchedules();
    }
}

function getPriorityColor(priority) {
    switch(priority) {
        case 'high': return 'border-tertiary bg-tertiary/10 text-tertiary';
        case 'medium': return 'border-secondary bg-secondary/10 text-secondary';
        case 'low': return 'border-outline bg-outline/10 text-outline';
        default: return 'border-primary';
    }
}

function renderSchedules() {
    const container = document.getElementById('schedule-list');
    const emptyState = document.getElementById('empty-schedule');
    
    container.innerHTML = '';
    
    if (studySchedules.length === 0) {
        emptyState.classList.remove('hidden');
        return;
    } else {
        emptyState.classList.add('hidden');
    }

    studySchedules.forEach(item => {
        const isDone = item.completed;
        const priorityClass = getPriorityColor(item.priority);
        
        const html = `
            <div class="bg-surface-container-lowest p-md rounded-md premium-shadow flex items-start gap-md border-l-4 ${isDone ? 'border-outline opacity-60' : priorityClass.split(' ')[0]} transition-all duration-200 group relative">
                <input 
                    ${isDone ? 'checked' : ''} 
                    onchange="toggleComplete(${item.id})"
                    class="w-5 h-5 rounded border-outline-variant text-primary focus:ring-primary transition-all mt-1 cursor-pointer" 
                    type="checkbox"
                />
                
                <div class="flex-1 min-w-0">
                    <div class="flex justify-between items-start">
                        <h4 class="text-[14px] text-on-surface font-semibold truncate ${isDone ? 'line-through' : ''}">${item.topic}</h4>
                        <button onclick="deleteSchedule(${item.id})" class="text-outline-variant hover:text-error transition-colors p-1">
                            <span class="material-symbols-outlined text-[16px]">delete</span>
                        </button>
                    </div>
                    
                    <div class="flex items-center gap-2 mt-1 mb-1">
                        <span class="text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${priorityClass}">
                            ${item.subject}
                        </span>
                        <span class="text-[11px] text-on-surface-variant flex items-center gap-1">
                            <span class="material-symbols-outlined text-[12px]">calendar_today</span>
                            ${item.date}
                        </span>
                        <span class="text-[11px] text-on-surface-variant flex items-center gap-1">
                            <span class="material-symbols-outlined text-[12px]">schedule</span>
                            ${item.time}
                        </span>
                    </div>

                    ${item.note ? `<p class="text-[11px] text-on-surface-variant italic mt-1 bg-surface-container-low p-2 rounded-lg">📝 ${item.note}</p>` : ''}
                </div>
            </div>
        `;
        container.innerHTML += html;
    });
}