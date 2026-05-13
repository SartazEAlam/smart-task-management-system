const token = localStorage.getItem('token');
if(window.location.pathname === '/dashboard' && !token) window.location.href = '/';

async function login(e) {
    e.preventDefault();
    const res = await fetch('/api/auth/login', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: document.getElementById('u').value, password: document.getElementById('p').value })
    });
    const data = await res.json();
    if(res.ok) { localStorage.setItem('token', data.token); window.location.href = '/dashboard'; }
    else alert(data.error);
}

window.loadTasks = async function() {
    try {
        const res = await fetch('/api/tasks?_=' + new Date().getTime(), { 
            headers: { 'Authorization': `Bearer ${token}` },
            cache: 'no-store'
        });
        const tasks = await res.json();
        document.getElementById('taskList').innerHTML = tasks.map(t => `
            <div class="task-item">
                <div class="task-info">
                    <strong>${t.title}</strong>
                    <span>${t.priority} Priority</span>
                </div>
                <button class="btn btn-danger delete-btn" data-id="${t._id}">Delete</button>
            </div>`).join('');
            
        // Helmet CSP blocks inline onclick, so attach listeners dynamically
        document.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                window.deleteTask(this.getAttribute('data-id'));
            });
        });
    } catch(err) {
        console.error("Failed to load tasks", err);
    }
}

async function addTask(e) {
    e.preventDefault();
    await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({ title: document.getElementById('title').value, priority: document.getElementById('priority').value })
    });
    document.getElementById('title').value = '';
    loadTasks();
}

window.deleteTask = async function(id) {
    try {
        const res = await fetch(`/api/tasks/${id}`, { 
            method: 'DELETE', 
            headers: { 'Authorization': `Bearer ${token}` } 
        });
        
        if (!res.ok) {
            const errData = await res.json();
            alert("Failed to delete task: " + (errData.error || "Unknown error"));
        }
        
        // Reload tasks regardless to ensure sync with server
        loadTasks();
    } catch(err) {
        alert("Network error while trying to delete.");
        console.error(err);
    }
}

function logout() { localStorage.removeItem('token'); window.location.href = '/'; }

if(window.location.pathname === '/dashboard') {
    document.getElementById('taskForm').addEventListener('submit', addTask);
    document.getElementById('logoutBtn').addEventListener('click', logout);
    loadTasks();
} else if(window.location.pathname === '/') {
    document.getElementById('loginForm').addEventListener('submit', login);
}