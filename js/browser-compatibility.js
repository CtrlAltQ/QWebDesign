// Cross-Browser Compatibility Module
// Handles browser-specific fixes and fallbacks for CtrlAltQ website

(function() {
    'use strict';
    
    // Browser detection utility
    const BrowserDetect = {
        isIE: function() {
            return navigator.userAgent.indexOf('MSIE') !== -1 || navigator.userAgent.indexOf('Trident/') !== -1;
        },
        isEdge: function() {
            return navigator.userAgent.indexOf('Edge') !== -1;
        },
        isFirefox: function() {
            return navigator.userAgent.indexOf('Firefox') !== -1;
        },
        isSafari: function() {
            return navigator.userAgent.indexOf('Safari') !== -1 && navigator.userAgent.indexOf('Chrome') === -1;
        },
        isChrome: function() {
            return navigator.userAgent.indexOf('Chrome') !== -1 && navigator.userAgent.indexOf('Edge') === -1;
        },
        getVersion: function() {
            const userAgent = navigator.userAgent;
            let version = 'Unknown';
            
            if (this.isChrome()) {
                const match = userAgent.match(/Chrome\/(\d+)/);
                version = match ? match[1] : 'Unknown';
            } else if (this.isFirefox()) {
                const match = userAgent.match(/Firefox\/(\d+)/);
                version = match ? match[1] : 'Unknown';
            } else if (this.isSafari()) {
                const match = userAgent.match(/Version\/(\d+)/);
                version = match ? match[1] : 'Unknown';
            } else if (this.isEdge()) {
                const match = userAgent.match(/Edge\/(\d+)/);
                version = match ? match[1] : 'Unknown';
            }
            
            return version;
        }
    };
    
    // CSS Grid and Flexbox fallbacks
    const GridFlexboxFallbacks = {
        init: function() {
            // Check for CSS Grid support
            if (!this.supportsGrid()) {
                this.addGridFallbacks();
            }
            
            // Check for Flexbox support
            if (!this.supportsFlexbox()) {
                this.addFlexboxFallbacks();
            }
            
            // Add browser-specific classes
            this.addBrowserClasses();
        },
        
        supportsGrid: function() {
            return CSS.supports('display', 'grid');
        },
        
        supportsFlexbox: function() {
            return CSS.supports('display', 'flex');
        },
        
        addGridFallbacks: function() {
            console.log('Adding CSS Grid fallbacks for older browsers');
            
            // Create fallback styles for grid layouts
            const fallbackCSS = `
                /* Grid fallbacks for older browsers */
                .grid-fallback {
                    display: block;
                    width: 100%;
                }
                
                .grid-fallback > * {
                    display: inline-block;
                    vertical-align: top;
                    width: 100%;
                    margin-bottom: 1rem;
                }
                
                /* Portfolio grid fallback */
                @media (min-width: 768px) {
                    .portfolio-grid-fallback > * {
                        width: 48%;
                        margin-right: 2%;
                    }
                    .portfolio-grid-fallback > *:nth-child(2n) {
                        margin-right: 0;
                    }
                }
                
                @media (min-width: 1024px) {
                    .portfolio-grid-fallback > * {
                        width: 31.333%;
                        margin-right: 2%;
                    }
                    .portfolio-grid-fallback > *:nth-child(3n) {
                        margin-right: 0;
                    }
                    .portfolio-grid-fallback > *:nth-child(2n) {
                        margin-right: 2%;
                    }
                }
                
                /* Services grid fallback */
                @media (min-width: 768px) {
                    .services-grid-fallback > * {
                        width: 48%;
                        margin-right: 2%;
                    }
                    .services-grid-fallback > *:nth-child(2n) {
                        margin-right: 0;
                    }
                }
                
                @media (min-width: 1024px) {
                    .services-grid-fallback > * {
                        width: 31.333%;
                        margin-right: 2%;
                    }
                    .services-grid-fallback > *:nth-child(3n) {
                        margin-right: 0;
                    }
                    .services-grid-fallback > *:nth-child(2n) {
                        margin-right: 2%;
                    }
                }
                
                /* Pricing grid fallback */
                @media (min-width: 768px) {
                    .pricing-grid-fallback > * {
                        width: 48%;
                        margin-right: 2%;
                    }
                    .pricing-grid-fallback > *:nth-child(2n) {
                        margin-right: 0;
                    }
                }
                
                @media (min-width: 1024px) {
                    .pricing-grid-fallback > * {
                        width: 31.333%;
                        margin-right: 2%;
                    }
                    .pricing-grid-fallback > *:nth-child(3n) {
                        margin-right: 0;
                    }
                    .pricing-grid-fallback > *:nth-child(2n) {
                        margin-right: 2%;
                    }
                }
            `;
            
            this.injectCSS(fallbackCSS);
            
            // Apply fallback classes to grid containers
            const gridContainers = document.querySelectorAll('.grid');
            gridContainers.forEach(container => {
                container.classList.add('grid-fallback');
                
                // Add specific fallback classes based on content
                if (container.closest('#portfolio')) {
                    container.classList.add('portfolio-grid-fallback');
                } else if (container.closest('#services')) {
                    container.classList.add('services-grid-fallback');
                } else if (container.closest('#pricing')) {
                    container.classList.add('pricing-grid-fallback');
                }
            });
        },
        
        addFlexboxFallbacks: function() {
            console.log('Adding Flexbox fallbacks for older browsers');
            
            const fallbackCSS = `
                /* Flexbox fallbacks for older browsers */
                .flex-fallback {
                    display: block;
                    width: 100%;
                }
                
                .flex-fallback > * {
                    display: inline-block;
                    vertical-align: top;
                }
                
                .flex-fallback.justify-center > * {
                    text-align: center;
                }
                
                .flex-fallback.justify-between > * {
                    width: 48%;
                }
                
                .flex-fallback.justify-between > *:first-child {
                    float: left;
                }
                
                .flex-fallback.justify-between > *:last-child {
                    float: right;
                }
                
                .flex-fallback.items-center > * {
                    vertical-align: middle;
                }
                
                /* Navigation fallback */
                .nav-fallback {
                    display: block;
                    width: 100%;
                }
                
                .nav-fallback > * {
                    display: inline-block;
                    margin-right: 1rem;
                }
                
                /* Hero section fallback */
                .hero-fallback {
                    text-align: center;
                    padding: 2rem 0;
                }
                
                .hero-fallback > * {
                    display: block;
                    margin: 0 auto 1rem;
                }
            `;
            
            this.injectCSS(fallbackCSS);
            
            // Apply fallback classes to flex containers
            const flexContainers = document.querySelectorAll('.flex');
            flexContainers.forEach(container => {
                container.classList.add('flex-fallback');
                
                // Copy justify and align classes for fallback styling
                if (container.classList.contains('justify-center')) {
                    container.classList.add('justify-center');
                }
                if (container.classList.contains('justify-between')) {
                    container.classList.add('justify-between');
                }
                if (container.classList.contains('items-center')) {
                    container.classList.add('items-center');
                }
            });
        },
        
        addBrowserClasses: function() {
            const html = document.documentElement;
            
            if (BrowserDetect.isIE()) {
                html.classList.add('browser-ie');
            } else if (BrowserDetect.isEdge()) {
                html.classList.add('browser-edge');
            } else if (BrowserDetect.isFirefox()) {
                html.classList.add('browser-firefox');
            } else if (BrowserDetect.isSafari()) {
                html.classList.add('browser-safari');
            } else if (BrowserDetect.isChrome()) {
                html.classList.add('browser-chrome');
            }
            
            html.classList.add('browser-version-' + BrowserDetect.getVersion());
        },
        
        injectCSS: function(css) {
            const style = document.createElement('style');
            style.type = 'text/css';
            style.innerHTML = css;
            document.head.appendChild(style);
        }
    };
    
    // Form compatibility fixes
    const FormCompatibility = {
        init: function() {
            this.addPlaceholderSupport();
            this.addHTML5ValidationSupport();
            this.fixFormSubmission();
            this.addInputTypeSupport();
        },
        
        addPlaceholderSupport: function() {
            // Check if placeholder is supported
            if (!('placeholder' in document.createElement('input'))) {
                console.log('Adding placeholder support for older browsers');
                
                const inputs = document.querySelectorAll('input[placeholder], textarea[placeholder]');
                inputs.forEach(input => {
                    const placeholder = input.getAttribute('placeholder');
                    
                    // Set initial placeholder text
                    if (!input.value) {
                        input.value = placeholder;
                        input.style.color = '#999';
                    }
                    
                    // Handle focus
                    input.addEventListener('focus', function() {
                        if (this.value === placeholder) {
                            this.value = '';
                            this.style.color = '';
                        }
                    });
                    
                    // Handle blur
                    input.addEventListener('blur', function() {
                        if (!this.value) {
                            this.value = placeholder;
                            this.style.color = '#999';
                        }
                    });
                    
                    // Handle form submission
                    const form = input.closest('form');
                    if (form) {
                        form.addEventListener('submit', function() {
                            if (input.value === placeholder) {
                                input.value = '';
                            }
                        });
                    }
                });
            }
        },
        
        addHTML5ValidationSupport: function() {
            // Check if HTML5 validation is supported
            if (!document.createElement('input').checkValidity) {
                console.log('Adding HTML5 validation support for older browsers');
                
                // Simple email validation
                const emailInputs = document.querySelectorAll('input[type="email"]');
                emailInputs.forEach(input => {
                    input.addEventListener('blur', function() {
                        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                        if (this.value && !emailRegex.test(this.value)) {
                            this.setCustomValidity('Please enter a valid email address');
                        } else {
                            this.setCustomValidity('');
                        }
                    });
                });
                
                // Required field validation
                const requiredInputs = document.querySelectorAll('input[required], select[required], textarea[required]');
                requiredInputs.forEach(input => {
                    input.addEventListener('blur', function() {
                        if (!this.value.trim()) {
                            this.setCustomValidity('This field is required');
                        } else {
                            this.setCustomValidity('');
                        }
                    });
                });
            }
        },
        
        fixFormSubmission: function() {
            // Ensure form submission works across all browsers
            const forms = document.querySelectorAll('form');
            forms.forEach(form => {
                // Add method and action if missing
                if (!form.getAttribute('method')) {
                    form.setAttribute('method', 'POST');
                }
                
                // Ensure proper encoding
                if (!form.getAttribute('enctype')) {
                    form.setAttribute('enctype', 'application/x-www-form-urlencoded');
                }
                
                // Fix submit button behavior in older browsers
                const submitButtons = form.querySelectorAll('button[type="submit"], input[type="submit"]');
                submitButtons.forEach(button => {
                    button.addEventListener('click', function(e) {
                        // Ensure form validation runs
                        if (form.checkValidity && !form.checkValidity()) {
                            e.preventDefault();
                            return false;
                        }
                    });
                });
            });
        },
        
        addInputTypeSupport: function() {
            // Add support for HTML5 input types in older browsers
            const inputTypes = ['email', 'url', 'tel', 'number', 'date'];
            
            inputTypes.forEach(type => {
                const testInput = document.createElement('input');
                testInput.setAttribute('type', type);
                
                // If browser doesn't support the input type, it falls back to text
                if (testInput.type === 'text') {
                    const inputs = document.querySelectorAll(`input[type="${type}"]`);
                    inputs.forEach(input => {
                        // Add appropriate keyboard for mobile
                        if (type === 'email') {
                            input.setAttribute('inputmode', 'email');
                        } else if (type === 'url') {
                            input.setAttribute('inputmode', 'url');
                        } else if (type === 'tel') {
                            input.setAttribute('inputmode', 'tel');
                        } else if (type === 'number') {
                            input.setAttribute('inputmode', 'numeric');
                        }
                        
                        // Add pattern for validation
                        if (type === 'email' && !input.getAttribute('pattern')) {
                            input.setAttribute('pattern', '[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,}$');$');
                        }
                    });
                }
            });
        }
    };
    
    // JavaScript compatibility fixes
    const JSCompatibility = {
        init: function() {
            this.addPolyfills();
            this.fixEventListeners();
            this.fixArrayMethods();
            this.fixObjectMethods();
        },
        
        addPolyfills: function() {
            // Array.from polyfill
            if (!Array.from) {
                Array.from = function(arrayLike) {
                    return Array.prototype.slice.call(arrayLike);
                };
            }
            
            // Array.forEach polyfill
            if (!Array.prototype.forEach) {
                Array.prototype.forEach = function(callback, thisArg) {
                    for (var i = 0; i < this.length; i++) {
                        callback.call(thisArg, this[i], i, this);
                    }
                };
            }
            
            // Object.assign polyfill
            if (!Object.assign) {
                Object.assign = function(target) {
                    for (var i = 1; i < arguments.length; i++) {
                        var source = arguments[i];
                        for (var key in source) {
                            if (source.hasOwnProperty(key)) {
                                target[key] = source[key];
                            }
                        }
                    }
                    return target;
                };
            }
            
            // classList polyfill for IE9
            if (!('classList' in document.createElement('_'))) {
                (function(view) {
                    if (!('Element' in view)) return;
                    
                    var classListProp = 'classList',
                        protoProp = 'prototype',
                        elemCtrProto = view.Element[protoProp],
                        objCtr = Object,
                        strTrim = String[protoProp].trim || function() {
                            return this.replace(/^\s+|\s+$/g, '');
                        },
                        arrIndexOf = Array[protoProp].indexOf || function(item) {
                            var i = 0, len = this.length;
                            for (; i < len; i++) {
                                if (i in this && this[i] === item) {
                                    return i;
                                }
                            }
                            return -1;
                        },
                        DOMTokenList = function(el) {
                            this.el = el;
                            var classes = el.className.replace(/^\s+|\s+$/g, '').split(/\s+/);
                            for (var i = 0; i < classes.length; i++) {
                                this.push(classes[i]);
                            }
                            this._updateClassName = function() {
                                el.className = this.toString();
                            };
                        },
                        tokenListProto = DOMTokenList[protoProp] = [],
                        tokenListGetter = function() {
                            return new DOMTokenList(this);
                        };
                    
                    tokenListProto.item = function(i) {
                        return this[i] || null;
                    };
                    
                    tokenListProto.contains = function(token) {
                        token += '';
                        return arrIndexOf.call(this, token) !== -1;
                    };
                    
                    tokenListProto.add = function() {
                        var tokens = arguments,
                            i = 0,
                            l = tokens.length,
                            token,
                            updated = false;
                        do {
                            token = tokens[i] + '';
                            if (arrIndexOf.call(this, token) === -1) {
                                this.push(token);
                                updated = true;
                            }
                        } while (++i < l);
                        
                        if (updated) {
                            this._updateClassName();
                        }
                    };
                    
                    tokenListProto.remove = function() {
                        var tokens = arguments,
                            i = 0,
                            l = tokens.length,
                            token,
                            updated = false,
                            index;
                        do {
                            token = tokens[i] + '';
                            index = arrIndexOf.call(this, token);
                            while (index !== -1) {
                                this.splice(index, 1);
                                updated = true;
                                index = arrIndexOf.call(this, token);
                            }
                        } while (++i < l);
                        
                        if (updated) {
                            this._updateClassName();
                        }
                    };
                    
                    tokenListProto.toggle = function(token, force) {
                        token += '';
                        
                        var result = this.contains(token),
                            method = result ?
                                force !== true && 'remove' :
                                force !== false && 'add';
                        
                        if (method) {
                            this[method](token);
                        }
                        
                        if (force === true || force === false) {
                            return force;
                        } else {
                            return !result;
                        }
                    };
                    
                    tokenListProto.toString = function() {
                        return this.join(' ');
                    };
                    
                    if (objCtr.defineProperty) {
                        var defineProperty = {
                            get: tokenListGetter,
                            enumerable: true,
                            configurable: true
                        };
                        try {
                            objCtr.defineProperty(elemCtrProto, classListProp, defineProperty);
                        } catch (ex) {
                            if (ex.number === -0x7FF5EC54) {
                                defineProperty.enumerable = false;
                                objCtr.defineProperty(elemCtrProto, classListProp, defineProperty);
                            }
                        }
                    } else if (objCtr[protoProp].__defineGetter__) {
                        elemCtrProto.__defineGetter__(classListProp, tokenListGetter);
                    }
                }(self));
            }
            
            // requestAnimationFrame polyfill
            if (!window.requestAnimationFrame) {
                window.requestAnimationFrame = function(callback) {
                    return setTimeout(callback, 16);
                };
            }
            
            if (!window.cancelAnimationFrame) {
                window.cancelAnimationFrame = function(id) {
                    clearTimeout(id);
                };
            }
        },
        
        fixEventListeners: function() {
            // addEventListener polyfill for IE8
            if (!Element.prototype.addEventListener) {
                Element.prototype.addEventListener = function(event, handler, useCapture) {
                    var element = this;
                    var eventName = 'on' + event;
                    
                    if (!element[eventName]) {
                        element[eventName] = function(e) {
                            var event = e || window.event;
                            event.target = event.target || event.srcElement;
                            event.preventDefault = event.preventDefault || function() {
                                event.returnValue = false;
                            };
                            event.stopPropagation = event.stopPropagation || function() {
                                event.cancelBubble = true;
                            };
                            
                            handler.call(element, event);
                        };
                    }
                };
            }
            
            if (!Element.prototype.removeEventListener) {
                Element.prototype.removeEventListener = function(event, handler, useCapture) {
                    this['on' + event] = null;
                };
            }
        },
        
        fixArrayMethods: function() {
            // Array.isArray polyfill
            if (!Array.isArray) {
                Array.isArray = function(arg) {
                    return Object.prototype.toString.call(arg) === '[object Array]';
                };
            }
            
            // Array.prototype.indexOf polyfill
            if (!Array.prototype.indexOf) {
                Array.prototype.indexOf = function(searchElement, fromIndex) {
                    var k;
                    if (this == null) {
                        throw new TypeError('"this" is null or not defined');
                    }
                    
                    var o = Object(this);
                    var len = parseInt(o.length) || 0;
                    if (len === 0) {
                        return -1;
                    }
                    
                    var n = parseInt(fromIndex) || 0;
                    var k;
                    if (n >= len) {
                        return -1;
                    }
                    
                    k = Math.max(n >= 0 ? n : len - Math.abs(n), 0);
                    
                    for (; k < len; k++) {
                        if (k in o && o[k] === searchElement) {
                            return k;
                        }
                    }
                    return -1;
                };
            }
        },
        
        fixObjectMethods: function() {
            // Object.keys polyfill
            if (!Object.keys) {
                Object.keys = function(obj) {
                    var keys = [];
                    for (var key in obj) {
                        if (obj.hasOwnProperty(key)) {
                            keys.push(key);
                        }
                    }
                    return keys;
                };
            }
        }
    };
    
    // CSS compatibility fixes
    const CSSCompatibility = {
        init: function() {
            this.addVendorPrefixes();
            this.fixTransitions();
            this.fixTransforms();
            this.addIEFixes();
        },
        
        addVendorPrefixes: function() {
            const prefixedCSS = `
                /* Vendor prefixes for better browser support */
                .transition-all {
                    -webkit-transition: all 0.3s ease;
                    -moz-transition: all 0.3s ease;
                    -ms-transition: all 0.3s ease;
                    -o-transition: all 0.3s ease;
                    transition: all 0.3s ease;
                }
                
                .transform-hover:hover {
                    -webkit-transform: translateY(-8px) scale(1.02);
                    -moz-transform: translateY(-8px) scale(1.02);
                    -ms-transform: translateY(-8px) scale(1.02);
                    -o-transform: translateY(-8px) scale(1.02);
                    transform: translateY(-8px) scale(1.02);
                }
                
                .border-radius {
                    -webkit-border-radius: 0.5rem;
                    -moz-border-radius: 0.5rem;
                    border-radius: 0.5rem;
                }
                
                .box-shadow {
                    -webkit-box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1);
                    -moz-box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1);
                    box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1);
                }
                
                .gradient-bg {
                    background: #2563eb; /* Fallback */
                    background: -webkit-linear-gradient(135deg, #2563eb, #10b981);
                    background: -moz-linear-gradient(135deg, #2563eb, #10b981);
                    background: -ms-linear-gradient(135deg, #2563eb, #10b981);
                    background: -o-linear-gradient(135deg, #2563eb, #10b981);
                    background: linear-gradient(135deg, #2563eb, #10b981);
                }
            `;
            
            this.injectCSS(prefixedCSS);
        },
        
        fixTransitions: function() {
            // Add transition classes to elements that need them
            const transitionElements = document.querySelectorAll(
                'button, .btn, a[class*="bg-"], .portfolio-item, .service-card, .pricing-card, .nav-link'
            );
            
            transitionElements.forEach(element => {
                element.classList.add('transition-all');
            });
        },
        
        fixTransforms: function() {
            // Add transform classes to hover elements
            const hoverElements = document.querySelectorAll('.portfolio-item, .service-card, .pricing-card');
            hoverElements.forEach(element => {
                element.classList.add('transform-hover');
            });
        },
        
        addIEFixes: function() {
            if (BrowserDetect.isIE()) {
                const ieFixCSS = `
                    /* Internet Explorer specific fixes */
                    .ie-fix {
                        zoom: 1; /* Trigger hasLayout */
                    }
                    
                    /* Fix for IE box model */
                    * {
                        -webkit-box-sizing: border-box;
                        -moz-box-sizing: border-box;
                        box-sizing: border-box;
                    }
                    
                    /* Fix for IE PNG transparency */
                    .png-fix {
                        behavior: url(iepngfix.htc);
                    }
                    
                    /* Fix for IE min-height */
                    .min-height-fix {
                        height: auto !important;
                        height: 100vh;
                        min-height: 100vh;
                    }
                    
                    /* Fix for IE flexbox alternative */
                    .ie-flex {
                        display: table;
                        width: 100%;
                    }
                    
                    .ie-flex > * {
                        display: table-cell;
                        vertical-align: middle;
                    }
                `;
                
                this.injectCSS(ieFixCSS);
                
                // Apply IE-specific classes
                document.documentElement.classList.add('ie-browser');
                
                const flexElements = document.querySelectorAll('.flex');
                flexElements.forEach(element => {
                    element.classList.add('ie-flex');
                });
                
                const minHeightElements = document.querySelectorAll('.min-h-screen');
                minHeightElements.forEach(element => {
                    element.classList.add('min-height-fix');
                });
            }
        },
        
        injectCSS: function(css) {
            const style = document.createElement('style');
            style.type = 'text/css';
            if (style.styleSheet) {
                // IE
                style.styleSheet.cssText = css;
            } else {
                style.appendChild(document.createTextNode(css));
            }
            document.head.appendChild(style);
        }
    };
    
    // Performance compatibility
    const PerformanceCompatibility = {
        init: function() {
            this.addIntersectionObserverPolyfill();
            this.addPerformancePolyfills();
        },
        
        addIntersectionObserverPolyfill: function() {
            if (!('IntersectionObserver' in window)) {
                console.log('Adding IntersectionObserver polyfill');
                
                // Simple fallback for scroll animations
                window.IntersectionObserver = function(callback, options) {
                    this.callback = callback;
                    this.options = options || {};
                    this.elements = [];
                };
                
                window.IntersectionObserver.prototype.observe = function(element) {
                    this.elements.push(element);
                    
                    // Trigger immediately for fallback
                    setTimeout(() => {
                        this.callback([{
                            target: element,
                            isIntersecting: true,
                            intersectionRatio: 1
                        }]);
                    }, 100);
                };
                
                window.IntersectionObserver.prototype.unobserve = function(element) {
                    const index = this.elements.indexOf(element);
                    if (index > -1) {
                        this.elements.splice(index, 1);
                    }
                };
                
                window.IntersectionObserver.prototype.disconnect = function() {
                    this.elements = [];
                };
            }
        },
        
        addPerformancePolyfills: function() {
            // Performance.now polyfill
            if (!window.performance || !window.performance.now) {
                window.performance = window.performance || {};
                window.performance.now = function() {
                    return Date.now();
                };
            }
            
            // PerformanceObserver polyfill (basic)
            if (!window.PerformanceObserver) {
                window.PerformanceObserver = function(callback) {
                    this.callback = callback;
                };
                
                window.PerformanceObserver.prototype.observe = function(options) {
                    // Basic fallback - just call callback with empty entries
                    setTimeout(() => {
                        this.callback({
                            getEntries: function() {
                                return [];
                            }
                        });
                    }, 1000);
                };
                
                window.PerformanceObserver.prototype.disconnect = function() {
                    // No-op
                };
            }
        }
    };
    
    // Main initialization
    const BrowserCompatibility = {
        init: function() {
            console.log('Initializing cross-browser compatibility fixes...');
            console.log('Browser:', this.getBrowserInfo());
            
            // Initialize all compatibility modules
            GridFlexboxFallbacks.init();
            FormCompatibility.init();
            JSCompatibility.init();
            CSSCompatibility.init();
            PerformanceCompatibility.init();
            
            // Add browser-specific fixes
            this.addBrowserSpecificFixes();
            
            console.log('Cross-browser compatibility initialization complete');
        },
        
        getBrowserInfo: function() {
            return {
                isIE: BrowserDetect.isIE(),
                isEdge: BrowserDetect.isEdge(),
                isFirefox: BrowserDetect.isFirefox(),
                isSafari: BrowserDetect.isSafari(),
                isChrome: BrowserDetect.isChrome(),
                version: BrowserDetect.getVersion(),
                userAgent: navigator.userAgent
            };
        },
        
        addBrowserSpecificFixes: function() {
            // Safari-specific fixes
            if (BrowserDetect.isSafari()) {
                this.addSafariFixes();
            }
            
            // Firefox-specific fixes
            if (BrowserDetect.isFirefox()) {
                this.addFirefoxFixes();
            }
            
            // Edge-specific fixes
            if (BrowserDetect.isEdge()) {
                this.addEdgeFixes();
            }
        },
        
        addSafariFixes: function() {
            console.log('Applying Safari-specific fixes');
            
            const safariCSS = `
                /* Safari-specific fixes */
                input[type="email"],
                input[type="text"],
                input[type="url"],
                select,
                textarea {
                    -webkit-appearance: none;
                    -webkit-border-radius: 0;
                }
                
                /* Fix for Safari button styling */
                button,
                input[type="submit"],
                input[type="button"] {
                    -webkit-appearance: none;
                    -webkit-border-radius: 0;
                }
                
                /* Fix for Safari smooth scrolling */
                html {
                    -webkit-scroll-behavior: smooth;
                }
                
                /* Fix for Safari transform issues */
                .portfolio-item,
                .service-card,
                .pricing-card {
                    -webkit-transform: translateZ(0);
                    -webkit-backface-visibility: hidden;
                }
            `;
            
            CSSCompatibility.injectCSS(safariCSS);
        },
        
        addFirefoxFixes: function() {
            console.log('Applying Firefox-specific fixes');
            
            const firefoxCSS = `
                /* Firefox-specific fixes */
                input[type="email"],
                input[type="text"],
                input[type="url"],
                select,
                textarea {
                    -moz-appearance: none;
                }
                
                /* Fix for Firefox button styling */
                button,
                input[type="submit"],
                input[type="button"] {
                    -moz-appearance: none;
                }
                
                /* Fix for Firefox outline */
                button::-moz-focus-inner,
                input[type="submit"]::-moz-focus-inner,
                input[type="button"]::-moz-focus-inner {
                    border: 0;
                    padding: 0;
                }
            `;
            
            CSSCompatibility.injectCSS(firefoxCSS);
        },
        
        addEdgeFixes: function() {
            console.log('Applying Edge-specific fixes');
            
            const edgeCSS = `
                /* Edge-specific fixes */
                input[type="email"],
                input[type="text"],
                input[type="url"],
                select,
                textarea {
                    -ms-appearance: none;
                }
                
                /* Fix for Edge grid issues */
                .grid {
                    -ms-grid-columns: 1fr;
                    -ms-grid-rows: auto;
                }
                
                /* Fix for Edge flexbox issues */
                .flex {
                    -ms-flex-direction: row;
                    -ms-flex-wrap: nowrap;
                }
            `;
            
            CSSCompatibility.injectCSS(edgeCSS);
        }
    };
    
    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function() {
            BrowserCompatibility.init();
        });
    } else {
        BrowserCompatibility.init();
    }
    
    // Export for testing
    window.BrowserCompatibility = BrowserCompatibility;
    
})();      
                  }
                    });
                }
            });
        }
    };
    
    // CSS compatibility fixes
    const CSSCompatibility = {
        init: function() {
            this.addVendorPrefixes();
            this.fixTransitions();
            this.fixTransforms();
            this.addIEFixes();
        },
        
        addVendorPrefixes: function() {
            const prefixedCSS = `
                /* Vendor prefixes for better browser support */
                .transition-all {
                    -webkit-transition: all 0.3s ease;
                    -moz-transition: all 0.3s ease;
                    -ms-transition: all 0.3s ease;
                    -o-transition: all 0.3s ease;
                    transition: all 0.3s ease;
                }
                
                .transform-hover:hover {
                    -webkit-transform: translateY(-8px) scale(1.02);
                    -moz-transform: translateY(-8px) scale(1.02);
                    -ms-transform: translateY(-8px) scale(1.02);
                    -o-transform: translateY(-8px) scale(1.02);
                    transform: translateY(-8px) scale(1.02);
                }
                
                .border-radius {
                    -webkit-border-radius: 0.5rem;
                    -moz-border-radius: 0.5rem;
                    border-radius: 0.5rem;
                }
                
                .box-shadow {
                    -webkit-box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1);
                    -moz-box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1);
                    box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1);
                }
                
                .gradient-bg {
                    background: #2563eb; /* Fallback */
                    background: -webkit-linear-gradient(135deg, #2563eb, #10b981);
                    background: -moz-linear-gradient(135deg, #2563eb, #10b981);
                    background: -ms-linear-gradient(135deg, #2563eb, #10b981);
                    background: -o-linear-gradient(135deg, #2563eb, #10b981);
                    background: linear-gradient(135deg, #2563eb, #10b981);
                }
            `;
            
            this.injectCSS(prefixedCSS);
        },
        
        fixTransitions: function() {
            // Add transition classes to elements that need them
            const transitionElements = document.querySelectorAll(
                'button, .btn, a[class*="bg-"], .portfolio-item, .service-card, .pricing-card'
            );
            
            transitionElements.forEach(element => {
                if (!element.classList.contains('transition-all')) {
                    element.classList.add('transition-all');
                }
            });
        },
        
        fixTransforms: function() {
            // Add transform classes to hover elements
            const transformElements = document.querySelectorAll(
                '.portfolio-item, .service-card, .pricing-card'
            );
            
            transformElements.forEach(element => {
                element.classList.add('transform-hover');
            });
        },
        
        addIEFixes: function() {
            if (BrowserDetect.isIE()) {
                const ieFixCSS = `
                    /* IE-specific fixes */
                    .ie-fix {
                        zoom: 1; /* Trigger hasLayout */
                    }
                    
                    .ie-clearfix:after {
                        content: "";
                        display: table;
                        clear: both;
                    }
                    
                    /* IE flexbox fixes */
                    .ie-flex {
                        display: -ms-flexbox;
                        display: flex;
                    }
                    
                    .ie-flex-center {
                        -ms-flex-pack: center;
                        justify-content: center;
                        -ms-flex-align: center;
                        align-items: center;
                    }
                `;
                
                this.injectCSS(ieFixCSS);
                
                // Apply IE fix classes
                const flexElements = document.querySelectorAll('.flex');
                flexElements.forEach(element => {
                    element.classList.add('ie-flex');
                    if (element.classList.contains('justify-center') || element.classList.contains('items-center')) {
                        element.classList.add('ie-flex-center');
                    }
                });
            }
        },
        
        injectCSS: function(css) {
            const style = document.createElement('style');
            style.type = 'text/css';
            style.innerHTML = css;
            document.head.appendChild(style);
        }
    };
    
    // Form submission testing
    const FormSubmissionTest = {
        init: function() {
            this.testNetlifyForms();
            this.testFormValidation();
            this.testFormData();
        },
        
        testNetlifyForms: function() {
            console.log('Testing Netlify Forms compatibility...');
            
            const contactForm = document.getElementById('contact-form');
            if (contactForm) {
                // Check if form has proper Netlify attributes
                const hasNetlifyAttribute = contactForm.hasAttribute('netlify') || 
                                          contactForm.hasAttribute('data-netlify');
                const hasHoneypot = contactForm.querySelector('input[name="bot-field"]');
                
                if (hasNetlifyAttribute) {
                    console.log('✓ Netlify form attribute found');
                } else {
                    console.warn('⚠ Netlify form attribute missing');
                }
                
                if (hasHoneypot) {
                    console.log('✓ Honeypot field found');
                } else {
                    console.warn('⚠ Honeypot field missing');
                }
                
                // Test form submission method
                this.testFormSubmissionMethod(contactForm);
            } else {
                console.warn('⚠ Contact form not found');
            }
        },
        
        testFormSubmissionMethod: function(form) {
            // Create a test submission without actually submitting
            const formData = new FormData(form);
            const urlEncodedData = new URLSearchParams(formData).toString();
            
            // Test if fetch is available
            if (typeof fetch === 'function') {
                console.log('✓ Fetch API available for form submission');
            } else {
                console.warn('⚠ Fetch API not available, will need XMLHttpRequest fallback');
                this.addFetchPolyfill();
            }
            
            // Test URLSearchParams
            if (typeof URLSearchParams === 'function') {
                console.log('✓ URLSearchParams available');
            } else {
                console.warn('⚠ URLSearchParams not available, will need polyfill');
                this.addURLSearchParamsPolyfill();
            }
        },
        
        testFormValidation: function() {
            const form = document.getElementById('contact-form');
            if (form) {
                // Test HTML5 validation
                if (typeof form.checkValidity === 'function') {
                    console.log('✓ HTML5 form validation available');
                } else {
                    console.warn('⚠ HTML5 form validation not available');
                }
                
                // Test individual field validation
                const emailField = form.querySelector('input[type="email"]');
                if (emailField && typeof emailField.checkValidity === 'function') {
                    console.log('✓ Field-level validation available');
                } else {
                    console.warn('⚠ Field-level validation not available');
                }
            }
        },
        
        testFormData: function() {
            if (typeof FormData === 'function') {
                console.log('✓ FormData API available');
                
                // Test FormData functionality
                try {
                    const testForm = document.createElement('form');
                    const testInput = document.createElement('input');
                    testInput.name = 'test';
                    testInput.value = 'value';
                    testForm.appendChild(testInput);
                    
                    const formData = new FormData(testForm);
                    if (formData.get('test') === 'value') {
                        console.log('✓ FormData functionality working');
                    } else {
                        console.warn('⚠ FormData functionality issue');
                    }
                } catch (error) {
                    console.error('✗ FormData test failed:', error);
                }
            } else {
                console.warn('⚠ FormData API not available');
                this.addFormDataPolyfill();
            }
        },
        
        addFetchPolyfill: function() {
            // Simple fetch polyfill for older browsers
            if (!window.fetch) {
                window.fetch = function(url, options) {
                    return new Promise(function(resolve, reject) {
                        const xhr = new XMLHttpRequest();
                        xhr.open(options.method || 'GET', url);
                        
                        if (options.headers) {
                            Object.keys(options.headers).forEach(function(key) {
                                xhr.setRequestHeader(key, options.headers[key]);
                            });
                        }
                        
                        xhr.onload = function() {
                            resolve({
                                ok: xhr.status >= 200 && xhr.status < 300,
                                status: xhr.status,
                                text: function() {
                                    return Promise.resolve(xhr.responseText);
                                }
                            });
                        };
                        
                        xhr.onerror = function() {
                            reject(new Error('Network error'));
                        };
                        
                        xhr.send(options.body || null);
                    });
                };
            }
        },
        
        addURLSearchParamsPolyfill: function() {
            if (!window.URLSearchParams) {
                window.URLSearchParams = function(formData) {
                    this.params = {};
                    
                    if (formData && typeof formData.entries === 'function') {
                        const entries = formData.entries();
                        let entry = entries.next();
                        while (!entry.done) {
                            this.params[entry.value[0]] = entry.value[1];
                            entry = entries.next();
                        }
                    }
                    
                    this.toString = function() {
                        const pairs = [];
                        for (const key in this.params) {
                            if (this.params.hasOwnProperty(key)) {
                                pairs.push(encodeURIComponent(key) + '=' + encodeURIComponent(this.params[key]));
                            }
                        }
                        return pairs.join('&');
                    };
                };
            }
        },
        
        addFormDataPolyfill: function() {
            if (!window.FormData) {
                window.FormData = function(form) {
                    this.data = {};
                    
                    if (form) {
                        const elements = form.elements;
                        for (let i = 0; i < elements.length; i++) {
                            const element = elements[i];
                            if (element.name && element.value) {
                                this.data[element.name] = element.value;
                            }
                        }
                    }
                    
                    this.append = function(name, value) {
                        this.data[name] = value;
                    };
                    
                    this.get = function(name) {
                        return this.data[name];
                    };
                    
                    this.entries = function() {
                        const entries = [];
                        for (const key in this.data) {
                            if (this.data.hasOwnProperty(key)) {
                                entries.push([key, this.data[key]]);
                            }
                        }
                        let index = 0;
                        return {
                            next: function() {
                                if (index < entries.length) {
                                    return { value: entries[index++], done: false };
                                } else {
                                    return { done: true };
                                }
                            }
                        };
                    };
                };
            }
        }
    };
    
    // Cross-browser event handling
    const EventCompatibility = {
        init: function() {
            this.addEventListenerPolyfill();
            this.fixEventObject();
            this.addCustomEvents();
        },
        
        addEventListenerPolyfill: function() {
            // Already handled in JSCompatibility, but ensure it's working
            if (!Element.prototype.addEventListener) {
                console.warn('⚠ addEventListener polyfill applied');
            }
        },
        
        fixEventObject: function() {
            // Ensure event object has standard properties
            const originalAddEventListener = Element.prototype.addEventListener;
            if (originalAddEventListener) {
                Element.prototype.addEventListener = function(type, listener, useCapture) {
                    const wrappedListener = function(event) {
                        // Normalize event object
                        event = event || window.event;
                        event.target = event.target || event.srcElement;
                        event.currentTarget = event.currentTarget || this;
                        
                        if (!event.preventDefault) {
                            event.preventDefault = function() {
                                event.returnValue = false;
                            };
                        }
                        
                        if (!event.stopPropagation) {
                            event.stopPropagation = function() {
                                event.cancelBubble = true;
                            };
                        }
                        
                        return listener.call(this, event);
                    };
                    
                    return originalAddEventListener.call(this, type, wrappedListener, useCapture);
                };
            }
        },
        
        addCustomEvents: function() {
            // Add support for custom events if not available
            if (!window.CustomEvent) {
                window.CustomEvent = function(event, params) {
                    params = params || { bubbles: false, cancelable: false, detail: undefined };
                    const evt = document.createEvent('CustomEvent');
                    evt.initCustomEvent(event, params.bubbles, params.cancelable, params.detail);
                    return evt;
                };
                
                CustomEvent.prototype = window.Event.prototype;
            }
        }
    };
    
    // Initialize all compatibility modules
    function initBrowserCompatibility() {
        console.log('Initializing browser compatibility fixes...');
        
        try {
            GridFlexboxFallbacks.init();
            console.log('✓ Grid/Flexbox fallbacks initialized');
        } catch (error) {
            console.error('✗ Grid/Flexbox fallbacks failed:', error);
        }
        
        try {
            FormCompatibility.init();
            console.log('✓ Form compatibility initialized');
        } catch (error) {
            console.error('✗ Form compatibility failed:', error);
        }
        
        try {
            JSCompatibility.init();
            console.log('✓ JavaScript compatibility initialized');
        } catch (error) {
            console.error('✗ JavaScript compatibility failed:', error);
        }
        
        try {
            CSSCompatibility.init();
            console.log('✓ CSS compatibility initialized');
        } catch (error) {
            console.error('✗ CSS compatibility failed:', error);
        }
        
        try {
            FormSubmissionTest.init();
            console.log('✓ Form submission testing completed');
        } catch (error) {
            console.error('✗ Form submission testing failed:', error);
        }
        
        try {
            EventCompatibility.init();
            console.log('✓ Event compatibility initialized');
        } catch (error) {
            console.error('✗ Event compatibility failed:', error);
        }
        
        console.log('Browser compatibility initialization complete');
    }
    
    // Run compatibility fixes when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initBrowserCompatibility);
    } else {
        initBrowserCompatibility();
    }
    
    // Export for manual testing
    window.BrowserCompatibility = {
        BrowserDetect: BrowserDetect,
        GridFlexboxFallbacks: GridFlexboxFallbacks,
        FormCompatibility: FormCompatibility,
        JSCompatibility: JSCompatibility,
        CSSCompatibility: CSSCompatibility,
        FormSubmissionTest: FormSubmissionTest,
        EventCompatibility: EventCompatibility,
        init: initBrowserCompatibility
    };
    
})();