// Lightweight runtime environment initializer
document.addEventListener("DOMContentLoaded", () => {
    console.log("[SYSTEM] Navigation hooks optimized.");
    
    const navLinks = document.querySelectorAll('nav a, .project-link, .action-btn');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const destination = link.getAttribute('href');
            if (destination && destination.startsWith('#')) {
                console.log(`[ROUTE] Redirected subsystem viewpoint to: ${destination}`);
            }
        });
    });
});