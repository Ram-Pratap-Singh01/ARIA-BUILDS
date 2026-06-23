document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Drawer Toggle Logic
    const openMenuBtn = document.getElementById('open-menu');
    const closeMenuBtn = document.getElementById('close-menu');
    const mobileMenu = document.getElementById('mobile-menu');

    if (openMenuBtn && closeMenuBtn && mobileMenu) {
        openMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.remove('translate-x-full');
            document.body.style.overflow = 'hidden';
        });

        closeMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.add('translate-x-full');
            document.body.style.overflow = '';
        });

        // Close menu when a link inside is clicked
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('translate-x-full');
                document.body.style.overflow = '';
            });
        });
    }

    // 2. Sticky/Shrinking Header Scroll Effect
    const headerNav = document.querySelector('nav');
    if (headerNav) {
        const checkScroll = () => {
            if (window.scrollY > 20) {
                headerNav.classList.add('h-16', 'shadow-sm');
                headerNav.classList.remove('h-20');
            } else {
                headerNav.classList.add('h-20');
                headerNav.classList.remove('h-16', 'shadow-sm');
            }
        };
        window.addEventListener('scroll', checkScroll);
        checkScroll(); // Run initially in case page loaded scrolled down
    }

    // 3. Automated Active State Menu Highlight
    const currentPath = window.location.pathname;
    const pageName = currentPath.substring(currentPath.lastIndexOf('/') + 1) || 'index.html';

    const activeDesktopClass = ['text-primary', 'dark:text-primary-fixed', 'border-b-2', 'border-primary', 'pb-1'];
    const inactiveDesktopClass = ['text-on-surface-variant', 'dark:text-on-primary-container', 'hover:text-primary', 'dark:hover:text-primary-fixed-dim'];

    const activeMobileClass = ['text-secondary', 'border-b', 'border-secondary', 'pb-1'];
    const inactiveMobileClass = ['text-primary', 'hover:text-secondary'];

    const setNavItemActive = (desktopId, mobileId) => {
        const desktopEl = document.getElementById(desktopId);
        const mobileEl = document.getElementById(mobileId);

        if (desktopEl) {
            desktopEl.classList.remove(...inactiveDesktopClass);
            desktopEl.classList.add(...activeDesktopClass);
        }
        if (mobileEl) {
            mobileEl.classList.remove(...inactiveMobileClass);
            mobileEl.classList.add(...activeMobileClass);
        }
    };

    // Initialize all nav items as inactive first
    const navItems = [
        { name: 'index.html', desktopId: 'nav-home', mobileId: 'mobile-nav-home' },
        { name: 'portfolio.html', desktopId: 'nav-portfolio', mobileId: 'mobile-nav-portfolio' },
        { name: 'services.html', desktopId: 'nav-services', mobileId: 'mobile-nav-services' },
        { name: 'about.html', desktopId: 'nav-about', mobileId: 'mobile-nav-about' }
    ];

    navItems.forEach(item => {
        const desktopEl = document.getElementById(item.desktopId);
        const mobileEl = document.getElementById(item.mobileId);
        if (desktopEl) {
            desktopEl.classList.add(...inactiveDesktopClass);
        }
        if (mobileEl) {
            mobileEl.classList.add(...inactiveMobileClass);
        }
    });

    // Determine active item based on current page
    if (pageName === 'index.html' || pageName === '') {
        setNavItemActive('nav-home', 'mobile-nav-home');
    } else if (pageName.includes('portfolio')) {
        setNavItemActive('nav-portfolio', 'mobile-nav-portfolio');
    } else if (pageName.includes('services')) {
        setNavItemActive('nav-services', 'mobile-nav-services');
    } else if (pageName.includes('about')) {
        setNavItemActive('nav-about', 'mobile-nav-about');
    }

    // 4. Micro-interaction animation for buttons
    document.querySelectorAll('button, .btn-micro').forEach(btn => {
        btn.addEventListener('mousedown', () => {
            btn.style.transform = 'scale(0.95)';
        });
        btn.addEventListener('mouseup', () => {
            btn.style.transform = '';
        });
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = '';
        });
    });
});
