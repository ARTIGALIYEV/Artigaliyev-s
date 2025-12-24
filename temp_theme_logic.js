
// ... (previous DOM Elements + themeToggleBtn definition)

// NOTE: I will append this to the end of the file or insert it appropriately. 
// Actually, it's safer to just append the listener and init logic. But I need to read the file to see where to insert.
// Wait, I see the file structure. I'll insert 'setTheme' function and listeners at the end.

// Theme Handling
let currentTheme = localStorage.getItem('theme') || 'dark';

if (currentTheme === 'light') {
    document.body.classList.add('light-mode');
    sunIcon.style.display = 'none';
    moonIcon.style.display = 'block';
}

themeToggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    const isLight = document.body.classList.contains('light-mode');
    
    // Toggle Icons
    if (isLight) {
        sunIcon.style.display = 'none';
        moonIcon.style.display = 'block';
        localStorage.setItem('theme', 'light');
    } else {
        sunIcon.style.display = 'block';
        moonIcon.style.display = 'none';
        localStorage.setItem('theme', 'dark');
    }
});

// ... existing code ...
