// A single, cleaner function to manage the theme state
function toggleTheme() {
    // 1. Get the primary elements via DOM manipulation [cite: 40]
    const body = document.getElementById('pageBody');
    const themeStatus = document.getElementById('themeStatus');
    const modeIcon = document.getElementById('modeIcon');

    // 2. Read the current state using the data attribute
    const currentTheme = body.getAttribute('data-theme');

    if (currentTheme === 'light') {
        // --- Switch to DARK Theme ---
        
        // Update the state attribute (CSS variables handle the styling change)
        body.setAttribute('data-theme', 'dark');
        
        // Update the current theme name display [cite: 22, 40]
        themeStatus.innerHTML = 'Dark Mode Engaged';
        modeIcon.innerHTML = '🌙'; // Moon icon
        
    } else {
        // --- Switch back to LIGHT Theme ---
        
        // Update the state attribute
        body.setAttribute('data-theme', 'light');
        
        // Update the current theme name display [cite: 22, 40]
        themeStatus.innerHTML = 'Light Mode Activated';
        modeIcon.innerHTML = '☀️'; // Sun icon
    }
}

// 4. Attach Event Listener once the DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    // Get the button element
    const themeButton = document.getElementById('themeButton');

    // Attach the toggleTheme function to the button click event
    themeButton.addEventListener('click', toggleTheme);
});