// ========================================
// PACKAGE DATA
// ========================================
const packages = [
    {
        id: 1,
        name: 'Tropical Paradise',
        destination: 'Maldives',
        durationDays: 5,
        basePrice: 1299,
        season: 'summer',
        includes: 'Hotel, Flights, Breakfast'
    },
    {
        id: 2,
        name: 'European Delight',
        destination: 'Paris & Rome',
        durationDays: 7,
        basePrice: 1899,
        season: 'spring',
        includes: 'Hotel, Flights, 2 Meals, Guided Tours'
    },
    {
        id: 3,
        name: 'Alpine Adventure',
        destination: 'Switzerland',
        durationDays: 6,
        basePrice: 2199,
        season: 'winter',
        includes: 'Hotel, Flights, All Meals, Activities'
    },
    {
        id: 4,
        name: 'Desert Safari',
        destination: 'Dubai, UAE',
        durationDays: 4,
        basePrice: 999,
        season: 'winter',
        includes: 'Hotel, Flights, Breakfast, Desert Safari'
    },
    {
        id: 5,
        name: 'Bali Cultural Experience',
        destination: 'Bali, Indonesia',
        durationDays: 5,
        basePrice: 1099,
        season: 'summer',
        includes: 'Hotel, Flights, Breakfast, Temple Tours'
    },
    {
        id: 6,
        name: 'Thailand Explorer',
        destination: 'Bangkok & Phuket',
        durationDays: 8,
        basePrice: 1499,
        season: 'spring',
        includes: 'Hotel, Flights, Breakfast, Island Hopping'
    },
    {
        id: 7,
        name: 'Australian Discovery',
        destination: 'Sydney & Melbourne',
        durationDays: 10,
        basePrice: 2799,
        season: 'summer',
        includes: 'Hotel, Flights, 2 Meals, City Tours'
    }
];

// ========================================
// RENDER PACKAGES TABLE
// ========================================
function renderPackagesTable() {
    const tbody = document.getElementById('packages-tbody');
    if (!tbody) return;

    tbody.innerHTML = '';

    packages.forEach(pkg => {
        const finalPrice = calculateFinalPrice(pkg);
        const row = document.createElement('tr');

        row.innerHTML = `
            <td><strong>${pkg.name}</strong></td>
            <td>${pkg.destination}</td>
            <td>${pkg.durationDays} Days / ${pkg.durationDays - 1} Nights</td>
            <td>$${pkg.basePrice}</td>
            <td>$${finalPrice}</td>
            <td>${pkg.includes}</td>
        `;

        tbody.appendChild(row);
    });
}

// ========================================
// CALCULATE FINAL PRICE WITH SEASONAL ADJUSTMENTS
// ========================================
function calculateFinalPrice(pkg) {
    let finalPrice = pkg.basePrice;

    // Seasonal multiplier
    switch(pkg.season) {
        case 'summer':
            finalPrice *= 1.15; // 15% increase
            break;
        case 'winter':
            finalPrice *= 1.10; // 10% increase
            break;
        case 'spring':
            finalPrice *= 1.05; // 5% increase
            break;
        default:
            finalPrice *= 1.0;
    }

    // Weekend surcharge (random 5% chance)
    if (Math.random() > 0.5) {
        finalPrice *= 1.05;
    }

    return Math.round(finalPrice);
}

// ========================================
// BOOKING PRICE ESTIMATOR
// ========================================
function setupBookingEstimator() {
    const packageSelect = document.getElementById('package');
    const checkinInput = document.getElementById('checkin');
    const checkoutInput = document.getElementById('checkout');
    const adultsInput = document.getElementById('adults');
    const promoCodeInput = document.getElementById('promo-code');
    const estimateDisplay = document.getElementById('price-estimate');
    const submitButton = document.querySelector('button[type="submit"]');

    if (!packageSelect || !checkinInput || !checkoutInput) return;

    function calculateEstimate() {
        const selectedPkg = packages.find(p => p.name === packageSelect.value);
        if (!selectedPkg) {
            estimateDisplay.innerHTML = '<p>Please select a package</p>';
            return;
        }

        const checkin = new Date(checkinInput.value);
        const checkout = new Date(checkoutInput.value);

        if (!checkinInput.value || !checkoutInput.value) {
            estimateDisplay.innerHTML = '<p>Please select check-in and check-out dates</p>';
            return;
        }

        // Calculate number of nights
        const nights = Math.ceil((checkout - checkin) / (1000 * 60 * 60 * 24));

        if (nights <= 0) {
            estimateDisplay.innerHTML = '<p class="error">Check-out date must be after check-in date!</p>';
            submitButton.disabled = true;
            return;
        }

        // Base price
        let total = selectedPkg.basePrice;

        // Guests multiplier
        const adults = parseInt(adultsInput?.value || 2);
        if (adults > 2) {
            total *= (1 + (adults - 2) * 0.20); // 20% increase per additional adult
        }

        // Promo code discount
        const promoCode = promoCodeInput?.value?.toUpperCase() || '';
        let discount = 0;

        switch(promoCode) {
            case 'EARLYBIRD':
                discount = 0.10; // 10% off
                break;
            case 'SUMMER2024':
                discount = 0.15; // 15% off
                break;
            case 'FAMILY':
                discount = 0.20; // 20% off
                break;
            case 'WELCOME':
                discount = 0.05; // 5% off
                break;
            default:
                discount = 0;
        }

        const discountAmount = total * discount;
        total -= discountAmount;

        // Display estimate
        estimateDisplay.innerHTML = `
            <div class="estimate-box">
                <h3>Price Estimate</h3>
                <p><strong>Package:</strong> ${selectedPkg.name}</p>
                <p><strong>Destination:</strong> ${selectedPkg.destination}</p>
                <p><strong>Duration:</strong> ${nights} nights</p>
                <p><strong>Guests:</strong> ${adults} adult(s)</p>
                <p><strong>Base Price:</strong> $${selectedPkg.basePrice}</p>
                ${discount > 0 ? `<p class="discount"><strong>Promo Code (${promoCode}):</strong> -$${Math.round(discountAmount)}</p>` : ''}
                <p class="total"><strong>Estimated Total:</strong> $${Math.round(total)}</p>
            </div>
        `;

        submitButton.disabled = false;
    }

    // Add event listeners
    if (packageSelect) packageSelect.addEventListener('change', calculateEstimate);
    if (checkinInput) checkinInput.addEventListener('change', calculateEstimate);
    if (checkoutInput) checkoutInput.addEventListener('change', calculateEstimate);
    if (adultsInput) adultsInput.addEventListener('input', calculateEstimate);
    if (promoCodeInput) promoCodeInput.addEventListener('input', calculateEstimate);
}

