// CtrlAltQ Website JavaScript

// Service Worker registration for performance optimization
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then((registration) => {
                console.log('Service Worker registered successfully:', registration.scope);
                
                // Check for updates
                registration.addEventListener('updatefound', () => {
                    console.log('Service Worker update found');
                });
            })
            .catch((error) => {
                console.log('Service Worker registration failed:', error);
            });
    });
}

// Navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle functionality
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    const hamburgerLines = document.querySelectorAll('.hamburger-line-1, .hamburger-line-2, .hamburger-line-3');
    
    mobileMenuButton.addEventListener('click', function() {
        const isOpen = !mobileMenu.classList.contains('hidden');
        
        if (isOpen) {
            // Close menu
            mobileMenu.classList.add('hidden');
            // Reset hamburger icon
            hamburgerLines[0].setAttribute('d', 'M4 6h16');
            hamburgerLines[1].setAttribute('d', 'M4 12h16');
            hamburgerLines[2].setAttribute('d', 'M4 18h16');
        } else {
            // Open menu
            mobileMenu.classList.remove('hidden');
            // Transform to X icon
            hamburgerLines[0].setAttribute('d', 'M6 18L18 6');
            hamburgerLines[1].setAttribute('d', 'M6 6l12 12');
            hamburgerLines[2].setAttribute('d', 'M6 6l12 12');
        }
    });
    
    // Close mobile menu when clicking on a link
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileMenu.classList.add('hidden');
            // Reset hamburger icon
            hamburgerLines[0].setAttribute('d', 'M4 6h16');
            hamburgerLines[1].setAttribute('d', 'M4 12h16');
            hamburgerLines[2].setAttribute('d', 'M4 18h16');
        });
    });
    
    // Smooth scrolling for all navigation links
    const smoothScrollLinks = document.querySelectorAll('.smooth-scroll');
    smoothScrollLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = document.getElementById('navigation').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight - 20; // 20px extra offset
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Analytics helper function
    function trackEvent(eventName, parameters = {}) {
        if (typeof gtag !== 'undefined') {
            gtag('event', eventName, parameters);
        }
        console.log('Analytics Event:', eventName, parameters);
    }
    
    // Track CTA button clicks
    const ctaButtons = document.querySelectorAll('a[href="#contact"]');
    ctaButtons.forEach(button => {
        button.addEventListener('click', function() {
            const buttonText = this.textContent.trim();
            const buttonLocation = this.closest('section')?.id || 'unknown';
            
            trackEvent('cta_click', {
                button_text: buttonText,
                button_location: buttonLocation,
                event_category: 'engagement',
                event_label: `CTA: ${buttonText}`
            });
        });
    });
    
    // Active navigation link highlighting
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');
        const headerHeight = document.getElementById('navigation').offsetHeight;
        
        let currentSection = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - headerHeight - 50;
            const sectionHeight = section.offsetHeight;
            
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });
        
        // Update active states
        navLinks.forEach(link => {
            const href = link.getAttribute('href').substring(1); // Remove #
            if (href === currentSection) {
                if (!link.classList.contains('bg-primary')) {
                    link.classList.add('text-primary');
                    link.classList.remove('text-gray-700');
                }
            } else {
                if (!link.classList.contains('bg-primary')) {
                    link.classList.remove('text-primary');
                    link.classList.add('text-gray-700');
                }
            }
        });
    }
    
    // Track section views and scroll depth
    let sectionsViewed = new Set();
    let maxScrollDepth = 0;
    
    function trackScrollAndSections() {
        const scrollTop = window.scrollY;
        const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = Math.round((scrollTop / documentHeight) * 100);
        
        // Track scroll depth milestones
        if (scrollPercent > maxScrollDepth) {
            maxScrollDepth = scrollPercent;
            
            // Track scroll depth milestones (25%, 50%, 75%, 100%)
            if (scrollPercent >= 25 && maxScrollDepth < 25) {
                trackEvent('scroll_depth', {
                    percent: 25,
                    event_category: 'engagement',
                    event_label: 'Scroll Depth 25%'
                });
            } else if (scrollPercent >= 50 && maxScrollDepth < 50) {
                trackEvent('scroll_depth', {
                    percent: 50,
                    event_category: 'engagement',
                    event_label: 'Scroll Depth 50%'
                });
            } else if (scrollPercent >= 75 && maxScrollDepth < 75) {
                trackEvent('scroll_depth', {
                    percent: 75,
                    event_category: 'engagement',
                    event_label: 'Scroll Depth 75%'
                });
            } else if (scrollPercent >= 100 && maxScrollDepth < 100) {
                trackEvent('scroll_depth', {
                    percent: 100,
                    event_category: 'engagement',
                    event_label: 'Scroll Depth 100%'
                });
            }
        }
        
        // Track section views
        const sections = document.querySelectorAll('section[id]');
        const headerHeight = document.getElementById('navigation').offsetHeight;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - headerHeight - 100;
            const sectionBottom = sectionTop + section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollTop >= sectionTop && scrollTop <= sectionBottom && !sectionsViewed.has(sectionId)) {
                sectionsViewed.add(sectionId);
                
                trackEvent('section_view', {
                    section_name: sectionId,
                    event_category: 'engagement',
                    event_label: `Section Viewed: ${sectionId}`
                });
            }
        });
        
        updateActiveNavLink();
    }
    
    // Update active nav link and track scroll on scroll
    window.addEventListener('scroll', trackScrollAndSections);
    
    // Initial call to set active link
    updateActiveNavLink();
    
    // Initialize mobile enhancements
    initMobileEnhancements();
    
    // Initialize interactive enhancements
    initInteractiveEnhancements();
    
    // Initialize scroll animations
    initScrollAnimations();
    
    // Handle orientation changes and resize
    window.addEventListener('orientationchange', handleOrientationChange);
    window.addEventListener('resize', handleOrientationChange);
    
    // Set initial viewport height for mobile
    if (window.innerWidth <= 767) {
        const vh = window.innerHeight * 0.01;
        document.documentElement.style.setProperty('--vh', `${vh}px`);
    }
    
    // Portfolio item interactions
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    portfolioItems.forEach(item => {
        const viewButton = item.querySelector('button');
        const projectTitle = item.querySelector('h3').textContent.trim();
        
        if (viewButton) {
            viewButton.addEventListener('click', function() {
                // Track portfolio item clicks
                trackEvent('portfolio_click', {
                    project_name: projectTitle,
                    event_category: 'engagement',
                    event_label: `Portfolio: ${projectTitle}`
                });
                
                // Future: Open project details modal or navigate to project page
                console.log('Portfolio item clicked:', projectTitle);
                alert(`Project details for "${projectTitle}" would open here. This will be implemented in a future update.`);
            });
        }
    });
    
    // Contact Form Validation and Submission
    const contactForm = document.getElementById('contact-form');
    const submitButton = document.getElementById('submit-button');
    const submitText = document.getElementById('submit-text');
    const submitLoading = document.getElementById('submit-loading');
    const formMessages = document.getElementById('form-messages');
    const successMessage = document.getElementById('success-message');
    const errorMessage = document.getElementById('error-message');
    
    // Form fields
    const nameField = document.getElementById('name');
    const emailField = document.getElementById('email');
    const websiteField = document.getElementById('website');
    const projectTypeField = document.getElementById('project-type');
    const budgetRangeField = document.getElementById('budget-range');
    const messageField = document.getElementById('message');
    const messageCount = document.getElementById('message-count');
    
    // Error message elements
    const nameError = document.getElementById('name-error');
    const emailError = document.getElementById('email-error');
    const websiteError = document.getElementById('website-error');
    const projectTypeError = document.getElementById('project-type-error');
    const budgetRangeError = document.getElementById('budget-range-error');
    const messageError = document.getElementById('message-error');
    
    // Validation functions
    function validateName(name) {
        if (!name.trim()) {
            return 'Name is required';
        }
        if (name.trim().length < 2) {
            return 'Name must be at least 2 characters long';
        }
        if (name.length > 100) {
            return 'Name must be less than 100 characters';
        }
        return null;
    }
    
    function validateEmail(email) {
        if (!email.trim()) {
            return 'Email is required';
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return 'Please enter a valid email address';
        }
        return null;
    }
    
    function validateWebsite(website) {
        if (website.trim() && website.trim() !== '') {
            const urlRegex = /^https?:\/\/.+\..+/;
            if (!urlRegex.test(website)) {
                return 'Please enter a valid URL (including http:// or https://)';
            }
        }
        return null;
    }
    
    function validateProjectType(projectType) {
        if (!projectType) {
            return 'Please select a project type';
        }
        return null;
    }
    
    function validateBudgetRange(budgetRange) {
        if (!budgetRange) {
            return 'Please select a budget range';
        }
        return null;
    }
    
    function validateMessage(message) {
        if (!message.trim()) {
            return 'Project details are required';
        }
        if (message.trim().length < 10) {
            return 'Please provide more details (at least 10 characters)';
        }
        if (message.length > 1000) {
            return 'Message must be less than 1000 characters';
        }
        return null;
    }
    
    // Show/hide error messages
    function showError(errorElement, message) {
        errorElement.textContent = message;
        errorElement.classList.remove('hidden');
    }
    
    function hideError(errorElement) {
        errorElement.classList.add('hidden');
    }
    
    // Real-time validation
    nameField.addEventListener('blur', function() {
        const error = validateName(this.value);
        if (error) {
            showError(nameError, error);
            this.classList.add('border-error');
        } else {
            hideError(nameError);
            this.classList.remove('border-error');
        }
    });
    
    emailField.addEventListener('blur', function() {
        const error = validateEmail(this.value);
        if (error) {
            showError(emailError, error);
            this.classList.add('border-error');
        } else {
            hideError(emailError);
            this.classList.remove('border-error');
        }
    });
    
    websiteField.addEventListener('blur', function() {
        const error = validateWebsite(this.value);
        if (error) {
            showError(websiteError, error);
            this.classList.add('border-error');
        } else {
            hideError(websiteError);
            this.classList.remove('border-error');
        }
    });
    
    projectTypeField.addEventListener('change', function() {
        const error = validateProjectType(this.value);
        if (error) {
            showError(projectTypeError, error);
            this.classList.add('border-error');
        } else {
            hideError(projectTypeError);
            this.classList.remove('border-error');
        }
    });
    
    budgetRangeField.addEventListener('change', function() {
        const error = validateBudgetRange(this.value);
        if (error) {
            showError(budgetRangeError, error);
            this.classList.add('border-error');
        } else {
            hideError(budgetRangeError);
            this.classList.remove('border-error');
        }
    });
    
    messageField.addEventListener('input', function() {
        // Update character count
        messageCount.textContent = this.value.length;
        
        // Validate message
        const error = validateMessage(this.value);
        if (error) {
            showError(messageError, error);
            this.classList.add('border-error');
        } else {
            hideError(messageError);
            this.classList.remove('border-error');
        }
    });
    
    // Form submission
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validate all fields
        const nameErr = validateName(nameField.value);
        const emailErr = validateEmail(emailField.value);
        const websiteErr = validateWebsite(websiteField.value);
        const projectTypeErr = validateProjectType(projectTypeField.value);
        const budgetRangeErr = validateBudgetRange(budgetRangeField.value);
        const messageErr = validateMessage(messageField.value);
        
        // Show/hide errors
        if (nameErr) {
            showError(nameError, nameErr);
            nameField.classList.add('border-error');
        } else {
            hideError(nameError);
            nameField.classList.remove('border-error');
        }
        
        if (emailErr) {
            showError(emailError, emailErr);
            emailField.classList.add('border-error');
        } else {
            hideError(emailError);
            emailField.classList.remove('border-error');
        }
        
        if (websiteErr) {
            showError(websiteError, websiteErr);
            websiteField.classList.add('border-error');
        } else {
            hideError(websiteError);
            websiteField.classList.remove('border-error');
        }
        
        if (projectTypeErr) {
            showError(projectTypeError, projectTypeErr);
            projectTypeField.classList.add('border-error');
        } else {
            hideError(projectTypeError);
            projectTypeField.classList.remove('border-error');
        }
        
        if (budgetRangeErr) {
            showError(budgetRangeError, budgetRangeErr);
            budgetRangeField.classList.add('border-error');
        } else {
            hideError(budgetRangeError);
            budgetRangeField.classList.remove('border-error');
        }
        
        if (messageErr) {
            showError(messageError, messageErr);
            messageField.classList.add('border-error');
        } else {
            hideError(messageError);
            messageField.classList.remove('border-error');
        }
        
        // If there are errors, don't submit
        if (nameErr || emailErr || websiteErr || projectTypeErr || budgetRangeErr || messageErr) {
            // Add shake animation to form
            contactForm.classList.add('micro-bounce');
            setTimeout(() => {
                contactForm.classList.remove('micro-bounce');
            }, 300);
            
            // Scroll to first error with enhanced feedback
            const firstError = document.querySelector('.border-error');
            if (firstError) {
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
                firstError.focus();
                
                // Add attention-grabbing animation
                firstError.classList.add('micro-pulse');
                setTimeout(() => {
                    firstError.classList.remove('micro-pulse');
                }, 600);
            }
            return;
        }
        
        // Show loading state
        submitButton.disabled = true;
        submitText.classList.add('hidden');
        submitLoading.classList.remove('hidden');
        
        // Hide any previous messages
        formMessages.classList.add('hidden');
        successMessage.classList.add('hidden');
        errorMessage.classList.add('hidden');
        
        // Create form data with fallback
        let formData;
        let encodedData;
        
        try {
            formData = new FormData(contactForm);
            encodedData = new URLSearchParams(formData).toString();
        } catch (error) {
            // Fallback for older browsers
            console.warn('Using fallback form data creation');
            const formElements = contactForm.elements;
            const dataArray = [];
            
            for (let i = 0; i < formElements.length; i++) {
                const element = formElements[i];
                if (element.name && element.value) {
                    dataArray.push(encodeURIComponent(element.name) + '=' + encodeURIComponent(element.value));
                }
            }
            encodedData = dataArray.join('&');
        }
        
        // Submit form to Netlify with fallback
        const submitForm = function(url, data) {
            if (typeof fetch === 'function') {
                // Modern browsers
                return fetch(url, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                    body: data
                });
            } else {
                // Fallback for older browsers
                return new Promise(function(resolve, reject) {
                    const xhr = new XMLHttpRequest();
                    xhr.open('POST', url);
                    xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
                    
                    xhr.onload = function() {
                        if (xhr.status >= 200 && xhr.status < 300) {
                            resolve({
                                ok: true,
                                status: xhr.status,
                                text: function() {
                                    return Promise.resolve(xhr.responseText);
                                }
                            });
                        } else {
                            reject(new Error('Form submission failed with status: ' + xhr.status));
                        }
                    };
                    
                    xhr.onerror = function() {
                        reject(new Error('Network error during form submission'));
                    };
                    
                    xhr.send(data);
                });
            }
        };
        
        submitForm('/', encodedData)
        .then(response => {
            if (response.ok) {
                // Success with enhanced feedback
                formMessages.classList.remove('hidden');
                successMessage.classList.remove('hidden');
                
                // Add success animation
                successMessage.classList.add('scale-in', 'animate');
                
                // Add confetti-like effect (simple version)
                createSuccessEffect();
                
                // Track successful form submission and conversion
                trackEvent('form_submit', {
                    form_name: 'contact_form',
                    project_type: projectTypeField.value,
                    budget_range: budgetRangeField.value,
                    event_category: 'conversion',
                    event_label: 'Contact Form Submission',
                    value: 1
                });
                
                // Track conversion event
                trackEvent('conversion', {
                    event_category: 'lead_generation',
                    event_label: 'Contact Form Completed',
                    value: 1,
                    currency: 'USD'
                });
                
                // Reset form with animation
                setTimeout(() => {
                    contactForm.reset();
                    messageCount.textContent = '0';
                    
                    // Remove validation classes
                    formFields.forEach(field => {
                        field.classList.remove('form-field-valid', 'border-error');
                    });
                }, 1000);
                
                console.log('Form submitted successfully');
                
                // Scroll to success message with enhanced animation
                successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
            } else {
                throw new Error('Form submission failed');
            }
        })
        .catch(error => {
            // Error
            console.error('Form submission error:', error);
            formMessages.classList.remove('hidden');
            errorMessage.classList.remove('hidden');
            
            // Scroll to error message
            errorMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
        })
        .finally(() => {
            // Reset button state
            submitButton.disabled = false;
            submitText.classList.remove('hidden');
            submitLoading.classList.add('hidden');
        });
    });
    
    // Track form interactions for analytics
    const formFields = [nameField, emailField, websiteField, projectTypeField, budgetRangeField, messageField];
    formFields.forEach(field => {
        // Track form field focus (form start)
        field.addEventListener('focus', function() {
            trackEvent('form_start', {
                form_name: 'contact_form',
                field_name: this.name,
                event_category: 'engagement',
                event_label: 'Form Field Focused'
            });
        });
        
        // Track form field completion
        field.addEventListener('blur', function() {
            if (this.value.trim()) {
                trackEvent('form_field_complete', {
                    form_name: 'contact_form',
                    field_name: this.name,
                    event_category: 'engagement',
                    event_label: 'Form Field Completed'
                });
            }
        });
    });
    
    // FAQ Accordion Functionality
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        const icon = item.querySelector('.faq-icon');
        
        question.addEventListener('click', function() {
            const isExpanded = this.getAttribute('aria-expanded') === 'true';
            
            // Close all other FAQ items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    const otherQuestion = otherItem.querySelector('.faq-question');
                    const otherAnswer = otherItem.querySelector('.faq-answer');
                    const otherIcon = otherItem.querySelector('.faq-icon');
                    
                    otherQuestion.setAttribute('aria-expanded', 'false');
                    otherAnswer.classList.remove('expanded');
                    otherAnswer.style.maxHeight = '0';
                    otherIcon.style.transform = 'rotate(0deg)';
                }
            });
            
            // Toggle current item
            if (isExpanded) {
                // Close current item
                this.setAttribute('aria-expanded', 'false');
                answer.classList.remove('expanded');
                answer.style.maxHeight = '0';
                icon.style.transform = 'rotate(0deg)';
            } else {
                // Open current item
                this.setAttribute('aria-expanded', 'true');
                answer.classList.add('expanded');
                answer.style.maxHeight = answer.scrollHeight + 'px';
                icon.style.transform = 'rotate(180deg)';
            }
        });
        
        // Handle keyboard navigation
        question.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });
    
    // Track FAQ interactions for analytics
    faqItems.forEach((item, index) => {
        const question = item.querySelector('.faq-question');
        const questionText = item.querySelector('h3').textContent.trim();
        
        question.addEventListener('click', function() {
            const isExpanded = this.getAttribute('aria-expanded') === 'true';
            
            trackEvent('faq_interaction', {
                question: questionText,
                question_index: index + 1,
                action: isExpanded ? 'close' : 'open',
                event_category: 'engagement',
                event_label: `FAQ: ${questionText}`
            });
        });
    });
    
    // Track page load performance with modern Performance API
    window.addEventListener('load', function() {
        // Use modern Performance Observer API for better performance tracking
        if ('PerformanceObserver' in window) {
            // Track Largest Contentful Paint (LCP)
            const lcpObserver = new PerformanceObserver((list) => {
                const entries = list.getEntries();
                const lastEntry = entries[entries.length - 1];
                
                trackEvent('core_web_vitals', {
                    metric: 'LCP',
                    value: Math.round(lastEntry.startTime),
                    event_category: 'performance',
                    event_label: 'Largest Contentful Paint'
                });
                
                lcpObserver.disconnect();
            });
            lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });
            
            // Track First Input Delay (FID)
            const fidObserver = new PerformanceObserver((list) => {
                const entries = list.getEntries();
                entries.forEach((entry) => {
                    trackEvent('core_web_vitals', {
                        metric: 'FID',
                        value: Math.round(entry.processingStart - entry.startTime),
                        event_category: 'performance',
                        event_label: 'First Input Delay'
                    });
                });
            });
            fidObserver.observe({ entryTypes: ['first-input'] });
            
            // Track Cumulative Layout Shift (CLS)
            let clsValue = 0;
            const clsObserver = new PerformanceObserver((list) => {
                const entries = list.getEntries();
                entries.forEach((entry) => {
                    if (!entry.hadRecentInput) {
                        clsValue += entry.value;
                    }
                });
                
                trackEvent('core_web_vitals', {
                    metric: 'CLS',
                    value: Math.round(clsValue * 1000) / 1000,
                    event_category: 'performance',
                    event_label: 'Cumulative Layout Shift'
                });
            });
            clsObserver.observe({ entryTypes: ['layout-shift'] });
        }
        
        // Fallback for older browsers using deprecated timing API
        if (window.performance && window.performance.timing) {
            const loadTime = window.performance.timing.loadEventEnd - window.performance.timing.navigationStart;
            
            trackEvent('page_load_time', {
                load_time: loadTime,
                event_category: 'performance',
                event_label: 'Page Load Time',
                value: Math.round(loadTime / 1000) // Convert to seconds
            });
        }
        
        // Track resource loading performance
        if (window.performance && window.performance.getEntriesByType) {
            const resources = window.performance.getEntriesByType('resource');
            let totalResourceTime = 0;
            let slowResources = [];
            
            resources.forEach(resource => {
                const loadTime = resource.responseEnd - resource.startTime;
                totalResourceTime += loadTime;
                
                // Track slow resources (>1 second)
                if (loadTime > 1000) {
                    slowResources.push({
                        name: resource.name,
                        loadTime: Math.round(loadTime)
                    });
                }
            });
            
            if (slowResources.length > 0) {
                trackEvent('slow_resources', {
                    count: slowResources.length,
                    total_time: Math.round(totalResourceTime),
                    event_category: 'performance',
                    event_label: 'Slow Loading Resources'
                });
            }
        }
        
        // Track initial page view with additional context
        trackEvent('page_view', {
            page_title: document.title,
            page_location: window.location.href,
            event_category: 'engagement',
            event_label: 'Initial Page View'
        });
    });
    
    // Mobile-specific enhancements
    function initMobileEnhancements() {
        // Prevent iOS zoom on form inputs
        const inputs = document.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            // Ensure font-size is at least 16px to prevent zoom
            const computedStyle = window.getComputedStyle(input);
            const fontSize = parseFloat(computedStyle.fontSize);
            if (fontSize < 16) {
                input.style.fontSize = '16px';
            }
        });
        
        // Add touch-friendly spacing for mobile
        if (window.innerWidth <= 767) {
            const interactiveElements = document.querySelectorAll('button, a:not(.nav-link):not(.mobile-nav-link)');
            interactiveElements.forEach(element => {
                const rect = element.getBoundingClientRect();
                if (rect.width < 44 || rect.height < 44) {
                    element.style.minWidth = '44px';
                    element.style.minHeight = '44px';
                    element.style.display = 'inline-flex';
                    element.style.alignItems = 'center';
                    element.style.justifyContent = 'center';
                }
            });
        }
    }
    
    // Interactive enhancements for professional feel
    function initInteractiveEnhancements() {
        // Add ripple effect to buttons
        const buttons = document.querySelectorAll('button, .btn, a[class*="bg-"]');
        buttons.forEach(button => {
            button.classList.add('ripple', 'interactive-feedback');
            
            // Add micro-animations on interaction
            button.addEventListener('mousedown', function() {
                this.classList.add('micro-pulse');
                setTimeout(() => {
                    this.classList.remove('micro-pulse');
                }, 300);
            });
            
            button.addEventListener('focus', function() {
                this.classList.add('micro-bounce');
                setTimeout(() => {
                    this.classList.remove('micro-bounce');
                }, 300);
            });
        });
        
        // Enhanced form field interactions
        const formFields = document.querySelectorAll('#contact-form input, #contact-form select, #contact-form textarea');
        formFields.forEach(field => {
            // Add success state when field is valid
            field.addEventListener('input', function() {
                if (this.checkValidity() && this.value.trim()) {
                    this.classList.add('form-field-valid');
                    this.classList.remove('border-error');
                } else {
                    this.classList.remove('form-field-valid');
                }
            });
            
            // Add typing feedback
            field.addEventListener('keydown', function() {
                this.classList.add('micro-bounce');
                setTimeout(() => {
                    this.classList.remove('micro-bounce');
                }, 150);
            });
        });
        
        // Enhanced portfolio item interactions
        const portfolioItems = document.querySelectorAll('.portfolio-item');
        portfolioItems.forEach(item => {
            item.addEventListener('mouseenter', function() {
                this.style.willChange = 'transform, box-shadow';
            });
            
            item.addEventListener('mouseleave', function() {
                this.style.willChange = 'auto';
            });
        });
        
        // Enhanced service card interactions
        const serviceCards = document.querySelectorAll('.service-card');
        serviceCards.forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.willChange = 'transform, box-shadow';
            });
            
            card.addEventListener('mouseleave', function() {
                this.style.willChange = 'auto';
            });
        });
        
        // Enhanced pricing card interactions
        const pricingCards = document.querySelectorAll('.pricing-card');
        pricingCards.forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.willChange = 'transform, box-shadow';
            });
            
            card.addEventListener('mouseleave', function() {
                this.style.willChange = 'auto';
            });
        });
        
        // Add loading states to form submission
        const submitButton = document.getElementById('submit-button');
        if (submitButton) {
            const originalSubmitHandler = submitButton.onclick;
            submitButton.addEventListener('click', function() {
                this.classList.add('btn-loading');
            });
        }
    }
    
    // Scroll-triggered animations
    function initScrollAnimations() {
        // Create intersection observer for scroll animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate');
                    
                    // Add staggered animations for child elements
                    const children = entry.target.querySelectorAll('.portfolio-item, .service-card, .pricing-card, .faq-item');
                    children.forEach((child, index) => {
                        setTimeout(() => {
                            child.classList.add('animate');
                        }, index * 100);
                    });
                }
            });
        }, observerOptions);
        
        // Add animation classes to elements
        const animatedElements = document.querySelectorAll('section > div > div, .portfolio-item, .service-card, .pricing-card, .faq-item');
        animatedElements.forEach((element, index) => {
            // Determine animation type based on position
            if (index % 3 === 0) {
                element.classList.add('fade-in-up');
            } else if (index % 3 === 1) {
                element.classList.add('fade-in-left');
            } else {
                element.classList.add('fade-in-right');
            }
            
            observer.observe(element);
        });
        
        // Special animations for hero content
        const heroContent = document.querySelector('.hero-content');
        if (heroContent) {
            heroContent.classList.add('fade-in-up', 'animate');
        }
        
        // Parallax effect for hero section
        const hero = document.getElementById('hero');
        if (hero) {
            window.addEventListener('scroll', () => {
                const scrolled = window.pageYOffset;
                const rate = scrolled * -0.5;
                hero.style.transform = `translateY(${rate}px)`;
            });
        }
    }
        
        // Improve mobile form experience
        const form = document.getElementById('contact-form');
        if (form && window.innerWidth <= 767) {
            // Add mobile-specific form enhancements
            const submitButton = document.getElementById('submit-button');
            if (submitButton) {
                submitButton.style.width = '100%';
                submitButton.style.minHeight = '48px';
            }
            
            // Improve mobile input spacing
            const formInputs = form.querySelectorAll('input, select, textarea');
            formInputs.forEach(input => {
                input.style.minHeight = '44px';
                input.style.padding = '12px 16px';
            });
        }
    }
    
    // Responsive breakpoint detection
    function detectBreakpoint() {
        const width = window.innerWidth;
        if (width <= 767) return 'mobile';
        if (width <= 1023) return 'tablet';
        return 'desktop';
    }
    
    // Handle orientation changes
    function handleOrientationChange() {
        // Recalculate viewport height for mobile browsers
        if (window.innerWidth <= 767) {
            const vh = window.innerHeight * 0.01;
            document.documentElement.style.setProperty('--vh', `${vh}px`);
        }
        
        // Re-initialize mobile enhancements
        setTimeout(initMobileEnhancements, 100);
    }
    
    // Lazy loading implementation for images
    function initLazyLoading() {
        const lazyImages = document.querySelectorAll('img[data-src], [data-bg]');
        
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        
                        // Handle regular images
                        if (img.dataset.src) {
                            img.src = img.dataset.src;
                            img.classList.remove('lazy');
                            img.classList.add('loaded');
                        }
                        
                        // Handle background images
                        if (img.dataset.bg) {
                            img.style.backgroundImage = `url(${img.dataset.bg})`;
                            img.classList.remove('lazy');
                            img.classList.add('loaded');
                        }
                        
                        observer.unobserve(img);
                    }
                });
            }, {
                rootMargin: '50px 0px',
                threshold: 0.01
            });
            
            lazyImages.forEach(img => imageObserver.observe(img));
        } else {
            // Fallback for browsers without IntersectionObserver
            lazyImages.forEach(img => {
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                }
                if (img.dataset.bg) {
                    img.style.backgroundImage = `url(${img.dataset.bg})`;
                }
                img.classList.remove('lazy');
                img.classList.add('loaded');
            });
        }
    }
    
    // Initialize lazy loading
    initLazyLoading();
    
    // Preload critical resources
    function preloadCriticalResources() {
        // Preload hero section background if it exists
        const heroSection = document.getElementById('hero');
        if (heroSection) {
            const computedStyle = window.getComputedStyle(heroSection);
            const bgImage = computedStyle.backgroundImage;
            if (bgImage && bgImage !== 'none') {
                const link = document.createElement('link');
                link.rel = 'preload';
                link.as = 'image';
                link.href = bgImage.slice(5, -2); // Remove url(" and ")
                document.head.appendChild(link);
            }
        }
        
        // Preload first portfolio item images if they exist
        const firstPortfolioItem = document.querySelector('.portfolio-item img');
        if (firstPortfolioItem && firstPortfolioItem.dataset.src) {
            const link = document.createElement('link');
            link.rel = 'preload';
            link.as = 'image';
            link.href = firstPortfolioItem.dataset.src;
            document.head.appendChild(link);
        }
    }
    
    // Initialize preloading
    preloadCriticalResources();
    
    // Track user engagement time
    let startTime = Date.now();
    let isActive = true;
    
    // Track when user becomes inactive
    document.addEventListener('visibilitychange', function() {
        if (document.hidden) {
            if (isActive) {
                const engagementTime = Date.now() - startTime;
                trackEvent('user_engagement', {
                    engagement_time: Math.round(engagementTime / 1000),
                    event_category: 'engagement',
                    event_label: 'Session Duration',
                    value: Math.round(engagementTime / 1000)
                });
                isActive = false;
            }
        } else {
            startTime = Date.now();
            isActive = true;
        }
    });
    
    // Track engagement time on page unload
    window.addEventListener('beforeunload', function() {
        if (isActive) {
            const engagementTime = Date.now() - startTime;
            trackEvent('user_engagement', {
                engagement_time: Math.round(engagementTime / 1000),
                event_category: 'engagement',
                event_label: 'Final Session Duration',
                value: Math.round(engagementTime / 1000)
            });
        }
    });
    
    // Create success effect for form submission
    function createSuccessEffect() {
        const successMessage = document.getElementById('success-message');
        if (!successMessage) return;
        
        // Create floating particles effect
        for (let i = 0; i < 6; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: absolute;
                width: 8px;
                height: 8px;
                background: #10b981;
                border-radius: 50%;
                pointer-events: none;
                z-index: 1000;
                animation: float-up 2s ease-out forwards;
            `;
            
            const rect = successMessage.getBoundingClientRect();
            particle.style.left = (rect.left + Math.random() * rect.width) + 'px';
            particle.style.top = (rect.top + rect.height / 2) + 'px';
            
            document.body.appendChild(particle);
            
            // Remove particle after animation
            setTimeout(() => {
                if (particle.parentNode) {
                    particle.parentNode.removeChild(particle);
                }
            }, 2000);
        }
        
        // Add CSS for float-up animation if not exists
        if (!document.getElementById('success-animations')) {
            const style = document.createElement('style');
            style.id = 'success-animations';
            style.textContent = `
                @keyframes float-up {
                    0% {
                        opacity: 1;
                        transform: translateY(0) scale(1);
                    }
                    100% {
                        opacity: 0;
                        transform: translateY(-100px) scale(0.5);
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }
});