// Change header background on scroll
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.style.backgroundColor = '#ffffff';
        header.style.padding = '10px 5%';
    } else {
        header.style.padding = '20px 5%';
    }
});

// Simple alert when clicking a social button (optional)
document.querySelector('.fb').addEventListener('click', () => {
    console.log("Redirecting to Happy Bites Delights Facebook...");
});