document.addEventListener("DOMContentLoaded", () => {
    // === 1. SYNC DARK MODE SETTINGS ===
    const darkModeToggle = document.getElementById('darkModeToggle');
    const darkModeIcon = document.getElementById('darkModeIcon');
    const darkModeText = document.getElementById('darkModeText');
    
    function applyTheme(theme) {
        if (theme === 'dark') {
            document.body.classList.add('dark-mode');
            if (darkModeIcon) darkModeIcon.textContent = '☀️';
            if (darkModeText) darkModeText.textContent = 'Light Mode';
        } else {
            document.body.classList.remove('dark-mode');
            if (darkModeIcon) darkModeIcon.textContent = '🌙';
            if (darkModeText) darkModeText.textContent = 'Dark Mode';
        }
    }

    // Check saved theme on initialization
    const savedTheme = localStorage.getItem('theme') || 'light';
    applyTheme(savedTheme);

    // Sync theme change events from the user
    darkModeToggle.addEventListener('click', () => {
        const isCurrentlyDark = document.body.classList.contains('dark-mode');
        const newTheme = isCurrentlyDark ? 'light' : 'dark';
        
        localStorage.setItem('theme', newTheme);
        applyTheme(newTheme);
    });

    // === 2. PROFESSIONAL FORM VALIDATION ===
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', (event) => {
            if (!form.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();
            } else {
                event.preventDefault();
                // Simulation of professional login processing
                const formId = form.getAttribute('id');
                if (formId === 'signin-form') {
                    const email = document.getElementById('signInEmail').value;
                    alert(`🔐 Successful Sign In as: ${email}`);
                } else if (formId === 'signup-form') {
                    const name = document.getElementById('signUpName').value;
                    alert(`🎉 Account created successfully for: ${name}! Welcome to CubMart.`);
                }
                window.location.href = "CubMart.html";
            }
            form.classList.add('was-validated');
        }, false);
    });
});

// === 3. PASSWORD VISIBILITY TOGGLE FUNCTION ===
function togglePasswordVisibility(inputId, toggleButton) {
    const passwordInput = document.getElementById(inputId);
    if (!passwordInput) return;

    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        toggleButton.textContent = "🙈";
    } else {
        passwordInput.type = "password";
        toggleButton.textContent = "👁️";
    }
}