// ========================================
// GALLERY MODAL
// ========================================
function setupGalleryModal() {
    const galleryItems = document.querySelectorAll('.gallery-item img');
    if (galleryItems.length === 0) return;

    // Create modal HTML
    const modal = document.createElement('div');
    modal.id = 'image-modal';
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close-modal">&times;</span>
            <img id="modal-image" src="" alt="">
            <div id="modal-caption"></div>
        </div>
    `;
    document.body.appendChild(modal);

    const modalImg = document.getElementById('modal-image');
    const modalCaption = document.getElementById('modal-caption');
    const closeBtn = document.querySelector('.close-modal');

    // Add click event to gallery images
    galleryItems.forEach(img => {
        img.style.cursor = 'pointer';
        img.addEventListener('click', function() {
            modal.style.display = 'block';
            const largeImg = this.getAttribute('data-large') || this.src;
            modalImg.src = largeImg;
            modalImg.alt = this.alt;
            modalCaption.innerHTML = `<strong>${this.alt}</strong><br>${this.title}`;
        });
    });

    // Close modal
    closeBtn.addEventListener('click', function() {
        modal.style.display = 'none';
    });

    // Close on outside click
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });

    // Close on Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            modal.style.display = 'none';
        }
    });
}

// ========================================
// ACTIVE NAV HIGHLIGHT
// ========================================
function highlightActiveNav() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-links a');

    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// ========================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ========================================
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ========================================
// FORM VALIDATION
// ========================================
function setupFormValidation() {
    const bookingForm = document.querySelector('.booking-form');
    if (!bookingForm) return;

    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const requiredFields = bookingForm.querySelectorAll('[required]');
        let isValid = true;

        requiredFields.forEach(field => {
            if (!field.value.trim()) {
                field.style.borderColor = '#e74c3c';
                isValid = false;
            } else {
                field.style.borderColor = '#27ae60';
            }
        });

        if (isValid) {
            alert('Booking submitted successfully! We will contact you soon.');
            bookingForm.reset();
        } else {
            alert('Please fill in all required fields!');
        }
    });
}

// ========================================
// INITIALIZE ON PAGE LOAD
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    console.log('Travel Agency JavaScript loaded!');

    // Highlight active navigation
    highlightActiveNav();

    // Render packages table (if on packages page)
    renderPackagesTable();

    // Setup booking estimator (if on booking page)
    setupBookingEstimator();

    // Setup gallery modal (if on gallery page)
    setupGalleryModal();

    // Setup smooth scrolling
    setupSmoothScroll();

    // Setup form validation
    setupFormValidation();

    // Add dynamic date restrictions
    const checkinInput = document.getElementById('checkin');
    const checkoutInput = document.getElementById('checkout');

    if (checkinInput) {
        const today = new Date().toISOString().split('T')[0];
        checkinInput.min = today;

        checkinInput.addEventListener('change', function() {
            if (checkoutInput) {
                const nextDay = new Date(this.value);
                nextDay.setDate(nextDay.getDate() + 1);
                checkoutInput.min = nextDay.toISOString().split('T')[0];
            }
        });
    }
});

// ========================================
// UTILITY FUNCTIONS
// ========================================

// Format currency
function formatCurrency(amount) {
    return `$${Math.round(amount).toLocaleString()}`;
}

// Calculate date difference
function dateDiff(date1, date2) {
    const diff = Math.abs(new Date(date2) - new Date(date1));
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
}
