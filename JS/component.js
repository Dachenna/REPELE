const navBar = `
<nav class="navbar" aria-label="Primary navigation">
    <a href="index.html" class="logo" aria-label="REPEL£ home">
        <span>REPEL</span><span class="logo-mark">£</span>
    </a>

    <button class="menu-toggle" id="menuToggle" type="button" aria-label="Open menu" aria-controls="navLinks" aria-expanded="false">
        <span></span>
        <span></span>
    </button>

    <ul class="nav-links" id="navLinks">
        <li><a href="product.html">Products</a></li>
        <li><a href="services.html">Services</a></li>
        <li><a href="about.html">About</a></li>
        <li class="nav-cart">
            <a href="cart.html" aria-label="Shopping cart">
                <span>Cart</span>
                <svg class="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <circle cx="9" cy="21" r="1"></circle>
                    <circle cx="19" cy="21" r="1"></circle>
                    <path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"></path>
                </svg>
            </a>
        </li>
    </ul>
</nav>
`;

const navbarMount = document.querySelector('#navbar');

if (navbarMount) {
    navbarMount.innerHTML = navBar;

    const menuToggle = document.querySelector('#menuToggle');
    const navLinks = document.querySelector('#navLinks');
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';

    navLinks.querySelectorAll('a').forEach((link) => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage) {
            link.setAttribute('aria-current', 'page');
        }
    });

    menuToggle.addEventListener('click', () => {
        const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
        menuToggle.setAttribute('aria-expanded', String(!isOpen));
        menuToggle.setAttribute('aria-label', isOpen ? 'Open menu' : 'Close menu');
        navbarMount.classList.toggle('menu-open', !isOpen);
    });

    navLinks.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            menuToggle.setAttribute('aria-expanded', 'false');
            menuToggle.setAttribute('aria-label', 'Open menu');
            navbarMount.classList.remove('menu-open');
        });
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            menuToggle.setAttribute('aria-expanded', 'false');
            menuToggle.setAttribute('aria-label', 'Open menu');
            navbarMount.classList.remove('menu-open');
        }
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 820) {
            menuToggle.setAttribute('aria-expanded', 'false');
            navbarMount.classList.remove('menu-open');
        }
    });
}