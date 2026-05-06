document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('loginForm');
    if (form) {
        form.onsubmit = (e) => {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const pass = document.getElementById('password').value;

            if (!email.toLowerCase().endsWith('@azhar.edu.eg')) {
                alert("Access Denied: Please use your university email.");
                return;
            }

            if (pass.length < 8) {
                alert("Security Error: Password must be at least 8 characters.");
                return;
            }

            alert("Welcome, Mohamed! Successful Login.");
        };
    }
});