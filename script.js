document.addEventListener('DOMContentLoaded', () => {
    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Location button click mock
    const locationBtn = document.getElementById('location-btn');
    if (locationBtn) {
        locationBtn.addEventListener('click', () => {
            alert('Location selector will open here.');
        });
    }

    // Add ripple effect to buttons
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', function (e) {
            const x = e.clientX - e.target.getBoundingClientRect().left;
            const y = e.clientY - e.target.getBoundingClientRect().top;

            const ripple = document.createElement('span');
            ripple.style.position = 'absolute';
            ripple.style.background = 'rgba(255, 255, 255, 0.3)';
            ripple.style.borderRadius = '50%';
            ripple.style.pointerEvents = 'none';
            ripple.style.width = '100px';
            ripple.style.height = '100px';
            ripple.style.transform = 'translate(-50%, -50%) scale(0)';
            ripple.style.animation = 'ripple 0.6s linear';
            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;

            // Note: button should have position: relative and overflow: hidden
            if (getComputedStyle(this).position === 'static') {
                this.style.position = 'relative';
            }
            this.style.overflow = 'hidden';

            this.appendChild(ripple);

            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // Mobile Menu Toggle
    const menuBtn = document.getElementById('menu-btn');
    const mobileClose = document.getElementById('mobile-close');
    const mobileMenu = document.getElementById('mobile-menu');

    if (menuBtn && mobileClose && mobileMenu) {
        menuBtn.addEventListener('click', () => {
            mobileMenu.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent scrolling when menu is open
        });

        mobileClose.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });

        // Close mobile menu on link click
        const mobileLinks = document.querySelectorAll('.mobile-link');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');

        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            // Close all other FAQs
            faqItems.forEach(faq => {
                faq.classList.remove('active');
                faq.querySelector('.faq-answer').style.maxHeight = null;
            });

            // If not active, open it
            if (!isActive) {
                item.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + "px";
            }
        });
    });

    // Authentication Modal Logic
    const authModal = document.getElementById('auth-modal');
    const authClose = document.getElementById('auth-close');

    // Desktop Nav Buttons
    const navLoginBtn = document.getElementById('nav-login-btn');
    const navSignupBtn = document.getElementById('nav-signup-btn');

    // Mobile Nav Buttons
    const mobileLoginBtn = document.querySelector('.mobile-menu-actions .btn-outline');
    const mobileSignupBtn = document.querySelector('.mobile-menu-actions .btn-primary');

    // Tabs & Forms
    const tabLogin = document.getElementById('tab-login');
    const tabSignup = document.getElementById('tab-signup');
    const formLogin = document.getElementById('form-login');
    const formSignup = document.getElementById('form-signup');

    // Function to open modal
    function openAuthModal(view) {
        authModal.classList.add('active');
        document.body.style.overflow = 'hidden';

        if (view === 'login') {
            switchAuthView('login');
        } else {
            switchAuthView('signup');
        }

        // Auto close mobile menu if it was open
        if (mobileMenu && mobileMenu.classList.contains('active')) {
            mobileMenu.classList.remove('active');
        }
    }

    // Function to close modal
    function closeAuthModal() {
        authModal.classList.remove('active');
        document.body.style.overflow = '';
    }

    // Function to switch view inside modal
    function switchAuthView(view) {
        if (view === 'login') {
            tabLogin.classList.add('active');
            tabSignup.classList.remove('active');
            formLogin.classList.add('active');
            formSignup.classList.remove('active');
        } else {
            tabSignup.classList.add('active');
            tabLogin.classList.remove('active');
            formSignup.classList.add('active');
            formLogin.classList.remove('active');
        }
    }

    // Attach Listeners
    if (authModal && authClose) {
        // Desktop triggers
        if (navLoginBtn) navLoginBtn.addEventListener('click', () => openAuthModal('login'));
        if (navSignupBtn) navSignupBtn.addEventListener('click', () => openAuthModal('signup'));

        // Mobile triggers
        if (mobileLoginBtn) mobileLoginBtn.addEventListener('click', () => openAuthModal('login'));
        if (mobileSignupBtn) mobileSignupBtn.addEventListener('click', () => openAuthModal('signup'));

        // Close triggers
        authClose.addEventListener('click', closeAuthModal);

        // Close on clicking outside the modal glass
        authModal.addEventListener('click', (e) => {
            if (e.target === authModal) {
                closeAuthModal();
            }
        });

        // Tab switches
        tabLogin.addEventListener('click', () => switchAuthView('login'));
        tabSignup.addEventListener('click', () => switchAuthView('signup'));

        // Prevent form submission for UI mockup
        formLogin.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = e.target.querySelector('button[type="submit"]');
            btn.innerHTML = 'Signing In...';
            setTimeout(() => {
                closeAuthModal();
                btn.innerHTML = 'Sign In';
            }, 1000);
        });

        formSignup.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = e.target.querySelector('button[type="submit"]');
            btn.innerHTML = 'Creating Account...';
            setTimeout(() => {
                closeAuthModal();
                btn.innerHTML = 'Create Account';
            }, 1000);
        });
    }

    // Phase 4: Shared Backdrop
    const backdrop = document.getElementById('cart-backdrop');
    function closeAllDrawers() {
        if (cartSidebar) cartSidebar.classList.remove('active');
        if (backdrop) backdrop.classList.remove('active');
        document.body.style.overflow = '';
    }
    if (backdrop) backdrop.addEventListener('click', closeAllDrawers);

    // Cart Sidebar Logic
    const cartBtn = document.getElementById('cart-btn');
    const cartSidebar = document.getElementById('cart-sidebar');
    const cartClose = document.getElementById('cart-close');

    if (cartBtn && cartSidebar && cartClose) {
        cartBtn.addEventListener('click', () => {
            cartSidebar.classList.add('active');
            backdrop.classList.add('active');
            document.body.style.overflow = 'hidden';
        });

        cartClose.addEventListener('click', closeAllDrawers);
    }

    // Search Overlay Logic
    const searchBtns = [document.getElementById('nav-search-btn'), document.getElementById('mobile-search-btn')];
    const searchOverlay = document.getElementById('search-overlay');
    const searchClose = document.getElementById('search-close');
    const searchInput = document.getElementById('search-input');

    if (searchOverlay && searchClose) {
        searchBtns.forEach(btn => {
            if (btn) {
                btn.addEventListener('click', () => {
                    searchOverlay.classList.add('active');
                    document.body.style.overflow = 'hidden';
                    setTimeout(() => searchInput.focus(), 100);

                    if (mobileMenu && mobileMenu.classList.contains('active')) {
                        mobileMenu.classList.remove('active');
                    }
                });
            }
        });

        searchClose.addEventListener('click', () => {
            searchOverlay.classList.remove('active');
            document.body.style.overflow = '';
        });
    }

    // Product Quick View Logic & Booking Engine
    const quickviewModal = document.getElementById('quickview-modal');
    const quickviewClose = document.getElementById('quickview-close');
    const qvImg = document.getElementById('qv-img');
    const qvTitle = document.getElementById('qv-title');
    const qvPrice = document.getElementById('qv-price');
    const qvAddCartBtn = document.getElementById('qv-add-cart-btn');

    // Booking Engine Elements
    const startDateInput = document.getElementById('qv-start-date');
    const endDateInput = document.getElementById('qv-end-date');
    const durationLabel = document.getElementById('qv-duration-label');
    const planRadios = document.getElementsByName('protection_plan');
    const promoInput = document.getElementById('qv-promo-code');
    const applyPromoBtn = document.getElementById('qv-apply-promo');
    const promoMsg = document.getElementById('qv-promo-msg');

    // Summary Elements
    const summaryDays = document.getElementById('summary-days');
    const summaryBase = document.getElementById('summary-base');
    const summaryProtection = document.getElementById('summary-protection');
    const summaryDiscountRow = document.getElementById('summary-discount-row');
    const summaryDiscount = document.getElementById('summary-discount');
    const summaryTotal = document.getElementById('summary-total');

    let currentDailyPrice = 0;
    let selectedDays = 0;
    let selectedPlanPrice = 0;
    let discountAmount = 0;
    const MOCK_PROMO = "RENT10"; // 10% off base rental

    // Initialize Date formatting (Set min to today)
    const today = new Date().toISOString().split('T')[0];
    if (startDateInput) startDateInput.min = today;
    if (endDateInput) endDateInput.min = today;

    // Select all "Book Now" buttons on product cards
    const bookBtns = document.querySelectorAll('.product-book-btn');

    function calculateTotal() {
        if (!startDateInput.value || !endDateInput.value) {
            durationLabel.innerText = "Select dates to continue";
            qvAddCartBtn.disabled = true;
            return;
        }

        const start = new Date(startDateInput.value);
        const end = new Date(endDateInput.value);
        const diffTime = end - start;
        selectedDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (selectedDays <= 0) {
            durationLabel.innerText = "End date must be after start date";
            qvAddCartBtn.disabled = true;
            return;
        }

        durationLabel.innerText = `${selectedDays} Day${selectedDays > 1 ? 's' : ''} Selected`;
        qvAddCartBtn.disabled = false;

        // Calculate Breakdown
        const baseCost = currentDailyPrice * selectedDays;
        const planCost = selectedPlanPrice * selectedDays;

        let discountVal = 0;
        if (discountAmount > 0) {
            discountVal = Math.round(baseCost * discountAmount);
            summaryDiscountRow.style.display = 'flex';
            summaryDiscount.innerText = `-₹${discountVal}`;
        } else {
            summaryDiscountRow.style.display = 'none';
        }

        const totalCost = baseCost + planCost - discountVal;

        // Update UI
        summaryDays.innerText = selectedDays;
        summaryBase.innerText = `₹${baseCost}`;
        summaryProtection.innerText = `₹${planCost}`;
        summaryTotal.innerText = `₹${totalCost}`;
    }

    if (quickviewModal && quickviewClose) {
        bookBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                // Get data from the closest card
                const card = e.target.closest('.product-card');
                const imgSrc = card.querySelector('.product-img').src;
                const title = card.querySelector('.product-name').innerText;
                const priceStr = card.querySelector('.price').innerText.replace('₹', '').replace(',', '');

                currentDailyPrice = parseInt(priceStr);

                // Populate modal
                qvImg.src = imgSrc;
                qvTitle.innerText = title;
                qvPrice.innerText = `₹${currentDailyPrice.toLocaleString()}`;

                // Reset Engine State
                startDateInput.value = '';
                endDateInput.value = '';
                durationLabel.innerText = "0 Days Selected";
                planRadios[0].checked = true;
                selectedPlanPrice = 0;
                promoInput.value = '';
                promoMsg.className = 'promo-msg';
                promoMsg.innerText = '';
                discountAmount = 0;
                qvAddCartBtn.disabled = true;

                // Reset Summary UI
                summaryDays.innerText = '0';
                summaryBase.innerText = '₹0';
                summaryProtection.innerText = '₹0';
                summaryDiscountRow.style.display = 'none';
                summaryTotal.innerText = '₹0';

                // Open modal
                quickviewModal.classList.add('active');
                document.body.style.overflow = 'hidden';
            });
        });

        // Booking Engine Event Listeners
        if (startDateInput) startDateInput.addEventListener('change', () => {
            // Auto-adjust end date if needed
            if (endDateInput.value && new Date(endDateInput.value) <= new Date(startDateInput.value)) {
                const nextDay = new Date(startDateInput.value);
                nextDay.setDate(nextDay.getDate() + 1);
                endDateInput.value = nextDay.toISOString().split('T')[0];
            }
            calculateTotal();
        });

        if (endDateInput) endDateInput.addEventListener('change', calculateTotal);

        if (planRadios) {
            planRadios.forEach(radio => {
                radio.addEventListener('change', (e) => {
                    selectedPlanPrice = parseInt(e.target.value);
                    calculateTotal();
                });
            });
        }

        if (applyPromoBtn) {
            applyPromoBtn.addEventListener('click', () => {
                const code = promoInput.value.trim().toUpperCase();
                if (code === MOCK_PROMO) {
                    discountAmount = 0.10; // 10%
                    promoMsg.innerText = "Promo code applied successfully!";
                    promoMsg.className = 'promo-msg success';
                } else if (code === '') {
                    discountAmount = 0;
                    promoMsg.innerText = "";
                    promoMsg.className = 'promo-msg';
                } else {
                    discountAmount = 0;
                    promoMsg.innerText = "Invalid promo code.";
                    promoMsg.className = 'promo-msg error';
                }
                calculateTotal();
            });
        }

        quickviewClose.addEventListener('click', () => {
            quickviewModal.classList.remove('active');
            document.body.style.overflow = '';
        });

        // Close on outside click
        quickviewModal.addEventListener('click', (e) => {
            if (e.target === quickviewModal) {
                quickviewModal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });

        // Add to Cart Button Mock
        if (qvAddCartBtn) {
            qvAddCartBtn.addEventListener('click', () => {
                if (qvAddCartBtn.disabled) return;

                const originalText = qvAddCartBtn.innerHTML;
                qvAddCartBtn.innerHTML = 'Adding...';

                setTimeout(() => {
                    qvAddCartBtn.innerHTML = 'Added ✓';
                    qvAddCartBtn.style.background = 'var(--secondary)';
                    qvAddCartBtn.style.color = 'var(--bg-color)';

                    setTimeout(() => {
                        quickviewModal.classList.remove('active');
                        document.body.style.overflow = '';
                        qvAddCartBtn.innerHTML = 'Add to Cart';
                        qvAddCartBtn.style.background = '';
                        qvAddCartBtn.style.color = '';

                        // Directly open cart sidebar to show it was added
                        if (cartSidebar) {
                            setTimeout(() => {
                                cartSidebar.classList.add('active');
                                backdrop.classList.add('active');
                                document.body.style.overflow = 'hidden';
                            }, 300);
                        }
                    }, 800);
                }, 500);
            });
        }
    }

});

// Add keyframes for ripple using JS so we don't clatter CSS
const style = document.createElement('style');
style.innerHTML = `
@keyframes ripple {
    to {
        transform: translate(-50%, -50%) scale(3);
        opacity: 0;
    }
}
`;
document.head.appendChild(style);
