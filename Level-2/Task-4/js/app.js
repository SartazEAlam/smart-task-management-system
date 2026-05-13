const app = document.getElementById('app');

function render() {
    app.innerHTML = `
        <div class="row justify-content-center">
            <div class="col-md-6">
                <div class="card p-4 shadow-lg border-0 rounded-4 mt-5">
                    <h3 class="text-center mb-4">Password Strength Checker</h3>
                    <div class="mb-3">
                        <label class="form-label fw-bold">Create Password</label>
                        <div class="input-group">
                            <input type="password" id="pass" class="form-control form-control-lg" placeholder="Type a secure password">
                            <button class="btn btn-outline-secondary" type="button" id="togglePass">Show</button>
                        </div>
                    </div>
                    
                    <div class="progress mt-3 mb-2" style="height: 10px;">
                        <div id="strengthBar" class="progress-bar" role="progressbar" style="width: 0%; transition: width 0.3s ease-in-out, background-color 0.3s ease-in-out;" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100"></div>
                    </div>
                    
                    <div class="d-flex justify-content-between align-items-center">
                        <small id="strengthText" class="text-muted fw-bold">Enter a password</small>
                    </div>

                    <ul class="list-unstyled mt-3 mb-0 text-muted" style="font-size: 0.9rem;">
                        <li id="req-length"><span class="me-2">○</span> At least 8 characters</li>
                        <li id="req-num"><span class="me-2">○</span> Contains a number</li>
                        <li id="req-upper"><span class="me-2">○</span> Contains an uppercase letter</li>
                        <li id="req-special"><span class="me-2">○</span> Contains a special character (!@#$%)</li>
                    </ul>
                </div>
            </div>
        </div>
    `;

    document.getElementById('togglePass').addEventListener('click', function() {
        const passInput = document.getElementById('pass');
        if (passInput.type === 'password') {
            passInput.type = 'text';
            this.textContent = 'Hide';
        } else {
            passInput.type = 'password';
            this.textContent = 'Show';
        }
    });

    document.getElementById('pass').addEventListener('input', e => {
        const val = e.target.value;
        const bar = document.getElementById('strengthBar');
        const text = document.getElementById('strengthText');
        
        let strength = 0;
        
        const hasLength = val.length >= 8;
        const hasNum = /\d/.test(val);
        const hasUpper = /[A-Z]/.test(val);
        const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(val);

        if (hasLength) strength += 25;
        if (hasNum) strength += 25;
        if (hasUpper) strength += 25;
        if (hasSpecial) strength += 25;

        // Update list items
        const updateReq = (id, isValid) => {
            const el = document.getElementById(id);
            const textContent = el.innerText.substring(2); // remove icon and space
            if (isValid) {
                el.className = 'text-success fw-bold';
                el.innerHTML = '<span class="me-2">✔</span> ' + textContent;
            } else {
                el.className = 'text-muted';
                el.innerHTML = '<span class="me-2">○</span> ' + textContent;
            }
        };

        updateReq('req-length', hasLength);
        updateReq('req-num', hasNum);
        updateReq('req-upper', hasUpper);
        updateReq('req-special', hasSpecial);

        bar.style.width = strength + '%';

        if (val.length === 0) {
            bar.style.width = '0%';
            text.textContent = 'Enter a password';
            text.className = 'text-muted fw-bold';
            bar.className = 'progress-bar';
        } else if (strength <= 25) {
            text.textContent = 'Weak';
            text.className = 'text-danger fw-bold';
            bar.className = 'progress-bar bg-danger';
        } else if (strength <= 50) {
            text.textContent = 'Fair';
            text.className = 'text-warning fw-bold';
            bar.className = 'progress-bar bg-warning';
        } else if (strength <= 75) {
            text.textContent = 'Good';
            text.className = 'text-primary fw-bold';
            bar.className = 'progress-bar bg-primary';
        } else {
            text.textContent = 'Strong';
            text.className = 'text-success fw-bold';
            bar.className = 'progress-bar bg-success';
        }
    });
}

render();