document.getElementById('taskForm').addEventListener('submit', function(e) {
    if(document.getElementById('taskName').value.length < 3) {
        e.preventDefault();
        alert('Task name must be at least 3 characters');
    }
});