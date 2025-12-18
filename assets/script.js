document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('.menu-toggle-btn');
    const navMenu = document.querySelector('.nav-menu');

    // Toggle Mobile Navigation
    menuToggle.addEventListener('click', () => {
        // Simple toggle for the navigation menu (hidden by default on small screens)
        const isMenuVisible = navMenu.style.display === 'block';
        navMenu.style.display = isMenuVisible ? 'none' : 'block';
        
        // Change icon (optional, requires a second icon class like 'fa-times')
        // menuToggle.querySelector('i').classList.toggle('fa-bars');
        // menuToggle.querySelector('i').classList.toggle('fa-times');
    });

    // You could add carousel/slider logic here for .product-carousel
    // Example: Scroll the carousel to the next item when the button is clicked.
    const exploreAllItemsBtn = document.querySelector('.btn-explore-all');
    const productCarousel = document.querySelector('.product-carousel');

    exploreAllItemsBtn.addEventListener('click', (e) => {
        // Prevent default button action if it's a link
        e.preventDefault(); 
        
        // Simple logic to scroll the carousel to the end (or next item in a real slider)
        productCarousel.scrollBy({
            left: productCarousel.offsetWidth * 0.75, // Scroll by 75% of its current width
            behavior: 'smooth'
        });
    });

    // You would add more complex slider/tab/accordion logic here as needed for other sections
});


document.addEventListener('DOMContentLoaded', () => {
    // --- 1. Mobile Navigation Toggle ---
    const header = document.querySelector('.header');
    const menuToggle = document.querySelector('.menu-toggle-btn');
    const navMenu = document.querySelector('.nav-menu');

    menuToggle.addEventListener('click', () => {
        // Toggle a class on the body or header to control visibility via CSS
        header.classList.toggle('nav-open');
    });

    // We need to add a small amount of CSS to handle the mobile navigation display
    // via the .nav-open class.

    // --- 2. Search Overlay Functionality ---
    const searchBtn = document.querySelector('.search-btn');
    
    // Create the search overlay dynamically for clean separation
    const searchOverlay = document.createElement('div');
    searchOverlay.className = 'search-overlay';
    searchOverlay.innerHTML = `
        <div class="search-modal">
            <button class="close-search-btn">&times;</button>
            <form class="search-form">
                <input type="text" placeholder="Search furniture and categories..." required>
                <button type="submit"><i class="fas fa-search"></i></button>
            </form>
            <p>Type to search and press Enter</p>
        </div>
    `;
    document.body.appendChild(searchOverlay);

    const closeSearchBtn = searchOverlay.querySelector('.close-search-btn');

    searchBtn.addEventListener('click', () => {
        searchOverlay.style.display = 'flex';
        // Focus on input after opening
        setTimeout(() => {
            searchOverlay.querySelector('input').focus();
        }, 50);
    });

    closeSearchBtn.addEventListener('click', () => {
        searchOverlay.style.display = 'none';
    });

    // Close on overlay click
    searchOverlay.addEventListener('click', (e) => {
        if (e.target === searchOverlay) {
            searchOverlay.style.display = 'none';
        }
    });
    
    // Close on ESC key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && searchOverlay.style.display === 'flex') {
            searchOverlay.style.display = 'none';
        }
    });


    // --- 3. Product Carousel/Slider Navigation ---
    const productCarousel = document.querySelector('.product-carousel');
    const exploreAllItemsBtn = document.querySelector('.btn-explore-all');
    let scrollPosition = 0; // Tracks the current scroll position

    if (productCarousel) {
        // Simple logic to scroll to the next set of items
        exploreAllItemsBtn.addEventListener('click', (e) => {
            e.preventDefault(); 
            
            // Determine scroll amount (e.g., width of one product card + gap)
            const cardWidth = productCarousel.querySelector('.product-card').offsetWidth;
            const scrollAmount = cardWidth + 24; // Card width + 1.5rem gap (approx 24px)
            
            // Calculate new position
            scrollPosition += scrollAmount;
            
            // Wrap around if we hit the end
            if (scrollPosition >= productCarousel.scrollWidth - productCarousel.clientWidth) {
                scrollPosition = 0; // Reset to the beginning
            }

            productCarousel.scrollTo({
                left: scrollPosition,
                behavior: 'smooth'
            });
            
            // For a real-world scenario, you would also update the progress bar here.
        });
    }

    // --- 4. Basic Link Actions (Redirects) ---
    // Make the Cart icon functional
    const cartBtn = document.querySelector('.cart-btn');
    if (cartBtn) {
        cartBtn.addEventListener('click', () => {
            // In a real app, this redirects to the cart page
            alert("Redirecting to Shopping Cart...");
            // window.location.href = 'cart.html'; 
        });
    }

    // Make the Shop Now button functional
    const shopNowBtn = document.querySelector('.btn-shop');
    if (shopNowBtn) {
        shopNowBtn.addEventListener('click', (e) => {
            e.preventDefault();
            // In a real app, this redirects to the products page
            alert("Redirecting to Products Page...");
            // window.location.href = 'products.html'; 
        });
    }

});