document.getElementById('showIdentity').addEventListener('click', function() {
    showLayout('layout1');
});

document.getElementById('showOfficeInfo').addEventListener('click', function() {
    showLayout('layout2');
});

document.getElementById('showGallery').addEventListener('click', function() {
    showLayout('layout3');
});

document.getElementById('showContact').addEventListener('click', function() {
    showLayout('layout4');
});

document.getElementById('showTestimonial').addEventListener('click', function() {
    showLayout('layout5');
});

function showLayout(layoutId) {
    // Sembunyikan semua layout
    document.querySelectorAll('.layout').forEach(layout => {
        layout.classList.remove('active');
    });

    // Tampilkan layout yang dipilih
    document.getElementById(layoutId).classList.add('active');
}

// Tampilkan layout pertama secara default
document.getElementById('layout1').classList.add('active');