document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       Mobile Navigation Menu
       ========================================================================== */
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            // Toggle icon bars to close cross
            const icon = mobileToggle.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.className = 'fa-solid fa-xmark';
            } else {
                icon.className = 'fa-solid fa-bars-staggered';
            }
        });

        // Close mobile menu when a nav link is clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                const icon = mobileToggle.querySelector('i');
                icon.className = 'fa-solid fa-bars-staggered';
            });
        });
    }

    /* ==========================================================================
       Active Section Highlighting on Scroll
       ========================================================================== */
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-link');

    const scrollActive = () => {
        const scrollY = window.pageYOffset;

        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 120;
            const sectionId = current.getAttribute('id');
            const targetLink = document.querySelector(`.nav-menu a[href*=${sectionId}]`);

            if (targetLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    navItems.forEach(item => item.classList.remove('active'));
                    targetLink.classList.add('active');
                }
            }
        });
    };
    window.addEventListener('scroll', scrollActive);

    /* ==========================================================================
       Portfolio Works Filtering
       ========================================================================== */
    const filterButtons = document.querySelectorAll('.btn-filter');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Remove active from all filters, add to clicked
            filterButtons.forEach(button => button.classList.remove('active'));
            e.currentTarget.classList.add('active');

            const filterValue = e.currentTarget.getAttribute('data-filter');

            portfolioItems.forEach(item => {
                const itemCategory = item.getAttribute('data-category');
                
                if (filterValue === 'all' || itemCategory === filterValue) {
                    item.classList.remove('hidden');
                } else {
                    item.classList.add('hidden');
                }
            });
        });
    });

    /* ==========================================================================
       Lightbox Modal logic
       ========================================================================== */
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxDesc = document.getElementById('lightbox-desc');
    const lightboxClose = document.getElementById('lightbox-close');
    const viewWorkButtons = document.querySelectorAll('.btn-view-work');

    viewWorkButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const imgUrl = e.currentTarget.getAttribute('data-img');
            const title = e.currentTarget.getAttribute('data-title');
            const desc = e.currentTarget.getAttribute('data-desc');

            lightboxImg.src = imgUrl;
            lightboxTitle.textContent = title;
            lightboxDesc.textContent = desc;

            lightbox.style.display = 'flex';
            document.body.style.overflow = 'hidden'; // Stop page scrolling
        });
    });

    if (lightboxClose) {
        lightboxClose.addEventListener('click', () => {
            lightbox.style.display = 'none';
            document.body.style.overflow = 'auto'; // Re-enable scrolling
        });
    }

    // Close lightbox on click outside the image container
    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                lightbox.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
    }

    /* ==========================================================================
       Package Selection to Booking Form integration
       ========================================================================== */
    const pkgSelectButtons = document.querySelectorAll('.btn-pkg-select');
    const bookingPackageSelect = document.getElementById('bookingPackage');

    pkgSelectButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const selectedPkg = e.currentTarget.getAttribute('data-package');
            
            if (bookingPackageSelect) {
                // Find matching option and select it
                for (let i = 0; i < bookingPackageSelect.options.length; i++) {
                    if (bookingPackageSelect.options[i].value === selectedPkg) {
                        bookingPackageSelect.selectedIndex = i;
                        break;
                    }
                }
            }

            // Smooth scroll to booking form section
            const bookingSection = document.getElementById('booking');
            if (bookingSection) {
                bookingSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    /* ==========================================================================
       Booking Form Submission & Validation
       ========================================================================== */
    const bookingForm = document.getElementById('bookingForm');
    const successModal = document.getElementById('success-modal');
    const summaryPackage = document.getElementById('summary-package');
    const summaryDate = document.getElementById('summary-date');
    const successClose = document.getElementById('btn-success-close');

    // Set minimum date to today for booking
    const bookingDateInput = document.getElementById('bookingDate');
    if (bookingDateInput) {
        const today = new Date().toISOString().split('T')[0];
        bookingDateInput.min = today;
    }

    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Extract values
            const name = document.getElementById('bookingName').value;
            const email = document.getElementById('bookingEmail').value;
            const pkg = document.getElementById('bookingPackage').value;
            const date = document.getElementById('bookingDate').value;
            const msg = document.getElementById('bookingMessage').value;

            // Simple validation check
            if (!name || !email || !pkg || !date || !msg) {
                alert('Please complete all form fields.');
                return;
            }

            // Fill details on success modal
            if (summaryPackage) summaryPackage.textContent = pkg;
            if (summaryDate) {
                const formattedDate = new Date(date).toLocaleDateString('en-US', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                });
                summaryDate.textContent = formattedDate;
            }

            // Display success modal
            if (successModal) {
                successModal.style.display = 'flex';
                document.body.style.overflow = 'hidden';
            }

            // Reset Form fields
            bookingForm.reset();
        });
    }

    if (successClose) {
        successClose.addEventListener('click', () => {
            if (successModal) {
                successModal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
    }
});
