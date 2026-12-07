function toggleMenu() {

    var x = document.getElementById('menu');
    
    if (x.style.display === 'none' || x.style.display === '') {
        x.style.display = 'block';
    } else {
        x.style.display = 'none';
    }
}

function closeMenu() {
    // only collapse the menu on narrow screens (mobile)
    if (window.innerWidth <= 1024) {
        var x = document.getElementById('menu');
        x.style.display = 'none';
    }
}