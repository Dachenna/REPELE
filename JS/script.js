const passwordInput = document.getElementById('password');
const passwordToggle = document.querySelector('.password-toggle');
const loginForm = document.getElementById('loginForm');

if (passwordInput && passwordToggle) {
    passwordToggle.addEventListener('click', () => {
        const isHidden = passwordInput.type === 'password';
        passwordInput.type = isHidden ? 'text' : 'password';
        passwordToggle.setAttribute('aria-pressed', String(isHidden));
        passwordToggle.setAttribute('aria-label', isHidden ? 'Hide password' : 'Show password');
    });
}

if (loginForm) {
    loginForm.addEventListener('submit', (event) => {
        event.preventDefault();
    });
}