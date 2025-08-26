// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // Initialize all functionality
    initSmoothScrolling();
    initRoomFiltering();
    initFormValidation();
    initScrollAnimations();
    initBookingSummary();
    initContactForm();
    
    // Smooth Scrolling for Navigation Links
    function initSmoothScrolling() {
        const navLinks = document.querySelectorAll('a[href^="#"]');
        
        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    const offsetTop = targetSection.offsetTop - 80; // Account for fixed navbar
                    
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
    
    // Room Filtering Functionality
    function initRoomFiltering() {
        const filterButtons = document.querySelectorAll('.filter-btn');
        const roomItems = document.querySelectorAll('.room-item');
        
        if (filterButtons.length > 0) {
            filterButtons.forEach(button => {
                button.addEventListener('click', function() {
                    // Remove active class from all buttons
                    filterButtons.forEach(btn => btn.classList.remove('active'));
                    
                    // Add active class to clicked button
                    this.classList.add('active');
                    
                    const filterValue = this.getAttribute('data-filter');
                    
                    // Filter room items
                    roomItems.forEach(item => {
                        const category = item.getAttribute('data-category');
                        
                        if (filterValue === 'all' || category === filterValue) {
                            item.classList.remove('hidden');
                            item.style.animation = 'fadeInUp 0.6s ease-out';
                        } else {
                            item.classList.add('hidden');
                        }
                    });
                });
            });
        }
    }
    
    // Form Validation
    function initFormValidation() {
        const bookingForm = document.getElementById('bookingForm');
        
        if (bookingForm) {
            bookingForm.addEventListener('submit', function(e) {
                e.preventDefault();
                console.log('Form submitted!');
                
                const isValid = validateBookingForm();
                console.log('Form validation result:', isValid);
                
                if (isValid) {
                    console.log('Showing booking confirmation...');
                    showBookingConfirmation();
                } else {
                    console.log('Showing validation error...');
                    showValidationError();
                }
            });
            
            // Real-time validation
            const formInputs = bookingForm.querySelectorAll('input, select, textarea');
            formInputs.forEach(input => {
                input.addEventListener('blur', function() {
                    validateField(this);
                });
                
                input.addEventListener('input', function() {
                    if (this.classList.contains('is-invalid')) {
                        validateField(this);
                    }
                    // Clear validation alert when user starts correcting errors
                    const validationAlert = document.querySelector('.validation-alert');
                    if (validationAlert && this.classList.contains('is-valid')) {
                        validationAlert.remove();
                    }
                });
            });
        }
    }
    
    // Validate Booking Form
    function validateBookingForm() {
        const form = document.getElementById('bookingForm');
        const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
        let isValid = true;
        
        inputs.forEach(input => {
            if (!validateField(input)) {
                isValid = false;
            }
        });
        
        // Additional validation for dates
        const checkIn = document.getElementById('checkIn');
        const checkOut = document.getElementById('checkOut');
        
        if (checkIn && checkOut) {
            const checkInDate = new Date(checkIn.value);
            const checkOutDate = new Date(checkOut.value);
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            
            if (checkInDate < today) {
                showFieldError(checkIn, 'Check-in date cannot be in the past');
                isValid = false;
            }
            
            if (checkOutDate <= checkInDate) {
                showFieldError(checkOut, 'Check-out date must be after check-in date');
                isValid = false;
            }
        }
        
        return isValid;
    }
    
    // Validate Individual Field
    function validateField(field) {
        const value = field.value.trim();
        let isValid = true;
        let errorMessage = '';
        
        // Required field validation
        if (field.hasAttribute('required') && !value) {
            isValid = false;
            errorMessage = 'This field is required';
        }
        
        // Email validation
        if (field.type === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
                errorMessage = 'Please enter a valid email address';
            }
        }
        
        // Phone validation
        if (field.type === 'tel' && value) {
            const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
            if (!phoneRegex.test(value.replace(/[\s\-\(\)]/g, ''))) {
                isValid = false;
                errorMessage = 'Please enter a valid phone number';
            }
        }
        
        // Name validation
        if (field.id === 'firstName' || field.id === 'lastName' || field.id === 'contactName') {
            if (value && value.length < 2) {
                isValid = false;
                errorMessage = 'Name must be at least 2 characters long';
            }
        }
        
        if (isValid) {
            showFieldSuccess(field);
        } else {
            showFieldError(field, errorMessage);
        }
        
        return isValid;
    }
    
    // Show Field Error
    function showFieldError(field, message) {
        field.classList.remove('is-valid');
        field.classList.add('is-invalid');
        
        const feedback = field.parentNode.querySelector('.invalid-feedback');
        if (feedback) {
            feedback.textContent = message;
        }
    }
    
    // Show Field Success
    function showFieldSuccess(field) {
        field.classList.remove('is-invalid');
        field.classList.add('is-valid');
    }
    
    // Show Validation Error Alert
    function showValidationError() {
        // Remove existing error alert if any
        const existingAlert = document.querySelector('.validation-alert');
        if (existingAlert) {
            existingAlert.remove();
        }
        
        // Create error alert
        const alertDiv = document.createElement('div');
        alertDiv.className = 'alert alert-danger validation-alert mt-3';
        alertDiv.innerHTML = `
            <i class="fas fa-exclamation-triangle me-2"></i>
            <strong>Please correct the following errors:</strong>
            <ul class="mb-0 mt-2">
                <li>Fill in all required fields marked with *</li>
                <li>Enter a valid email address</li>
                <li>Enter a valid phone number</li>
                <li>Select valid check-in and check-out dates</li>
            </ul>
        `;
        
        // Insert alert before the submit button
        const submitButton = document.querySelector('#bookingForm button[type="submit"]');
        const submitButtonContainer = submitButton.parentElement;
        submitButtonContainer.parentElement.insertBefore(alertDiv, submitButtonContainer);
        
        // Scroll to the alert
        alertDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        // Auto-remove alert after 5 seconds
        setTimeout(() => {
            if (alertDiv.parentElement) {
                alertDiv.remove();
            }
        }, 5000);
    }
    
    // Booking Summary Calculation
    function initBookingSummary() {
        const checkIn = document.getElementById('checkIn');
        const checkOut = document.getElementById('checkOut');
        const roomType = document.getElementById('roomType');
        const guests = document.getElementById('guests');
        const summaryDiv = document.getElementById('bookingSummary');
        
        if (checkIn && checkOut && roomType && guests && summaryDiv) {
            const updateSummary = () => {
                const checkInVal = checkIn.value;
                const checkOutVal = checkOut.value;
                const roomTypeVal = roomType.value;
                const guestsVal = guests.value;
                
                if (checkInVal && checkOutVal && roomTypeVal && guestsVal) {
                    const startDate = new Date(checkInVal);
                    const endDate = new Date(checkOutVal);
                    const nights = Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24));
                    
                    const prices = {
                        'single': 120,
                        'double': 180,
                        'deluxe': 220,
                        'luxury-suite': 350,
                        'executive-suite': 400,
                        'presidential-suite': 600
                    };
                    
                    const pricePerNight = prices[roomTypeVal] || 0;
                    const totalPrice = pricePerNight * nights;
                    
                    const roomNames = {
                        'single': 'Single Room',
                        'double': 'Double Room',
                        'deluxe': 'Deluxe Room',
                        'luxury-suite': 'Luxury Suite',
                        'executive-suite': 'Executive Suite',
                        'presidential-suite': 'Presidential Suite'
                    };
                    
                    const roomName = roomNames[roomTypeVal] || 'Selected Room';
                    
                    summaryDiv.innerHTML = `
                        <div class="row">
                            <div class="col-md-6">
                                <p><strong>Room:</strong> ${roomName}</p>
                                <p><strong>Guests:</strong> ${guestsVal}</p>
                                <p><strong>Nights:</strong> ${nights}</p>
                            </div>
                            <div class="col-md-6">
                                <p><strong>Price per night:</strong> $${pricePerNight}</p>
                                <p><strong>Total:</strong> $${totalPrice}</p>
                            </div>
                        </div>
                    `;
                } else {
                    summaryDiv.innerHTML = '<p class="text-muted">Select dates and room type to see pricing details.</p>';
                }
            };
            
            // Add event listeners
            [checkIn, checkOut, roomType, guests].forEach(field => {
                field.addEventListener('change', updateSummary);
            });
        }
    }
    
    // Show Booking Confirmation Modal
    function showBookingConfirmation() {
        const form = document.getElementById('bookingForm');
        const modalElement = document.getElementById('bookingModal');
        
        // Check if modal element exists
        if (!modalElement) {
            console.error('Booking modal element not found!');
            return;
        }
        
        // Get form data
        const firstName = document.getElementById('firstName').value;
        const lastName = document.getElementById('lastName').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const checkIn = document.getElementById('checkIn').value;
        const checkOut = document.getElementById('checkOut').value;
        const roomType = document.getElementById('roomType').value;
        const guests = document.getElementById('guests').value;
        
        // Update modal content
        const modalGuestName = document.getElementById('modalGuestName');
        const modalEmail = document.getElementById('modalEmail');
        const modalPhone = document.getElementById('modalPhone');
        const modalCheckIn = document.getElementById('modalCheckIn');
        const modalCheckOut = document.getElementById('modalCheckOut');
        const modalRoomType = document.getElementById('modalRoomType');
        const modalGuests = document.getElementById('modalGuests');
        const bookingReference = document.getElementById('bookingReference');
        
        if (modalGuestName) modalGuestName.textContent = `${firstName} ${lastName}`;
        if (modalEmail) modalEmail.textContent = email;
        if (modalPhone) modalPhone.textContent = phone;
        if (modalCheckIn) modalCheckIn.textContent = formatDate(checkIn);
        if (modalCheckOut) modalCheckOut.textContent = formatDate(checkOut);
        if (modalRoomType) modalRoomType.textContent = getRoomTypeName(roomType);
        if (modalGuests) modalGuests.textContent = guests;
        
        // Generate booking reference
        const bookingRef = 'BK' + Date.now().toString().slice(-6);
        if (bookingReference) bookingReference.textContent = bookingRef;
        
        // Show modal using Bootstrap
        try {
            const modal = new bootstrap.Modal(modalElement);
            modal.show();
            console.log('Booking confirmation modal shown successfully!');
        } catch (error) {
            console.error('Error showing modal:', error);
            // Fallback: show modal manually if Bootstrap fails
            modalElement.style.display = 'block';
            modalElement.classList.add('show');
            document.body.classList.add('modal-open');
            
            // Add backdrop
            const backdrop = document.createElement('div');
            backdrop.className = 'modal-backdrop fade show';
            document.body.appendChild(backdrop);
        }
        
        // Reset form
        form.reset();
        form.classList.remove('was-validated');
        
        // Remove validation classes
        const inputs = form.querySelectorAll('.form-control, .form-select');
        inputs.forEach(input => {
            input.classList.remove('is-valid', 'is-invalid');
        });
        
        // Clear any validation alerts
        const validationAlert = document.querySelector('.validation-alert');
        if (validationAlert) {
            validationAlert.remove();
        }
    }
    
    // Contact Form Handling
    function initContactForm() {
        const contactForm = document.getElementById('contactForm');
        
        if (contactForm) {
            contactForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                if (validateContactForm()) {
                    showContactSuccess();
                }
            });
            
            // Real-time validation for contact form
            const contactInputs = contactForm.querySelectorAll('input[required], select[required], textarea[required]');
            contactInputs.forEach(input => {
                input.addEventListener('blur', function() {
                    validateField(this);
                });
            });
        }
    }
    
    // Validate Contact Form
    function validateContactForm() {
        const form = document.getElementById('contactForm');
        const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
        let isValid = true;
        
        inputs.forEach(input => {
            if (!validateField(input)) {
                isValid = false;
            }
        });
        
        return isValid;
    }
    
    // Show Contact Success Modal
    function showContactSuccess() {
        const modal = new bootstrap.Modal(document.getElementById('contactModal'));
        modal.show();
        
        // Reset form
        const form = document.getElementById('contactForm');
        form.reset();
        
        // Remove validation classes
        const inputs = form.querySelectorAll('.form-control, .form-select');
        inputs.forEach(input => {
            input.classList.remove('is-valid', 'is-invalid');
        });
    }
    
    // Scroll Animations
    function initScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate');
                }
            });
        }, observerOptions);
        
        // Observe elements with scroll-animate class
        const animateElements = document.querySelectorAll('.scroll-animate');
        animateElements.forEach(el => observer.observe(el));
        
        // Add scroll-animate class to cards and other elements
        const cards = document.querySelectorAll('.card');
        cards.forEach(card => {
            card.classList.add('scroll-animate');
            observer.observe(card);
        });
    }
    
    // Utility Functions
    function formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }
    
    function getRoomTypeName(roomType) {
        const roomNames = {
            'single': 'Single Room',
            'double': 'Double Room',
            'deluxe': 'Deluxe Room',
            'luxury-suite': 'Luxury Suite',
            'executive-suite': 'Executive Suite',
            'presidential-suite': 'Presidential Suite'
        };
        return roomNames[roomType] || roomType;
    }
    
    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('navbar-scrolled');
        } else {
            navbar.classList.remove('navbar-scrolled');
        }
    });
    
    // Add loading animation to buttons
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            if (this.type === 'submit') {
                const originalText = this.innerHTML;
                this.innerHTML = '<span class="loading"></span> Processing...';
                this.disabled = true;
                
                // Re-enable button after a delay (for demo purposes)
                setTimeout(() => {
                    this.innerHTML = originalText;
                    this.disabled = false;
                }, 2000);
            }
        });
    });
    
    // Initialize tooltips if Bootstrap is available
    if (typeof bootstrap !== 'undefined') {
        const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
        tooltipTriggerList.map(function (tooltipTriggerEl) {
            return new bootstrap.Tooltip(tooltipTriggerEl);
        });
    }
    
    // Add fade-in animation to page load
    document.body.classList.add('fade-in');
    
    console.log('Hotel website JavaScript initialized successfully!');
}); 