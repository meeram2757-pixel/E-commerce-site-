const gallery = document.querySelector('.creation-gallery');
const nextBtn = document.querySelector('.next-arrow');
const prevBtn = document.querySelector('.prev-arrow');

const scrollAmount = 324; 

nextBtn.addEventListener('click', () => {
    gallery.scrollBy({ left: scrollAmount, behavior: 'smooth' });
});

prevBtn.addEventListener('click', () => {
    gallery.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
});


const menuToggle = document.getElementById('menuToggle');
const header = document.querySelector('.header');

menuToggle.addEventListener('click', () => {
    header.classList.toggle('nav-open');
});

const navLinks = document.querySelectorAll('.nav-menu a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        header.classList.remove('nav-open');
    });
});

const lightbox = document.getElementById('imageLightbox');
const lightboxImg = document.getElementById('fullScreenImage');
const closeBtn = document.querySelector('.close-lightbox');

function openLightbox(src) {
    if (!src || src === 'none') return;
    const cleanSrc = src.replace(/^url\(["']?/, '').replace(/["']?\)$/, '');
    lightboxImg.src = cleanSrc;
    lightbox.classList.add('active');
}

document.querySelectorAll('.category-card, .main-product-display, .gallery-card').forEach(item => {
    item.addEventListener('click', () => {
        const style = window.getComputedStyle(item);
        openLightbox(style.backgroundImage);
    });
});

document.querySelectorAll('.product-image img').forEach(img => {
    img.addEventListener('click', (e) => {
        e.stopPropagation(); 
        openLightbox(img.src);
    });
});

closeBtn.onclick = () => lightbox.classList.remove('active');
lightbox.onclick = (e) => {
    if (e.target !== lightboxImg) lightbox.classList.remove('active');
};







// Function to toggle icon dropdowns
function setupDropdown(buttonId, boxId) {
    const btn = document.getElementById(buttonId);
    const box = document.getElementById(boxId);

    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        
        // Close all other open boxes first
        document.querySelectorAll('.dropdown-box').forEach(otherBox => {
            if (otherBox !== box) otherBox.classList.remove('show');
        });

        box.classList.toggle('show');
    });
}

// Initialize the three dropdowns
setupDropdown('searchBtnToggle', 'searchBox');
setupDropdown('cartBtnToggle', 'cartBox');
setupDropdown('userBtnToggle', 'userBox');

// Close dropdowns when clicking anywhere else on the page
document.addEventListener('click', () => {
    document.querySelectorAll('.dropdown-box').forEach(box => {
        box.classList.remove('show');
    });
});

// Prevent closing when clicking inside the box itself
document.querySelectorAll('.dropdown-box').forEach(box => {
    box.addEventListener('click', (e) => e.stopPropagation());
});